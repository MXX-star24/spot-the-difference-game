"use strict";
/* scene-detail.js — 五个场景的统一前景细节层
   两张图共用同一份细节（不制造假差异），让场景值得细看、双图风格统一。
   在差异元素之前绘制，绝不遮挡差异。 */
window.SceneDetail = (function () {
  function rnd(seed) { const x = Math.sin(seed * 127.1) * 43758.5453; return x - Math.floor(x); }
  function ellipse(c, x, y, rx, ry, col) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); }
  function line(c, x1, y1, x2, y2, col, w) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = "round"; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }

  function garden(c, W, H) {
    // 石板小路 + 木栅栏 + 蝴蝶 + 草丛花点
    c.fillStyle = "rgba(210,190,160,.85)";
    for (let i = 0; i < 5; i++) ellipse(c, 262 + (i % 2 ? 14 : -14), 318 + i * 14, 26 - i * 2, 8, "rgba(215,195,165,.9)");
    c.fillStyle = "#a9744f";
    for (let x = 8; x < W; x += 42) { if (x > 195 && x < 335) continue; c.beginPath(); c.roundRect(x, 288, 9, 42, 3); c.fill(); }
    c.fillRect(0, 300, 200, 7); c.fillRect(332, 300, W - 332, 7);
    [[120, 180], [395, 150], [300, 95]].forEach(([x, y], i) => {
      const col = ["#c77dff", "#ff9f1c", "#4cc9f0"][i];
      ellipse(c, x - 8, y, 9, 6, col); ellipse(c, x + 8, y, 9, 6, col);
      ellipse(c, x - 6, y + 7, 7, 5, col); ellipse(c, x + 6, y + 7, 7, 5, col);
      line(c, x, y - 5, x, y + 9, "#333", 3);
    });
    for (let i = 0; i < 26; i++) ellipse(c, rnd(i + 7) * W, 322 + rnd(i + 40) * 52, 3.2, 3.2, ["#fff", "#ffd166", "#ff8fab"][i % 3]);
  }
  function beach(c, W, H) {
    // 沙滩纹理 + 贝壳 + 脚印 + 远处小岛棕榈影
    for (let i = 0; i < 40; i++) ellipse(c, rnd(i + 3) * W, 292 + rnd(i + 60) * 82, 5 + rnd(i) * 7, 2, "rgba(230,190,120,.55)");
    [[70, 352], [470, 356], [330, 366], [205, 312]].forEach(([x, y]) => {
      c.fillStyle = "#fff0f3"; c.beginPath(); c.arc(x, y, 10, Math.PI, 0); c.fill();
      c.strokeStyle = "#e8a0b4"; c.lineWidth = 2;
      for (let a = -2; a < 3; a++) line(c, x, y, x + a * 4, y - 9, "#e8a0b4", 1.6);
    });
    for (let i = 0; i < 6; i++) ellipse(c, 120 + i * 26, 330 + (i % 2) * 12, 5, 8, "rgba(200,160,100,.6)");
    ellipse(c, 492, 176, 44, 8, "rgba(30,130,110,.75)");
    line(c, 492, 176, 486, 140, "#6b4a2a", 5);
    for (let a = 0; a < 5; a++) line(c, 486, 140, 486 + Math.cos(a * 1.25) * 26, 140 - 8 + Math.sin(a * 1.25) * 10, "#1f9d63", 4);
  }
  function city(c, W, H) {
    // 街道透视 + 路灯光晕 + 橱窗倒影
    c.fillStyle = "rgba(255,220,130,.16)";
    c.beginPath(); c.moveTo(210, H); c.lineTo(252, 292); c.lineTo(272, 292); c.lineTo(330, H); c.fill();
    c.strokeStyle = "rgba(255,255,255,.75)"; c.lineWidth = 5; c.setLineDash([16, 14]);
    c.beginPath(); c.moveTo(262, 296); c.lineTo(268, H); c.stroke(); c.setLineDash([]);
    [36, 486].forEach(x => {
      const g = c.createRadialGradient(x, 258, 4, x, 258, 58);
      g.addColorStop(0, "rgba(255,233,163,.75)"); g.addColorStop(1, "rgba(255,233,163,0)");
      c.fillStyle = g; c.beginPath(); c.arc(x, 258, 58, 0, 7); c.fill();
      line(c, x, 258, x, 330, "#3a3a4a", 6);
      ellipse(c, x, 254, 9, 9, "#ffe9a3");
    });
    for (let i = 0; i < 22; i++) ellipse(c, rnd(i + 11) * W, 336 + rnd(i + 80) * 40, 7, 2, "rgba(255,210,120,.28)");
  }
  function undersea(c, W, H) {
    // 珊瑚丛 + 岩石 + 沙纹（避开差异热区边缘绘制）
    [[28, 344], [492, 348], [150, 356], [400, 358]].forEach(([x, y], i) => {
      const col = ["#ff7b9c", "#ff9f6e", "#c77dff", "#ff7b9c"][i];
      for (let b = -2; b < 3; b++) line(c, x, y + 18, x + b * 11, y - 12 - Math.abs(2 - Math.abs(b)) * 7, col, 7);
      ellipse(c, x, y + 16, 20, 8, "rgba(90,110,130,.8)");
    });
    for (let i = 0; i < 30; i++) ellipse(c, rnd(i + 5) * W, 348 + rnd(i + 90) * 28, 8, 2, "rgba(190,165,110,.5)");
    for (let i = 0; i < 16; i++) { c.strokeStyle = "rgba(255,255,255,.5)"; c.lineWidth = 1.6; c.beginPath(); c.arc(rnd(i + 21) * W, 40 + rnd(i + 33) * 260, 2.5 + rnd(i) * 3.5, 0, 7); c.stroke(); }
  }
  function snow(c, W, H) {
    // 雪地脚印小径 + 冰面反光 + 松枝积雪点
    for (let i = 0; i < 7; i++) ellipse(c, 250 + (i % 2 ? 16 : -16), 330 + i * 8, 6, 4, "rgba(170,200,225,.75)");
    ellipse(c, 96, 362, 62, 10, "rgba(160,210,240,.55)");
    ellipse(c, 432, 366, 54, 9, "rgba(160,210,240,.5)");
    for (let i = 0; i < 34; i++) ellipse(c, rnd(i + 13) * W, 292 + rnd(i + 70) * 84, 4 + rnd(i) * 5, 2, "rgba(255,255,255,.9)");
  }
  const painters = [garden, beach, city, undersea, snow];
  return { draw(c, levelIndex, W, H) { if (painters[levelIndex]) painters[levelIndex](c, W, H); } };
})();
