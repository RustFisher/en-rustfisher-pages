import * as THREE from 'three';
import { canvasTexture } from './materials.js';
import { box, contactShadow } from './kit.js';

/**
 * 立体书底座
 * ------------------------------------------------------------------
 * 在微缩场景下铺开一本纸质书：左右页、书脊、页边、封面和印刷标题。
 * 场景仍是原来的模型，只是被放进了这本打开的书里。
 */

const PAGE_W = 36;
const PAGE_D = 38;
const TOP_Y = -1.62;

const pageTexture = () =>
  canvasTexture(1024, 1024, (ctx, w, h) => {
    const bg = ctx.createLinearGradient(0, 0, w, h);
    bg.addColorStop(0, '#e4d7bb');
    bg.addColorStop(0.55, '#ddcfb1');
    bg.addColorStop(1, '#d1c09f');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, w, h);

    // 纸张纤维
    for (let i = 0; i < 1800; i++) {
      const x = Math.random() * w;
      const y = Math.random() * h;
      const len = 2 + Math.random() * 14;
      const light = Math.random() < 0.5;
      ctx.strokeStyle = light ? 'rgba(255,250,235,0.10)' : 'rgba(90,70,45,0.08)';
      ctx.lineWidth = 0.6 + Math.random() * 0.8;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + len, y + (Math.random() - 0.5) * 2);
      ctx.stroke();
    }

    // 印刷边框与折痕附近的压痕
    ctx.strokeStyle = 'rgba(70,52,32,0.35)';
    ctx.lineWidth = 3;
    ctx.strokeRect(42, 42, w - 84, h - 84);
    ctx.strokeStyle = 'rgba(70,52,32,0.16)';
    ctx.lineWidth = 1;
    ctx.strokeRect(55, 55, w - 110, h - 110);

    // 四角小花饰
    ctx.strokeStyle = 'rgba(78,58,36,0.35)';
    ctx.lineWidth = 2;
    const corner = (x, y, sx, sy) => {
      ctx.beginPath();
      ctx.moveTo(x + sx * 90, y);
      ctx.lineTo(x, y);
      ctx.lineTo(x, y + sy * 90);
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(x + sx * 20, y + sy * 20, 8, 0, Math.PI * 2);
      ctx.stroke();
    };
    corner(60, 60, 1, 1);
    corner(w - 60, 60, -1, 1);
    corner(60, h - 60, 1, -1);
    corner(w - 60, h - 60, -1, -1);

    // 淡淡的印刷网格/街道草图
    ctx.strokeStyle = 'rgba(80,60,40,0.06)';
    ctx.lineWidth = 1;
    for (let x = 120; x < w - 120; x += 64) {
      ctx.beginPath();
      ctx.moveTo(x, 110);
      ctx.lineTo(x, h - 110);
      ctx.stroke();
    }
    for (let y = 120; y < h - 120; y += 74) {
      ctx.beginPath();
      ctx.moveTo(110, y);
      ctx.lineTo(w - 110, y);
      ctx.stroke();
    }

    // 纸面细微斑点
    for (let i = 0; i < 700; i++) {
      const a = Math.random() * 0.05;
      ctx.fillStyle = `rgba(70,50,30,${a})`;
      ctx.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
    }
  });

const titleTexture = () =>
  canvasTexture(1200, 360, (ctx, w, h) => {
    ctx.clearRect(0, 0, w, h);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    ctx.fillStyle = '#3c3122';
    ctx.font = '600 96px "Palatino Linotype", Georgia, serif';
    ctx.fillText('RAINY NIGHT STORE', w / 2, 126);

    ctx.strokeStyle = 'rgba(70,52,32,0.55)';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(210, 202);
    ctx.lineTo(w - 210, 202);
    ctx.stroke();

    ctx.fillStyle = 'rgba(78,60,38,0.78)';
    ctx.font = '500 34px "Palatino Linotype", Georgia, serif';
    ctx.fillText('A POP-UP DIORAMA  ·  No.001', w / 2, 256);
  });

