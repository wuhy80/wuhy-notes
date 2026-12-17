import * as THREE from 'three';

function materialSignature(m) {
  if (!m || m.isShaderMaterial) return null;
  const tex = m.map ? m.map.uuid : '';
  const color = m.color ? m.color.getHexString() : '';
  const em = m.emissive ? m.emissive.getHexString() : '';
  return [m.type, color, tex, m.roughness ?? '', m.metalness ?? '', em, m.emissiveIntensity ?? '', m.transparent ? 1 : 0,
    m.opacity ?? 1, m.alphaTest ?? 0, m.side ?? 0, m.vertexColors ? 1 : 0, m.flatShading ? 1 : 0, m.toneMapped === false ? 0 : 1,
    m.fog === false ? 0 : 1, m.depthWrite === false ? 0 : 1, m.polygonOffset ? 1 : 0].join('|');
}

function mergeBucket(meshes, targetParent, invTarget) {
  if (!meshes.length) return null;
  const positions = [], normals = [], uvs = [];
  let totalVerts = 0, anyCast = false, anyReceive = false;
  const rel = new THREE.Matrix4();
  for (const mesh of meshes) {
    const source = mesh.geometry;
    if (!source || !source.attributes || !source.attributes.position) continue;
    let g = source.index ? source.toNonIndexed() : source.clone();
    if (!g.attributes.normal) g.computeVertexNormals();
    rel.multiplyMatrices(invTarget, mesh.matrixWorld);
    g.applyMatrix4(rel);
    const p = g.attributes.position;
    const n = g.attributes.normal;
    const u = g.attributes.uv;
    const pos = p.array, nor = n.array;
    const count = p.count;
    totalVerts += count;
    positions.push(new Float32Array(pos.subarray(0, count * 3)));
    normals.push(new Float32Array(nor.subarray(0, count * 3)));
    if (u) uvs.push(new Float32Array(u.array.subarray(0, count * 2)));
    else uvs.push(new Float32Array(count * 2));
    anyCast = anyCast || mesh.castShadow;
    anyReceive = anyReceive || mesh.receiveShadow;
    g.dispose();
  }
  if (!totalVerts) return null;
  const posArr = new Float32Array(totalVerts * 3), norArr = new Float32Array(totalVerts * 3), uvArr = new Float32Array(totalVerts * 2);
  let po = 0, uo = 0;
  for (let i = 0; i < positions.length; i++) {
    posArr.set(positions[i], po); norArr.set(normals[i], po); po += positions[i].length;
    uvArr.set(uvs[i], uo); uo += uvs[i].length;
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(posArr, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(norArr, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
  geo.computeBoundingSphere();
  geo.computeBoundingBox();
  const out = new THREE.Mesh(geo, meshes[0].material);
  out.castShadow = anyCast; out.receiveShadow = anyReceive;
  out.frustumCulled = true;
  out.userData.merged = true;
  targetParent.add(out);
  return out;
}

/**
 * Merge direct mesh children of a group by material. Child groups (wheels, heads,
 * pouches...) are left alone unless explicitly passed in. Call again for nested
 * animated groups after this call.
 */
export function mergeDirect(group, skip = null, updateWorld = true) {
  if (!group) return 0;
  if (updateWorld) group.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(group.matrixWorld).invert();
  const buckets = new Map();
  for (const child of group.children.slice()) {
    if (!child.isMesh || child.isInstancedMesh || child.isSkinnedMesh || child.isSprite) continue;
    if (!child.visible || (skip && skip.has(child))) continue;
    if (child.userData.dynamic || child.userData.noMerge) continue;
    const m = child.material;
    if (!m || Array.isArray(m) || m.isShaderMaterial || m.transparent || m.vertexColors) continue;
    if (child.geometry && child.geometry.attributes.color) continue;
    let b = buckets.get(m.uuid);
    if (!b) { b = { material: m, meshes: [] }; buckets.set(m.uuid, b); }
    b.meshes.push(child);
  }
  let removed = 0;
  for (const b of buckets.values()) {
    if (b.meshes.length < 2) continue;
    const merged = mergeBucket(b.meshes, group, inv);
    if (!merged) continue;
    for (const mesh of b.meshes) { if (mesh.parent) mesh.parent.remove(mesh); removed++; }
  }
  return removed;
}

/**
 * One-shot static bake for the world. Every static opaque mesh sharing the
 * same visual material signature (even if the material objects were created
 * separately) is merged into a handful of big meshes. Anything below a node
 * flagged userData.dynamic is left untouched.
 */
export function mergeStaticWorld(root) {
  root.updateMatrixWorld(true);
  const invRoot = new THREE.Matrix4().copy(root.matrixWorld).invert();
  const canonical = new Map();
  const buckets = new Map();
  function walk(obj) {
    if (obj !== root && (obj.userData.dynamic || obj.userData.noMerge)) return;
    if (obj.isMesh && obj !== root) {
      const m = obj.material;
      const eligible = !obj.isInstancedMesh && !obj.isSkinnedMesh && !obj.isSprite && obj.visible && m && !Array.isArray(m) &&
        !m.isShaderMaterial && !m.isSpriteMaterial && !m.transparent && !m.depthWrite === false &&
        !(m.userData && m.userData.dynamic) && !m.vertexColors && !(obj.geometry && obj.geometry.attributes.color) &&
        obj.renderOrder === 0 && !obj.userData.dynamic;
      if (eligible) {
        const sig = materialSignature(m);
        if (sig) {
          let can = canonical.get(sig);
          if (!can) { can = m; canonical.set(sig, can); }
          let b = buckets.get(can.uuid);
          if (!b) { b = { material: can, meshes: [] }; buckets.set(can.uuid, b); }
          b.meshes.push(obj);
        }
      }
    }
    for (const ch of obj.children.slice()) walk(ch);
  }
  walk(root);
  let removed = 0, mergedGroups = 0;
  for (const b of buckets.values()) {
    if (b.meshes.length < 2) continue;
    const merged = mergeBucket(b.meshes, root, invRoot);
    if (!merged) continue;
    mergedGroups++;
    for (const mesh of b.meshes) { if (mesh.parent) mesh.parent.remove(mesh); removed++; }
  }
  return { removed, mergedGroups };
}