export function createBook(scene) {
  const root = new THREE.Group();
  root.name = 'popupBook';
  scene.add(root);

  const pageTopMat = new THREE.MeshBasicMaterial({
    map: pageTexture(),
    color: 0xd7c8a9,
  });
  pageTopMat.map.colorSpace = THREE.SRGBColorSpace;

  const pageSideMat = new THREE.MeshStandardMaterial({
    color: 0xcbb994,
    roughness: 1,
    metalness: 0,
  });

  // 左右两页
  [-1, 1].forEach((side) => {
    const top = new THREE.Mesh(new THREE.PlaneGeometry(PAGE_W / 2 - 0.12, PAGE_D), pageTopMat);
    top.rotation.x = -Math.PI / 2;
    top.position.set(side * (PAGE_W / 4), TOP_Y + 0.002, 0);
    root.add(top);

    const page = box(PAGE_W / 2 - 0.12, 0.06, PAGE_D, pageSideMat, { line: false });
    page.position.set(side * (PAGE_W / 4), TOP_Y - 0.03, 0);
    root.add(page);
  });

  // 页块厚度
  for (let i = 0; i < 5; i++) {
    const layer = box(PAGE_W - 0.18 - i * 0.12, 0.012, PAGE_D - 0.18 - i * 0.12, pageSideMat, {
      line: false,
    });
    layer.position.y = TOP_Y - 0.07 - i * 0.014;
    layer.material = pageSideMat.clone();
    layer.material.color.setHex(i % 2 === 0 ? 0xd7c6a4 : 0xc4b18d);
    root.add(layer);
  }

  // 书脊
  const spineMat = new THREE.MeshStandardMaterial({
    color: 0x392321,
    roughness: 0.92,
    metalness: 0.05,
  });
  const spine = box(0.55, 0.18, PAGE_D + 1.6, spineMat, { line: false });
  spine.position.set(0, TOP_Y - 0.1, 0);
  root.add(spine);

  // 封面
  const coverMat = new THREE.MeshStandardMaterial({
    color: 0x4b2a2a,
    roughness: 0.9,
    metalness: 0.04,
  });
  [-1, 1].forEach((side) => {
    const cover = box(PAGE_W / 2 + 1.2, 0.14, PAGE_D + 2.0, coverMat, { line: false });
    cover.position.set(side * (PAGE_W / 4 + 0.31), TOP_Y - 0.19, 0);
    root.add(cover);
  });

  // 封面金边
  const goldMat = new THREE.MeshStandardMaterial({
    color: 0xa88a55,
    roughness: 0.7,
    metalness: 0.3,
  });
  [-1, 1].forEach((side) => {
    const x = side * (PAGE_W / 2 + 0.89);
    const trim = box(0.035, 0.02, PAGE_D + 1.8, goldMat, { line: false });
    trim.position.set(x, TOP_Y - 0.11, 0);
    root.add(trim);

    const frontTrim = box(PAGE_W / 2 + 1.15, 0.02, 0.035, goldMat, { line: false });
    frontTrim.position.set(side * (PAGE_W / 4 + 0.31), TOP_Y - 0.11, PAGE_D / 2 + 0.98);
    root.add(frontTrim);
  });

  // 中央折痕
  const crease = box(0.06, 0.008, PAGE_D - 0.2, new THREE.MeshBasicMaterial({ color: 0x8f7b5d }), {
    line: false,
  });
  crease.position.set(0, TOP_Y + 0.006, 0);
  root.add(crease);

  // 印在前页上的标题
  const title = new THREE.Mesh(
    new THREE.PlaneGeometry(9.2, 2.76),
    new THREE.MeshBasicMaterial({
      map: titleTexture(),
      transparent: true,
      depthWrite: false,
    })
  );
  title.rotation.x = -Math.PI / 2;
  title.position.set(0, TOP_Y + 0.008, 16.2);
  root.add(title);

  // 一条书签丝带
  const ribbon = box(0.2, 0.012, 3.4, new THREE.MeshBasicMaterial({ color: 0x8d3b3b }), {
    line: false,
  });
  ribbon.position.set(0.9, TOP_Y + 0.01, 15.1);
  ribbon.rotation.y = 0.06;
  root.add(ribbon);

  // 模型在页面上的接触阴影
  const shadow = contactShadow(29, 29, 0.45);
  shadow.position.set(0, TOP_Y + 0.01, 0);
  root.add(shadow);

  return root;
}
