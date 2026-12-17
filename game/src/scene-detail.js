"use strict";
/* scene-detail.js — 中国古典风细节层：青绿山水 / 工笔重彩 / 古典纹样
   江南园林(窗棂·竹影·太湖石) 南海渔港(渔灯·云纹浪) 长安夜市(红灯笼·牌楼)
   东海龙宫(祥云·珊瑚) 雪山小筑(松枝·红墙)。两图共用同一份，不造假差异；
   在差异元素之前绘制，避开差异热区，绝不遮挡。 */
window.SceneDetail = (function () {
  function rnd(seed) { const x = Math.sin(seed * 127.1) * 43758.5453; return x - Math.floor(x); }
  function ellipse(c, x, y, rx, ry, col) { c.fillStyle = col; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill(); }
  function line(c, x1, y1, x2, y2, col, w) { c.strokeStyle = col; c.lineWidth = w; c.lineCap = "round"; c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke(); }
  // 古典纹样工具：祥云 / 灯笼 / 窗棂 / 竹影 / 回纹
  function xiangyun(c, x, y, s, col) { // 祥云纹细化：双层云头卷心 + 云尾飘线
    c.strokeStyle = col; c.lineCap = "round";
    c.lineWidth = 2.4 * s;
    c.beginPath(); c.arc(x, y, 11 * s, Math.PI * .9, Math.PI * 2.5); c.stroke();
    c.beginPath(); c.arc(x + 17 * s, y + 3 * s, 7.5 * s, Math.PI * 1.1, Math.PI * 2.7); c.stroke();
    c.lineWidth = 1.5 * s; // 内层卷心
    c.beginPath(); c.arc(x, y, 6 * s, Math.PI * .9, Math.PI * 2.6); c.stroke();
    c.beginPath(); c.arc(x + 17 * s, y + 3 * s, 3.6 * s, Math.PI * 1.1, Math.PI * 2.8); c.stroke();
    c.beginPath(); c.arc(x, y, 2.2 * s, 0, 7); c.stroke();
    c.lineWidth = 2 * s;
    c.beginPath(); c.moveTo(x - 11 * s, y + 6 * s); c.quadraticCurveTo(x + 4 * s, y + 12 * s, x + 26 * s, y + 9 * s); c.stroke();
    c.lineWidth = 1.3 * s; // 云尾第二飘线
    c.beginPath(); c.moveTo(x - 8 * s, y + 10 * s); c.quadraticCurveTo(x + 8 * s, y + 16 * s, x + 30 * s, y + 13 * s); c.stroke(); }
  function lantern(c, x, y, s) { // 灯笼细化：竹骨架竖棱 + 上下盖纹 + 福字 + 流苏穗
    const g = c.createRadialGradient(x, y, 2, x, y, 30 * s); // 灯光晕
    g.addColorStop(0, "rgba(255,214,130,.55)"); g.addColorStop(1, "rgba(255,214,130,0)");
    c.fillStyle = g; c.beginPath(); c.arc(x, y, 30 * s, 0, 7); c.fill();
    line(c, x, y - 30 * s, x, y - 15 * s, "#4a3a2a", 2);
    ellipse(c, x, y, 15 * s, 13 * s, "#c73e2e");
    ellipse(c, x - 4 * s, y - 4 * s, 7 * s, 5 * s, "rgba(255,180,110,.45)"); // 灯面高光
    c.strokeStyle = "rgba(90,32,20,.55)"; c.lineWidth = 1.1; // 竹骨架竖棱
    [-13, -9, -5, 0, 5, 9, 13].forEach(dx => {
      c.beginPath(); c.ellipse(x, y, Math.abs(dx) * s + 1.2, 13 * s, 0, 0, 7); c.stroke(); });
    c.strokeStyle = "rgba(253,246,227,.5)"; c.lineWidth = 1; // 横向扎线
    [-7, 0, 7].forEach(dy => { c.beginPath();
      c.ellipse(x, y + dy * s, 15 * s * Math.sqrt(1 - (dy / 13) ** 2), 2.2 * s, 0, 0, Math.PI); c.stroke(); });
    c.fillStyle = "#8a5a24"; // 上下盖
    c.fillRect(x - 7 * s, y - 17 * s, 14 * s, 4.5 * s); c.fillRect(x - 7 * s, y + 12.5 * s, 14 * s, 4.5 * s);
    c.fillStyle = "#e8c476"; // 盖面回纹点
    for (let i = -2; i < 3; i++) { c.fillRect(x + i * 3 * s - .8, y - 15.8 * s, 1.6, 2 * s);
      c.fillRect(x + i * 3 * s - .8, y + 13.7 * s, 1.6, 2 * s); }
    c.fillStyle = "#f6d98a"; c.font = "bold " + Math.round(13 * s) + "px serif"; // 福字
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("福", x, y + .5 * s);
    line(c, x, y + 17 * s, x, y + 21 * s, "#b03a2e", 2.2);
    ellipse(c, x, y + 23 * s, 3 * s, 3.6 * s, "#b03a2e"); // 穗头结
    c.strokeStyle = "#c73e2e"; c.lineWidth = 1.1; // 流苏丝
    for (let i = -3; i < 4; i++) { c.beginPath(); c.moveTo(x + i * 1.1 * s, y + 25 * s);
      c.quadraticCurveTo(x + i * 1.7 * s, y + 32 * s, x + i * 2 * s, y + 39 * s); c.stroke(); } }
  function lattice(c, x, y, w, h) { // 窗棂细化：直棂 + 冰裂纹斜棂 + 四角回纹角花
    c.strokeStyle = "rgba(58,44,30,.9)"; c.lineWidth = 3; c.strokeRect(x, y, w, h);
    c.lineWidth = 1.6; c.strokeStyle = "rgba(58,44,30,.55)"; c.strokeRect(x + 3, y + 3, w - 6, h - 6);
    for (let i = 1; i < 4; i++) line(c, x + w * i / 4, y, x + w * i / 4, y + h, "rgba(58,44,30,.7)", 1.8);
    for (let i = 1; i < 3; i++) line(c, x, y + h * i / 3, x + w, y + h * i / 3, "rgba(58,44,30,.7)", 1.8);
    c.strokeStyle = "rgba(58,44,30,.5)"; c.lineWidth = 1.2; // 冰裂纹：格内不规则斜线
    for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) {
      const cx = x + w * (i + .5) / 4, cy = y + h * (j + .5) / 3, a = rnd(i * 7 + j * 13 + x) * 6.28;
      c.beginPath(); c.moveTo(cx - Math.cos(a) * w / 9, cy - Math.sin(a) * h / 7);
      c.lineTo(cx + Math.cos(a + .7) * w / 11, cy + Math.sin(a + .7) * h / 9);
      c.lineTo(cx + Math.cos(a) * w / 9, cy + Math.sin(a) * h / 7); c.stroke(); }
    [[x + 4, y + 4], [x + w - 15, y + 4], [x + 4, y + h - 15], [x + w - 15, y + h - 15]]
      .forEach(([hx, hy]) => huiwen(c, hx, hy, .55, "rgba(58,44,30,.75)")); }
  function bamboo(c, x, y, s) { for (let i = 0; i < 3; i++) { const bx = x + i * 13 * s;
      line(c, bx, y, bx + 4 * s, y - 92 * s, "rgba(47,95,74,.9)", 4.5 * s);
      for (let j = 0; j < 4; j++) { const ly = y - (30 + j * 19) * s;
        ellipse(c, bx + (j % 2 ? 12 : -9) * s, ly, 11 * s, 3.4 * s, "rgba(61,107,79,.85)"); } } }
  function papercutBird(c, x, y, s) { // 红色剪纸花鸟：实心剪影 + 镂空眼/羽纹
    c.fillStyle = "#b03a2e";
    c.beginPath(); c.ellipse(x, y, 16 * s, 10 * s, -.35, 0, 7); c.fill();
    c.beginPath(); c.arc(x + 14 * s, y - 8 * s, 7 * s, 0, 7); c.fill();
    c.beginPath(); c.moveTo(x + 20 * s, y - 8 * s); c.lineTo(x + 29 * s, y - 5 * s); c.lineTo(x + 20 * s, y - 3 * s); c.closePath(); c.fill();
    c.beginPath(); c.moveTo(x - 13 * s, y + 2 * s); c.lineTo(x - 30 * s, y + 12 * s); c.lineTo(x - 24 * s, y + 14 * s);
    c.lineTo(x - 28 * s, y + 18 * s); c.lineTo(x - 10 * s, y + 9 * s); c.closePath(); c.fill();
    c.fillStyle = "#f3ead8"; c.beginPath(); c.arc(x + 16 * s, y - 10 * s, 1.9 * s, 0, 7); c.fill();
    c.strokeStyle = "#f3ead8"; c.lineWidth = 1.7 * s;
    c.beginPath(); c.arc(x - 1 * s, y, 8 * s, Math.PI * .15, Math.PI * .95); c.stroke();
    c.lineWidth = 1.2 * s; // 翅膀锯齿纹镂空
    c.beginPath(); for (let i = 0; i <= 6; i++) { const tx = x + (-8 + i * 2.6) * s, ty = y + (3 + (i % 2) * 2.4) * s;
      i ? c.lineTo(tx, ty) : c.moveTo(tx, ty); } c.stroke();
    // 月牙纹镂空：两弯月牙（剪纸常用刀法）
    [[x + 4 * s, y - 4 * s, 3.4 * s], [x - 6 * s, y - 3 * s, 2.6 * s]].forEach(([mx, my, mr]) => {
      c.fillStyle = "#f3ead8"; c.beginPath(); c.arc(mx, my, mr, 0, 7); c.fill();
      c.fillStyle = "#b03a2e"; c.beginPath(); c.arc(mx + mr * .55, my - mr * .3, mr * .85, 0, 7); c.fill(); });
    c.strokeStyle = "#f3ead8"; c.lineWidth = 1.1 * s; // 尾羽镂空线
    c.beginPath(); c.moveTo(x - 12 * s, y + 5 * s); c.lineTo(x - 26 * s, y + 13 * s);
    c.moveTo(x - 11 * s, y + 7 * s); c.lineTo(x - 24 * s, y + 16 * s); c.stroke();
    for (let i = 0; i < 5; i++) { const a = i / 5 * Math.PI * 2; // 剪纸小花
      ellipse(c, x + 24 * s + Math.cos(a) * 5 * s, y + 14 * s + Math.sin(a) * 5 * s, 4 * s, 2.6 * s, "#b03a2e"); }
    ellipse(c, x + 24 * s, y + 14 * s, 2 * s, 2 * s, "#f3ead8");
    c.strokeStyle = "#b03a2e"; c.lineWidth = 1.2 * s; // 花下锯齿叶
    c.beginPath(); for (let i = 0; i <= 5; i++) { const tx = x + (14 + i * 3.4) * s, ty = y + (22 + (i % 2) * 3) * s;
      i ? c.lineTo(tx, ty) : c.moveTo(tx, ty); } c.stroke(); }
  function huiwen(c, x, y, s, col) { // 回纹细化：双线回纹 + 中心点
    c.strokeStyle = col; c.lineWidth = 2; c.beginPath();
    c.moveTo(x, y + 14 * s); c.lineTo(x, y); c.lineTo(x + 14 * s, y); c.lineTo(x + 14 * s, y + 10 * s);
    c.lineTo(x + 5 * s, y + 10 * s); c.lineTo(x + 5 * s, y + 5 * s); c.lineTo(x + 10 * s, y + 5 * s); c.stroke();
    c.lineWidth = 1; c.beginPath();
    c.moveTo(x + 2.6 * s, y + 14 * s); c.lineTo(x + 2.6 * s, y + 2.6 * s); c.lineTo(x + 11.4 * s, y + 2.6 * s);
    c.lineTo(x + 11.4 * s, y + 7.6 * s); c.lineTo(x + 7.4 * s, y + 7.6 * s); c.stroke();
    c.fillStyle = col; c.beginPath(); c.arc(x + 7.5 * s, y + 5 * s, 1.1 * s, 0, 7); c.fill(); }
  // 敦煌飞天飘带：长 S 形飘带 + 分叉燕尾，石青/赭石/朱红（两图共用，差异前绘制）
  function feitianRibbon(c, x, y, len, col, flip) { const f = flip ? -1 : 1;
    c.fillStyle = col; c.beginPath();
    c.moveTo(x, y);
    c.bezierCurveTo(x + len * .3 * f, y - 34, x + len * .55 * f, y + 30, x + len * f, y - 16);
    c.lineTo(x + (len - 16) * f, y + 2); c.lineTo(x + len * f, y + 12);
    c.bezierCurveTo(x + len * .55 * f, y + 44, x + len * .3 * f, y - 16, x, y + 15);
    c.closePath(); c.fill();
    c.strokeStyle = "rgba(246,239,221,.75)"; c.lineWidth = 1.8; c.beginPath();
    c.moveTo(x + 6 * f, y + 7);
    c.bezierCurveTo(x + len * .3 * f, y - 22, x + len * .55 * f, y + 36, x + (len - 10) * f, y - 4);
    c.stroke();
    // 飘带褶皱：沿带身的波浪褶线 + 阴影褶
    c.strokeStyle = "rgba(246,239,221,.5)"; c.lineWidth = 1.3;
    [.18, .38, .58, .78].forEach(t => { const px = x + len * t * f, py = y + Math.sin(t * 9.4) * 16;
      c.beginPath(); c.moveTo(px, py - 9); c.quadraticCurveTo(px + 7 * f, py + 2, px, py + 13); c.stroke(); });
    c.strokeStyle = "rgba(30,30,40,.28)";
    [.28, .48, .68, .88].forEach(t => { const px = x + len * t * f, py = y + Math.sin(t * 9.4) * 16;
      c.beginPath(); c.moveTo(px, py - 8); c.quadraticCurveTo(px + 6 * f, py + 2, px, py + 12); c.stroke(); });
    // 璎珞：带首垂珠串 + 金铃
    for (let i = 0; i < 5; i++) ellipse(c, x + 3 * f, y + 16 + i * 6, 2.2, 2.2, i % 2 ? "#e8c476" : "#c73e2e");
    ellipse(c, x + 3 * f, y + 50, 3.4, 4, "#e8c476");
    c.strokeStyle = "rgba(232,196,118,.8)"; c.lineWidth = 1.2;
    c.beginPath(); c.moveTo(x - 3 * f, y + 54); c.lineTo(x + 9 * f, y + 54); c.stroke(); }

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
    for (let i = 0; i < 26; i++) ellipse(c, rnd(i + 7) * W, 322 + rnd(i + 40) * 52, 3.2, 3.2, ["#fdf6e3", "#b07d3c", "#c73e2e"][i % 3]);
    // 江南园林：白墙窗棂 + 竹影 + 太湖石 + 祥云（边缘绘制，避差异）
    c.fillStyle = "rgba(246,239,221,.92)"; c.fillRect(0, 196, 58, 96);
    lattice(c, 9, 212, 40, 58);
    bamboo(c, 468, 292, .92);
    ellipse(c, 102, 288, 20, 27, "rgba(120,128,118,.9)"); ellipse(c, 114, 302, 14, 18, "rgba(102,112,102,.9)");
    ellipse(c, 97, 279, 5, 7, "rgba(243,234,216,.8)"); ellipse(c, 110, 294, 4, 5.5, "rgba(243,234,216,.8)");
    xiangyun(c, 210, 42, .9, "rgba(47,79,79,.55)"); xiangyun(c, 322, 66, .7, "rgba(47,79,79,.45)");
    lantern(c, 30, 128, .85);
    papercutBird(c, 78, 168, .9);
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
    for (let a = 0; a < 5; a++) line(c, 486, 140, 486 + Math.cos(a * 1.25) * 26, 140 - 8 + Math.sin(a * 1.25) * 10, "#2f5f4a", 4);
    // 南海渔港：云纹浪 + 渔灯 + 远帆影（避差异热区）
    haiShui(c, 40, 246, W - 80, "rgba(246,239,221,.5)"); // 海水江崖纹浪
    haiShui(c, 66, 222, W - 132, "rgba(29,78,137,.35)");
    lantern(c, 492, 238, .8);
    c.fillStyle = "rgba(43,53,53,.55)";
    c.beginPath(); c.moveTo(60, 196); c.lineTo(60, 162); c.lineTo(84, 196); c.closePath(); c.fill();
    c.fillRect(44, 196, 52, 6);
    xiangyun(c, 196, 44, .8, "rgba(47,79,79,.5)");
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
    for (let i = 0; i < 22; i++) ellipse(c, rnd(i + 11) * W, 336 + rnd(i + 80) * 40, 7, 2, "rgba(240,192,96,.28)");
    // 长安夜市：红灯笼串 + 牌楼剪影 + 回纹（顶部边缘，避月亮差异区）
    line(c, 0, 18, 290, 30, "rgba(20,16,12,.8)", 2);
    lantern(c, 36, 50, .95); lantern(c, 92, 44, .8); lantern(c, 252, 52, .9);
    c.fillStyle = "rgba(24,20,16,.88)";
    c.fillRect(322, 108, 9, 66); c.fillRect(402, 108, 9, 66);
    c.beginPath(); c.moveTo(306, 112); c.quadraticCurveTo(366, 92, 426, 112); c.lineTo(420, 122);
    c.quadraticCurveTo(366, 104, 312, 122); c.closePath(); c.fill();
    c.fillRect(330, 128, 72, 8);
    huiwen(c, 14, H - 30, 1, "rgba(240,192,96,.7)"); huiwen(c, W - 30, H - 30, 1, "rgba(240,192,96,.7)");
    // 敦煌飞天飘带：夜市上空两条飘带（避月亮/星差异区，差异在其上绘制）
    feitianRibbon(c, 18, 196, 168, "rgba(46,111,115,.82)", false);
    feitianRibbon(c, 502, 222, 150, "rgba(192,138,62,.80)", true);
    feitianRibbon(c, 24, 128, 112, "rgba(176,58,46,.72)", false);
  }
  function undersea(c, W, H) {
    // 珊瑚丛 + 岩石 + 沙纹（避开差异热区边缘绘制）
    [[28, 344], [492, 348], [150, 356], [400, 358]].forEach(([x, y], i) => {
      const col = ["#ff7b9c", "#ff9f6e", "#c77dff", "#ff7b9c"][i];
      for (let b = -2; b < 3; b++) line(c, x, y + 18, x + b * 11, y - 12 - Math.abs(2 - Math.abs(b)) * 7, col, 7);
      ellipse(c, x, y + 16, 20, 8, "rgba(90,110,130,.8)");
    });
    for (let i = 0; i < 30; i++) ellipse(c, rnd(i + 5) * W, 348 + rnd(i + 90) * 28, 8, 2, "rgba(190,165,110,.5)");
    for (let i = 0; i < 16; i++) { c.strokeStyle = "rgba(246,239,221,.5)"; c.lineWidth = 1.6; c.beginPath(); c.arc(rnd(i + 21) * W, 40 + rnd(i + 33) * 260, 2.5 + rnd(i) * 3.5, 0, 7); c.stroke(); }
    // 东海龙宫：祥云纹水波 + 宫灯 + 珊瑚枝（边缘，避鱼/水母差异）
    xiangyun(c, 24, 40, .85, "rgba(246,239,221,.6)"); xiangyun(c, 452, 44, .75, "rgba(246,239,221,.55)");
    xiangyun(c, 236, 34, .65, "rgba(246,239,221,.45)");
    lantern(c, 30, 196, .8); lantern(c, 494, 196, .8);
    [[66, 368], [462, 370]].forEach(([x, y]) => {
      for (let b = -2; b < 3; b++) line(c, x, y, x + b * 9, y - 26 - Math.abs(2 - Math.abs(b)) * 6, "#c73e2e", 5); });
  }
  function snow(c, W, H) {
    // 雪地脚印小径 + 冰面反光 + 松枝积雪点
    for (let i = 0; i < 7; i++) ellipse(c, 250 + (i % 2 ? 16 : -16), 330 + i * 8, 6, 4, "rgba(170,200,225,.75)");
    ellipse(c, 96, 362, 62, 10, "rgba(160,210,240,.55)");
    ellipse(c, 432, 366, 54, 9, "rgba(160,210,240,.5)");
    for (let i = 0; i < 34; i++) ellipse(c, rnd(i + 13) * W, 292 + rnd(i + 70) * 84, 4 + rnd(i) * 5, 2, "rgba(253,250,240,.9)");
    // 雪山小筑：红墙 + 窗棂 + 松枝 + 祥云（避雪人/雪橇/烟囱差异）
    c.fillStyle = "rgba(160,52,40,.92)"; c.fillRect(0, 316, 52, 64); c.fillRect(W - 52, 316, 52, 64);
    c.fillStyle = "#33383a"; c.fillRect(0, 308, 58, 10); c.fillRect(W - 58, 308, 58, 10);
    lattice(c, 10, 330, 32, 36); lattice(c, W - 42, 330, 32, 36);
    line(c, 0, 66, 74, 92, "#4a3a2a", 6);
    for (let i = 0; i < 7; i++) line(c, 12 + i * 10, 72 + i * 3, 2 + i * 10, 96 + i * 3, "rgba(47,79,61,.9)", 3.4);
    xiangyun(c, 300, 46, .8, "rgba(85,102,94,.6)");
    lantern(c, 34, 172, .8);
    papercutBird(c, 56, 58, .85);
  }
  function dunhuang(c, W, H) {
    // 敦煌莫高窟：壁画飞天飘带 + 藻井纹 + 千佛小龛点 + 青花/剪纸边饰
    feitianRibbon(c, 16, 66, 170, "rgba(46,111,115,.80)", false);
    feitianRibbon(c, 504, 58, 160, "rgba(176,58,46,.72)", true);
    feitianRibbon(c, 30, 262, 130, "rgba(192,138,62,.75)", false);
    for (let i = 0; i < 12; i++) { const x = 52 + i * 38; // 千佛小点纹
      ellipse(c, x, 44, 5, 7, "rgba(176,58,46,.65)"); ellipse(c, x, 44, 2.2, 2.6, "#f3ead8"); }
    for (let i = 0; i < 9; i++) huiwen(c, 44 + i * 52, 282, .8, "rgba(106,74,42,.65)");
    xiangyun(c, 236, 292, .8, "rgba(138,95,48,.6)"); xiangyun(c, 120, 250, .65, "rgba(138,95,48,.5)");
    lantern(c, 28, 170, .8); lantern(c, 494, 170, .8);
    papercutBird(c, 470, 262, .8);
    for (let i = 0; i < 34; i++) ellipse(c, rnd(i + 31) * W, 300 + rnd(i + 77) * 72, 4 + rnd(i) * 6, 1.8, "rgba(168,127,66,.55)");
  }
  function suzhouNight(c, W, H) {
    // 苏州园林夜：漏窗纹 + 竹影 + 太湖石 + 荷叶 + 灯笼串 + 祥云
    lattice(c, 356, 150, 44, 56); lattice(c, 118, 140, 38, 48);
    bamboo(c, 18, 250, .95); bamboo(c, 486, 246, .85);
    ellipse(c, 196, 286, 18, 24, "rgba(140,148,140,.85)"); ellipse(c, 330, 282, 15, 20, "rgba(125,135,128,.85)");
    ellipse(c, 192, 278, 4.5, 6, "rgba(35,43,51,.7)"); ellipse(c, 334, 275, 4, 5, "rgba(35,43,51,.7)");
    for (let i = 0; i < 10; i++) { const x = 36 + i * 50, y = 316 + (i % 3) * 20; // 荷叶
      ellipse(c, x, y, 17, 7, "rgba(61,122,95,.75)");
      c.strokeStyle = "rgba(246,239,221,.4)"; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(x - 14, y); c.lineTo(x + 14, y); c.stroke(); }
    line(c, 0, 26, 300, 40, "rgba(16,20,24,.85)", 2);
    lantern(c, 48, 58, .9); lantern(c, 128, 52, .75); lantern(c, 238, 60, .85);
    xiangyun(c, 330, 44, .8, "rgba(246,239,221,.5)"); xiangyun(c, 150, 84, .65, "rgba(246,239,221,.4)");
    papercutBird(c, 420, 256, .8);
    for (let i = 0; i < 26; i++) ellipse(c, rnd(i + 41) * W, 292 + rnd(i + 66) * 80, 6, 1.6, "rgba(240,192,96,.30)");
  }
  function westLake(c, W, H) {
    // 西湖断桥：梅枝 + 柳丝 + 残雪点 + 青花纹水波 + 剪纸花鸟
    for (let i = 0; i < 8; i++) { const x = 30 + i * 64; // 垂柳丝
      c.strokeStyle = "rgba(95,150,110,.75)"; c.lineWidth = 2.4; c.lineCap = "round";
      for (let j = -2; j < 3; j++) { c.beginPath(); c.moveTo(x + j * 5, 150);
        c.quadraticCurveTo(x + j * 9, 196, x + j * 7, 232); c.stroke(); } }
    for (let i = 0; i < 40; i++) ellipse(c, rnd(i + 51) * W, rnd(i + 88) * 240, 3.4, 2.2, "rgba(253,250,240,.9)"); // 残雪
    haiShui(c, 40, 352, W - 80, "rgba(29,78,137,.5)"); // 青花海水江崖纹
    lotusQinghua(c, 120, 336, .9); lotusQinghua(c, 404, 336, .9); // 缠枝莲点缀湖面
    xiangyun(c, 210, 52, .85, "rgba(85,102,94,.55)"); xiangyun(c, 330, 78, .65, "rgba(85,102,94,.45)");
    lantern(c, 262, 196, .8);
    papercutBird(c, 88, 210, .85); papercutBird(c, 452, 226, .75);
    for (let i = 0; i < 7; i++) huiwen(c, 60 + i * 62, 286, .75, "rgba(106,90,66,.6)");
  }
  function lotusQinghua(c, x, y, s) { // 青花缠枝莲：钴蓝莲瓣 + 卷草
    c.fillStyle = "rgba(29,78,137,.72)";
    [-1, 0, 1].forEach(i => { c.beginPath();
      c.ellipse(x + i * 6 * s, y - (i ? 0 : 2.5 * s), 4.4 * s, 7 * s, i * .55, 0, 7); c.fill(); });
    c.fillStyle = "rgba(246,239,221,.85)";
    c.beginPath(); c.ellipse(x, y - 3 * s, 2 * s, 4.4 * s, 0, 0, 7); c.fill();
    c.strokeStyle = "rgba(29,78,137,.65)"; c.lineWidth = 1.6 * s; c.lineCap = "round";
    c.beginPath(); c.arc(x - 13 * s, y + 3 * s, 5 * s, Math.PI * .2, Math.PI * 1.7); c.stroke();
    c.beginPath(); c.arc(x + 13 * s, y + 3 * s, 5 * s, Math.PI * 1.3, Math.PI * 2.8); c.stroke(); }
  function haiShui(c, x, y, w, col) { // 青花海水江崖纹：层叠水波 + 浪花卷
    c.strokeStyle = col; c.lineWidth = 1.7; c.lineCap = "round";
    for (let r = 0; r < 3; r++) for (let i = 0; i < w / 26; i++) {
      const cx = x + i * 26 + (r % 2) * 13, cy = y + r * 7;
      c.beginPath(); c.arc(cx, cy, 12, Math.PI * 1.05, Math.PI * 1.95); c.stroke();
      c.beginPath(); c.arc(cx, cy - 1, 6.5, Math.PI * 1.1, Math.PI * 1.9); c.stroke(); } }
  function densePattern(c, W, H) { // 全关加密：回纹底边 + 青花缠枝莲顶边 + 海水江崖底纹（贴边，不遮差异）
    for (let i = 0; i < 11; i++) huiwen(c, 30 + i * 46, H - 34, .7, "rgba(176,125,60,.45)");
    c.strokeStyle = "rgba(29,78,137,.5)"; c.lineWidth = 1.6; c.lineCap = "round"; // 缠枝藤蔓
    c.beginPath(); for (let x = 30; x <= W - 30; x += 8)
      c.lineTo(x, 34 + Math.sin((x - 30) / 26) * 3.4); c.stroke();
    for (let x = 66; x < W - 40; x += 92) lotusQinghua(c, x, 32, .78);
    c.fillStyle = "rgba(29,78,137,.55)";
    for (let x = 36; x < W - 24; x += 30) { c.beginPath(); c.arc(x, 40, 1.8, 0, 7); c.fill(); }
    haiShui(c, 44, H - 44, W - 88, "rgba(29,78,137,.38)"); }
  /* ===== 插画级氛围层：渐变光影 / 远近层次 / 大量小元素（两图共用） ===== */
  const PAL = [ // 每关: 光晕色, 远山色, 雾色, 粒子色, 前景色
    ["rgba(255,236,180,", "rgba(95,138,120,", "rgba(246,239,221,", "rgba(232,168,192,", "rgba(47,95,74,"],
    ["rgba(255,224,170,", "rgba(70,120,118,", "rgba(246,239,221,", "rgba(255,255,255,", "rgba(120,90,50,"],
    ["rgba(240,192,96,", "rgba(30,36,48,", "rgba(120,130,160,", "rgba(255,220,150,", "rgba(16,18,24,"],
    ["rgba(170,230,220,", "rgba(24,70,80,", "rgba(190,235,225,", "rgba(246,239,221,", "rgba(18,60,66,"],
    ["rgba(255,244,214,", "rgba(120,150,145,", "rgba(253,250,240,", "rgba(255,255,255,", "rgba(60,90,80,"],
    ["rgba(255,214,150,", "rgba(150,105,58,", "rgba(243,220,175,", "rgba(220,180,110,", "rgba(110,76,40,"],
    ["rgba(240,205,140,", "rgba(28,40,46,", "rgba(170,190,195,", "rgba(255,230,180,", "rgba(20,34,38,"],
    ["rgba(255,240,205,", "rgba(95,138,120,", "rgba(246,242,230,", "rgba(253,250,240,", "rgba(60,95,80,"]];
  function ridge(c, W, baseY, amp, col, seed) { // 远山剪影：多峰贝塞尔 + 渐变
    const g = c.createLinearGradient(0, baseY - amp * 2, 0, baseY + 30);
    g.addColorStop(0, col + ".55)"); g.addColorStop(1, col + ".12)");
    c.fillStyle = g; c.beginPath(); c.moveTo(0, baseY + 30);
    for (let x = 0; x <= W; x += 26) {
      const y = baseY - Math.abs(Math.sin(x / 74 + seed)) * amp - rnd(seed + x) * amp * .45;
      c.quadraticCurveTo(x - 13, y - amp * .35, x, y); }
    c.lineTo(W, baseY + 30); c.closePath(); c.fill(); }
  function mist(c, W, y, h, col) { // 雾带：横向渐变软边
    const g = c.createLinearGradient(0, y - h, 0, y + h);
    g.addColorStop(0, col + "0)"); g.addColorStop(.5, col + ".34)"); g.addColorStop(1, col + "0)");
    c.fillStyle = g; c.fillRect(0, y - h, W, h * 2); }
  function atmoBack(c, li, W, H) {
    const p = PAL[li] || PAL[0];
    const gx = li % 2 ? W - 92 : 96, gy = 66; // 天光光晕
    let g = c.createRadialGradient(gx, gy, 6, gx, gy, 240);
    g.addColorStop(0, p[0] + ".5)"); g.addColorStop(.45, p[0] + ".18)"); g.addColorStop(1, p[0] + "0)");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    ridge(c, W, 196, 74, p[1], li * 3 + 1);      // 远山层
    ridge(c, W, 238, 52, p[1], li * 5 + 9);      // 中景层
    mist(c, W, 208, 26, p[2]); mist(c, W, 262, 20, p[2]);
    // 远景小元素：飞鸟群 / 远帆 / 塔影（按关点缀，低对比不抢差异）
    c.strokeStyle = p[4] + ".5)"; c.lineWidth = 2; c.lineCap = "round";
    for (let i = 0; i < 7; i++) { const x = 60 + rnd(li * 40 + i) * 400, y = 52 + rnd(li * 40 + i + 20) * 74, s = 5 + rnd(i + li) * 4;
      c.beginPath(); c.arc(x - s, y, s, Math.PI * 1.15, Math.PI * 1.9); c.stroke();
      c.beginPath(); c.arc(x + s, y, s, Math.PI * 1.1, Math.PI * 1.85); c.stroke(); }
  }
  function atmoFront(c, li, W, H) {
    const p = PAL[li] || PAL[0];
    // 地面光影：底部渐暗 + 中部受光
    let g = c.createLinearGradient(0, H * .55, 0, H);
    g.addColorStop(0, "rgba(30,30,20,0)"); g.addColorStop(1, "rgba(30,30,20,.20)");
    c.fillStyle = g; c.fillRect(0, H * .55, W, H * .45);
    // 飘粒：花瓣/雪/火星/气泡（大量小元素，种子固定两图一致）
    for (let i = 0; i < 90; i++) {
      const x = rnd(li * 131 + i * 3) * W, y = rnd(li * 131 + i * 3 + 1) * H, r = .8 + rnd(i + li) * 2.1;
      c.fillStyle = p[3] + (.25 + rnd(i * 7 + li) * .5) + ")";
      c.beginPath(); c.ellipse(x, y, r * 1.5, r, rnd(i) * 3, 0, 7); c.fill(); }
    // 前景框景：底部两角草叶/芦苇剪影，营造近景层次
    c.strokeStyle = p[4] + ".78)"; c.lineCap = "round";
    [0, 1].forEach(side => { const bx = side ? W - 6 : 6, dir = side ? -1 : 1;
      for (let i = 0; i < 16; i++) { const h = 34 + rnd(li * 60 + side * 30 + i) * 58;
        c.lineWidth = 2.6 - i % 3 * .6; c.beginPath();
        c.moveTo(bx + dir * i * 4.5, H);
        c.quadraticCurveTo(bx + dir * (i * 4.5 + 8), H - h * .6, bx + dir * (i * 4.5 + 17 + rnd(i) * 10), H - h);
        c.stroke();
        if (i % 3 === 0) ellipse(c, bx + dir * (i * 4.5 + 17), H - h, 5, 2.6, p[4] + ".7)"); } });
    // 宣纸纹理：细密纸纹点 + 墨晕
    for (let i = 0; i < 260; i++) {
      c.fillStyle = i % 2 ? "rgba(120,95,60,.07)" : "rgba(255,252,240,.09)";
      c.fillRect(rnd(li * 211 + i) * W, rnd(li * 211 + i + 99) * H, 2.2, 1.1); }
    // 暗角收束画面
    g = c.createRadialGradient(W / 2, H / 2, H * .42, W / 2, H / 2, H * .95);
    g.addColorStop(0, "rgba(26,22,14,0)"); g.addColorStop(1, "rgba(26,22,14,.26)");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
  }
  function dunhuangExtra(c, W, H) { // 封面关加密：崖壁层理 / 佛龛光晕 / 沙纹 / 飞天剪影
    for (let i = 0; i < 9; i++) { // 崖壁岩层横纹
      c.strokeStyle = "rgba(110,76,40," + (.16 + (i % 3) * .07) + ")"; c.lineWidth = 2 + i % 3;
      c.beginPath(); c.moveTo(36, 52 + i * 26);
      c.bezierCurveTo(180, 44 + i * 26, 340, 60 + i * 26, 484, 50 + i * 26); c.stroke(); }
    for (let r = 0; r < 3; r++) for (let q = 0; q < 6; q++) { // 佛龛暖光
      const x = 84 + q * 72, y = 100 + r * 64;
      const g = c.createRadialGradient(x, y, 2, x, y, 30);
      g.addColorStop(0, "rgba(255,205,120,.34)"); g.addColorStop(1, "rgba(255,205,120,0)");
      c.fillStyle = g; c.beginPath(); c.arc(x, y, 30, 0, 7); c.fill(); }
    for (let i = 0; i < 26; i++) { // 沙丘波纹
      c.strokeStyle = "rgba(150,108,58,.4)"; c.lineWidth = 1.6; c.beginPath();
      const y = 306 + i * 3; c.moveTo(rnd(i + 5) * 120, y);
      c.quadraticCurveTo(260, y - 12 - rnd(i) * 8, 400 + rnd(i + 9) * 120, y); c.stroke(); }
    [[150, 150, 1], [372, 138, -1], [262, 196, 1]].forEach(([x, y, dir]) => { // 飞天小剪影
      c.fillStyle = "rgba(122,74,44,.75)";
      c.beginPath(); c.ellipse(x, y, 13, 5.5, -.4 * dir, 0, 7); c.fill();
      c.beginPath(); c.arc(x + 14 * dir, y - 6, 4.6, 0, 7); c.fill();
      c.strokeStyle = "rgba(176,58,46,.7)"; c.lineWidth = 3.4; c.lineCap = "round";
      c.beginPath(); c.moveTo(x - 10 * dir, y); c.bezierCurveTo(x - 34 * dir, y - 16, x - 44 * dir, y + 12, x - 64 * dir, y + 4); c.stroke();
      c.strokeStyle = "rgba(46,111,115,.7)";
      c.beginPath(); c.moveTo(x - 8 * dir, y + 5); c.bezierCurveTo(x - 30 * dir, y + 20, x - 46 * dir, y - 6, x - 60 * dir, y + 14); c.stroke(); });
    for (let i = 0; i < 14; i++) huiwen(c, 40 + i * 34, 252, .55, "rgba(138,95,48,.5)"); // 壁画带纹
    // 经幡长串：两道弧线彩幡横贯崖壁（避差异在其上绘制）
    [[36, 118, 484, 104], [36, 226, 484, 214]].forEach(([x1, y1, x2, y2], row) => {
      c.strokeStyle = "rgba(90,64,36,.8)"; c.lineWidth = 2; c.beginPath();
      c.moveTo(x1, y1); c.quadraticCurveTo(260, y1 + 34, x2, y2); c.stroke();
      const cols = ["#2e5f8a", "#f3ead8", "#b03a2e", "#2f6b4a", "#d9a441"];
      for (let i = 0; i < 22; i++) { const t = i / 21, x = x1 + (x2 - x1) * t;
        const y = (1 - t) * (1 - t) * y1 + 2 * (1 - t) * t * (y1 + 34) + t * t * y2;
        c.fillStyle = cols[(i + row) % 5]; c.globalAlpha = .88;
        c.beginPath(); c.moveTo(x - 6, y); c.lineTo(x + 6, y); c.lineTo(x + 4, y + 17); c.lineTo(x - 4, y + 17);
        c.closePath(); c.fill(); c.globalAlpha = 1;
        c.fillStyle = "rgba(90,64,36,.55)"; c.fillRect(x - 2.5, y + 5, 5, 1.6); c.fillRect(x - 2.5, y + 10, 5, 1.6); } });
    // 远景佛塔 + 驼队剪影（沙丘脊线，低对比层次）
    c.fillStyle = "rgba(122,84,44,.8)";
    [452, 478].forEach((x, i) => { const h = 44 - i * 12;
      c.beginPath(); c.moveTo(x - 11, 318); c.lineTo(x, 318 - h); c.lineTo(x + 11, 318); c.closePath(); c.fill();
      c.fillRect(x - 1.5, 318 - h - 12, 3, 13); ellipse(c, x, 318 - h - 14, 3.4, 3.4, "rgba(122,84,44,.9)"); });
    for (let i = 0; i < 4; i++) { const x = 330 + i * 34, y = 330 + (i % 2) * 5, s = .62 - i * .07;
      c.fillStyle = "rgba(96,66,36,.72)";
      c.beginPath(); c.ellipse(x, y, 15 * s + 6, 7 * s + 3, 0, 0, 7); c.fill();
      c.beginPath(); c.arc(x - 6 * s, y - 8 * s, 5 * s + 2, 0, 7); c.fill();
      c.beginPath(); c.arc(x + 5 * s, y - 8 * s, 5 * s + 2, 0, 7); c.fill();
      c.strokeStyle = "rgba(96,66,36,.72)"; c.lineWidth = 3.4; c.lineCap = "round";
      c.beginPath(); c.moveTo(x + 14 * s, y - 3); c.quadraticCurveTo(x + 20 * s, y - 13 * s, x + 23 * s, y - 17 * s); c.stroke();
      [-9, 8].forEach(dx => { c.beginPath(); c.moveTo(x + dx * s, y + 5); c.lineTo(x + dx * s, y + 14 * s); c.stroke(); }); }
    // 藻井华盖：顶部中央莲花藻井
    for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2;
      c.fillStyle = i % 2 ? "rgba(46,111,115,.85)" : "rgba(176,58,46,.85)";
      c.beginPath(); c.ellipse(260 + Math.cos(a) * 26, 40 + Math.sin(a) * 13, 13, 6, a, 0, 7); c.fill(); }
    ellipse(c, 260, 40, 13, 8, "#d9a441"); ellipse(c, 260, 40, 6, 4, "#f3ead8");
    // 中央大龛拱门描金 + 两侧力士剪影(构图中心, 两图共用, 差异在其上)
    c.strokeStyle = "rgba(217,164,65,.75)"; c.lineWidth = 3;
    c.beginPath(); c.moveTo(196, 262); c.lineTo(196, 150); c.quadraticCurveTo(260, 92, 324, 150); c.lineTo(324, 262); c.stroke();
    c.strokeStyle = "rgba(176,58,46,.55)"; c.lineWidth = 1.8;
    c.beginPath(); c.moveTo(206, 262); c.lineTo(206, 154); c.quadraticCurveTo(260, 104, 314, 154); c.lineTo(314, 262); c.stroke();
    for (let i = 0; i < 15; i++) { const a = Math.PI + i / 14 * Math.PI; // 拱门火焰纹珠
      ellipse(c, 260 + Math.cos(a) * 66, 158 + Math.sin(a) * 58, 3, 4.4, i % 2 ? "rgba(199,62,46,.8)" : "rgba(232,196,118,.9)"); }
    [[186, 232], [334, 232]].forEach(([x, y]) => { // 龛侧小像剪影
      ellipse(c, x, y - 22, 6, 7, "rgba(90,64,36,.8)");
      c.fillStyle = "rgba(122,74,44,.8)"; c.beginPath();
      c.moveTo(x - 9, y + 26); c.quadraticCurveTo(x, y - 16, x + 9, y + 26); c.closePath(); c.fill(); });
    // 壁画矿物颜料质感: 石青/石绿/朱砂细点 + 金箔闪点
    for (let i = 0; i < 320; i++) {
      const x = 42 + rnd(i * 3 + 17) * 436, y = 66 + rnd(i * 3 + 18) * 196;
      ellipse(c, x, y, 1.5, 1.1, ["rgba(46,111,115,.30)", "rgba(95,150,110,.28)", "rgba(199,62,46,.26)", "rgba(232,196,118,.4)"][i % 4]); }
    for (let i = 0; i < 42; i++) { // 金箔星点
      const x = 48 + rnd(i * 7 + 3) * 424, y = 70 + rnd(i * 7 + 4) * 188;
      c.strokeStyle = "rgba(255,230,160,.75)"; c.lineWidth = 1.2;
      c.beginPath(); c.moveTo(x - 3, y); c.lineTo(x + 3, y); c.moveTo(x, y - 3); c.lineTo(x, y + 3); c.stroke(); }
    // 香炉青烟: 底部两缕袅袅烟(氛围, 低对比)
    [120, 400].forEach(x => { c.strokeStyle = "rgba(246,239,221,.5)"; c.lineWidth = 2.6; c.lineCap = "round";
      c.beginPath(); c.moveTo(x, 292); c.bezierCurveTo(x - 12, 268, x + 12, 250, x - 4, 226); c.stroke();
      c.strokeStyle = "rgba(246,239,221,.3)"; c.lineWidth = 1.8;
      c.beginPath(); c.moveTo(x + 8, 292); c.bezierCurveTo(x - 2, 270, x + 18, 254, x + 6, 232); c.stroke();
      ellipse(c, x + 3, 296, 13, 5, "rgba(90,64,36,.85)"); ellipse(c, x + 3, 293, 9, 3.4, "rgba(217,164,65,.9)"); });
    // 顶部两尊大飞天剪影(飘带+璎珞, 封面第一眼)
    [[92, 96, 1], [428, 96, -1]].forEach(([x, y, dir]) => {
      c.fillStyle = "rgba(140,86,48,.82)";
      c.beginPath(); c.ellipse(x, y, 20, 8, -.45 * dir, 0, 7); c.fill();
      c.beginPath(); c.arc(x + 21 * dir, y - 10, 7, 0, 7); c.fill();
      ellipse(c, x + 21 * dir, y - 19, 5, 4, "rgba(176,58,46,.85)"); // 发髻
      c.strokeStyle = "rgba(176,58,46,.78)"; c.lineWidth = 5; c.lineCap = "round";
      c.beginPath(); c.moveTo(x - 14 * dir, y - 2); c.bezierCurveTo(x - 52 * dir, y - 26, x - 66 * dir, y + 16, x - 96 * dir, y + 2); c.stroke();
      c.strokeStyle = "rgba(46,111,115,.78)";
      c.beginPath(); c.moveTo(x - 12 * dir, y + 7); c.bezierCurveTo(x - 46 * dir, y + 30, x - 70 * dir, y - 8, x - 90 * dir, y + 20); c.stroke();
      for (let i = 0; i < 5; i++) ellipse(c, x + (10 - i * 2) * dir, y + 8 + i * 6, 2.2, 2.2, i % 2 ? "#e8c476" : "#c73e2e"); });
  }

  function extraDensity(c, li, W, H) { // 场景再加密: 两图共用低对比小元素, 差异在其上绘制不遮挡
    const p = PAL[li] || PAL[0];
    // 上角垂珠串 + 流苏(框景, 贴边)
    [26, W - 26].forEach((x, side) => {
      for (let i = 0; i < 9; i++) ellipse(c, x + Math.sin(i * 1.3 + side) * 3, 34 + i * 11, 2.6, 2.6,
        i % 2 ? "rgba(232,196,118,.8)" : "rgba(199,62,46,.75)");
      c.strokeStyle = "rgba(199,62,46,.7)"; c.lineWidth = 1.4;
      for (let i = -2; i < 3; i++) { c.beginPath(); c.moveTo(x + i * 2, 134);
        c.quadraticCurveTo(x + i * 3.4, 148, x + i * 4.4, 160); c.stroke(); } });
    // 中景纹理短笔触: 草/水/地面(种子固定, 两图一致)
    c.lineCap = "round";
    for (let i = 0; i < 150; i++) {
      const x = 24 + rnd(li * 307 + i * 3) * (W - 48), y = H * .52 + rnd(li * 307 + i * 3 + 1) * H * .42;
      const len = 7 + rnd(i + li) * 13;
      c.strokeStyle = p[4] + (.13 + rnd(i * 5 + li) * .2) + ")"; c.lineWidth = 1.6;
      c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + len * .5, y - 3 - rnd(i) * 4, x + len, y); c.stroke(); }
    // 上景细点: 花瓣/星尘/水泡微粒
    for (let i = 0; i < 70; i++) {
      const x = 20 + rnd(li * 401 + i * 3) * (W - 40), y = 24 + rnd(li * 401 + i * 3 + 1) * H * .44;
      ellipse(c, x, y, 1.4 + rnd(i + li) * 1.8, 1.1 + rnd(i) * 1.3, p[3] + (.3 + rnd(i * 7) * .4) + ")"); }
    // 远景屋脊/塔影带(低对比层次, 中段)
    c.fillStyle = p[1] + ".30)";
    for (let i = 0; i < 6; i++) { const x = 44 + i * 86 + rnd(li + i) * 18, y = 252 + (i % 2) * 14, w = 40 + rnd(i * 3 + li) * 22;
      c.beginPath(); c.moveTo(x - w / 2, y); c.quadraticCurveTo(x, y - 17, x + w / 2, y);
      c.lineTo(x + w / 2 - 6, y + 5); c.lineTo(x - w / 2 + 6, y + 5); c.closePath(); c.fill();
      c.fillRect(x - w / 2 + 8, y + 5, w - 16, 13); }
    // 地面石点与落花
    for (let i = 0; i < 46; i++)
      ellipse(c, 22 + rnd(li * 503 + i * 3) * (W - 44), H - 18 - rnd(li * 503 + i * 3 + 1) * 54,
        2.4 + rnd(i) * 3.6, 1.5 + rnd(i + li) * 1.6, i % 3 ? p[4] + ".28)" : "rgba(232,168,192,.5)");
  }
  /* ===== 大师调色层: 全关统一光色/工笔勾线/框景, 封面关再加密 ===== */
  function masterGrade(c, li, W, H) {
    const p = PAL[li] || PAL[0];
    // 顶部天光洗 + 底部地气反射: 统一色温, 画面有空气感
    let g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, p[0] + ".16)"); g.addColorStop(.42, p[0] + "0)");
    g.addColorStop(.78, p[4] + "0)"); g.addColorStop(1, p[4] + ".15)");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    // 斜射光束: 两道柔光从左上洒入(古典卷轴光感)
    c.save(); c.globalCompositeOperation = "overlay";
    [[-40, 150, .20], [90, 90, .13]].forEach(([x, w, a]) => {
      const lg = c.createLinearGradient(x, 0, x + w + 190, H);
      lg.addColorStop(0, "rgba(255,240,205," + a + ")"); lg.addColorStop(1, "rgba(255,240,205,0)");
      c.fillStyle = lg; c.beginPath();
      c.moveTo(x, 0); c.lineTo(x + w, 0); c.lineTo(x + w + 210, H); c.lineTo(x + 190, H);
      c.closePath(); c.fill(); });
    c.restore();
    // 工笔勾线: 中景轮廓细线群(山石/水纹/屋檐的勾勒感, 低对比)
    c.lineCap = "round";
    for (let i = 0; i < 64; i++) {
      const x = 26 + rnd(li * 613 + i * 3) * (W - 52), y = 120 + rnd(li * 613 + i * 3 + 1) * (H - 170);
      const len = 16 + rnd(i * 3 + li) * 34;
      c.strokeStyle = p[4] + (.10 + rnd(i + li) * .12) + ")"; c.lineWidth = 1.3;
      c.beginPath(); c.moveTo(x, y);
      c.quadraticCurveTo(x + len * .5, y - 5 - rnd(i) * 7, x + len, y - rnd(i * 7) * 4); c.stroke(); }
    // 四角古典角花: 回纹+莲瓣, 框住构图
    [[16, 16, 1, 1], [W - 30, 16, -1, 1], [16, H - 30, 1, -1], [W - 30, H - 30, -1, -1]]
      .forEach(([x, y, fx, fy]) => {
        huiwen(c, x, y, .8, "rgba(176,125,60,.55)");
        for (let i = 0; i < 3; i++) {
          c.fillStyle = i % 2 ? "rgba(46,111,115,.5)" : "rgba(199,62,46,.5)";
          c.beginPath();
          c.ellipse(x + fx * (18 + i * 9), y + fy * (6 + i * 3), 6, 3, fx * fy * .6, 0, 7); c.fill(); } });
    // 内框双线: 画心装裱感
    c.strokeStyle = "rgba(106,74,42,.4)"; c.lineWidth = 2; c.strokeRect(7, 7, W - 14, H - 14);
    c.strokeStyle = "rgba(217,164,65,.35)"; c.lineWidth = 1; c.strokeRect(12, 12, W - 24, H - 24);
  }
  function dunhuangMaster(c, W, H) { // 封面关大师级: 壁画边带/崖壁裂纹/金箔框/前景岩块
    // 上下壁画装饰边带: 菱格+莲瓣连续纹(莫高窟边饰)
    [64, 246].forEach(y => {
      for (let i = 0; i < 18; i++) { const x = 48 + i * 24;
        c.fillStyle = i % 2 ? "rgba(46,111,115,.8)" : "rgba(176,58,46,.8)";
        c.beginPath(); c.moveTo(x, y - 6); c.lineTo(x + 8, y); c.lineTo(x, y + 6); c.lineTo(x - 8, y);
        c.closePath(); c.fill();
        ellipse(c, x + 12, y, 3.4, 2.2, "rgba(232,196,118,.9)"); } });
    // 崖壁风化裂纹 + 岩层阴影块
    c.strokeStyle = "rgba(80,54,28,.4)"; c.lineWidth = 1.4; c.lineCap = "round";
    for (let i = 0; i < 22; i++) {
      let x = 52 + rnd(i * 11 + 5) * 416, y = 74 + rnd(i * 11 + 6) * 170;
      c.beginPath(); c.moveTo(x, y);
      for (let j = 0; j < 4; j++) { x += (rnd(i + j * 3) - .5) * 26; y += 9 + rnd(i + j) * 12; c.lineTo(x, y); }
      c.stroke(); }
    for (let i = 0; i < 16; i++)
      ellipse(c, 56 + rnd(i * 13 + 2) * 408, 84 + rnd(i * 13 + 3) * 168,
        16 + rnd(i) * 26, 6 + rnd(i * 3) * 8, "rgba(90,64,36,.13)");
    // 佛龛描金光圈再加密: 每龛双环
    for (let r = 0; r < 3; r++) for (let q = 0; q < 6; q++) {
      const x = 84 + q * 72, y = 100 + r * 64;
      c.strokeStyle = "rgba(255,226,160,.5)"; c.lineWidth = 1.4;
      c.beginPath(); c.arc(x, y, 19, 0, 7); c.stroke();
      c.strokeStyle = "rgba(217,164,65,.35)";
      c.beginPath(); c.arc(x, y, 24, 0, 7); c.stroke(); }
    // 前景岩块+枯草: 近景压角, 层次拉开
    [[30, 366, 1], [490, 368, -1]].forEach(([x, y, dir]) => {
      c.fillStyle = "rgba(96,66,36,.88)"; c.beginPath();
      c.moveTo(x - 34 * dir, y + 14); c.lineTo(x - 12 * dir, y - 18); c.lineTo(x + 18 * dir, y - 10);
      c.lineTo(x + 34 * dir, y + 14); c.closePath(); c.fill();
      c.fillStyle = "rgba(217,164,65,.5)"; c.beginPath();
      c.moveTo(x - 12 * dir, y - 18); c.lineTo(x + 18 * dir, y - 10); c.lineTo(x + 6 * dir, y + 2);
      c.lineTo(x - 16 * dir, y - 4); c.closePath(); c.fill();
      c.strokeStyle = "rgba(150,108,58,.9)"; c.lineWidth = 2;
      for (let i = 0; i < 7; i++) { c.beginPath(); c.moveTo(x + (i - 3) * 7 * dir, y - 8);
        c.quadraticCurveTo(x + (i - 3) * 9 * dir, y - 26, x + (i - 2) * 11 * dir, y - 34 - rnd(i) * 10); c.stroke(); } });
    // 沙面金粉闪点
    for (let i = 0; i < 90; i++)
      ellipse(c, 18 + rnd(i * 17 + 4) * (W - 36), 296 + rnd(i * 17 + 5) * 76,
        1.6, 1.1, "rgba(255,236,180," + (.35 + rnd(i) * .45) + ")");
  }
  /* ===== 前50冲刺层: 构图焦点/金箔框/色彩统一(两图共用, 差异在其上) ===== */
  function top50Polish(c, li, W, H) {
    const p = PAL[li] || PAL[0];
    // 中心焦点光: 画面中央柔光, 引导视线(封面关更强)
    let g = c.createRadialGradient(W/2, H*.46, 30, W/2, H*.46, H*.72);
    g.addColorStop(0, p[0] + (li === 5 ? ".22)" : ".14)")); g.addColorStop(1, p[0] + "0)");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    // 色彩统一罩: 暖金薄罩压住杂色, 工笔重彩感
    c.fillStyle = "rgba(217,164,65,.05)"; c.fillRect(0, 0, W, H);
    // 对比塑形: 上亮下沉, 主体跳出
    g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, "rgba(255,250,230,.10)"); g.addColorStop(.5, "rgba(255,250,230,0)");
    g.addColorStop(1, "rgba(40,28,14,.14)");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    // 金箔画框: 双金线+四边金点连续纹(装裱完成度, 缩略图可见)
    c.strokeStyle = "rgba(217,164,65,.85)"; c.lineWidth = 3; c.strokeRect(3, 3, W - 6, H - 6);
    c.strokeStyle = "rgba(138,95,48,.7)"; c.lineWidth = 1.4; c.strokeRect(9, 9, W - 18, H - 18);
    c.fillStyle = "rgba(255,236,180,.9)";
    for (let x = 22; x < W - 12; x += 26) { c.beginPath(); c.arc(x, 6, 1.9, 0, 7); c.fill();
      c.beginPath(); c.arc(x, H - 6, 1.9, 0, 7); c.fill(); }
    for (let y = 22; y < H - 12; y += 26) { c.beginPath(); c.arc(6, y, 1.9, 0, 7); c.fill();
      c.beginPath(); c.arc(W - 6, y, 1.9, 0, 7); c.fill(); }
    // 四角金莲角饰(放大, 第一眼精致)
    [[24, 24, 1, 1], [W - 24, 24, -1, 1], [24, H - 24, 1, -1], [W - 24, H - 24, -1, -1]]
      .forEach(([x, y, fx, fy]) => {
        for (let i = -1; i < 2; i++) {
          c.fillStyle = i ? "rgba(199,62,46,.75)" : "rgba(217,164,65,.9)";
          c.beginPath();
          c.ellipse(x + fx * i * 9, y + fy * (i ? 5 : 0), 8, 4.4, fx * fy * i * .55, 0, 7); c.fill(); }
        ellipse(c, x, y, 3.4, 3.4, "#fff3cf"); });
    if (li === 5) { // 封面关: 中央大龛金辉+顶部藻井光晕再强化
      g = c.createRadialGradient(260, 178, 8, 260, 178, 118);
      g.addColorStop(0, "rgba(255,226,160,.30)"); g.addColorStop(1, "rgba(255,226,160,0)");
      c.fillStyle = g; c.fillRect(130, 50, 260, 260);
      g = c.createRadialGradient(260, 40, 4, 260, 40, 86);
      g.addColorStop(0, "rgba(255,240,205,.4)"); g.addColorStop(1, "rgba(255,240,205,0)");
      c.fillStyle = g; c.fillRect(170, 0, 180, 110);
      // 崖壁矿物色再润: 石青石绿薄罩分带
      c.fillStyle = "rgba(46,111,115,.07)"; c.fillRect(38, 66, 444, 64);
      c.fillStyle = "rgba(95,150,110,.06)"; c.fillRect(38, 130, 444, 64);
      c.fillStyle = "rgba(199,62,46,.05)"; c.fillRect(38, 194, 444, 66); }
  }
  /* ===== 封面终饰: 千佛/藻井/供养人/驼队(两图共用, 差异在其上) ===== */
  function coverFinale(c, li, W, H) {
    if (li !== 5) { // 全关微光尘: 统一精致感
      for (let i = 0; i < 46; i++) ellipse(c, 18 + rnd(i * 3 + li) * (W - 36),
        16 + rnd(i * 7 + li) * (H - 32), 1.1, 1.1, "rgba(255,240,200,.28)"); return; }
    // 两侧千佛点阵壁: 小龛圆光密排, 莫高窟标志
    [30, W - 30].forEach(x0 => { for (let r = 0; r < 9; r++) for (let k = 0; k < 2; k++) {
      const x = x0 + (k - .5) * 15, y = 74 + r * 27;
      c.strokeStyle = "rgba(217,164,65,.55)"; c.lineWidth = 1;
      c.beginPath(); c.arc(x, y, 6.4, 0, 7); c.stroke();
      ellipse(c, x, y - 1.6, 2.1, 2.5, "rgba(255,236,190,.8)");
      ellipse(c, x, y + 3.4, 3.2, 2.2, r % 2 ? "rgba(46,111,115,.75)" : "rgba(199,62,46,.7)"); } });
    // 顶部藻井莲环: 同心莲瓣三环
    for (let ring = 0; ring < 3; ring++) { const R = 44 - ring * 13, n = 16 - ring * 3;
      for (let i = 0; i < n; i++) { const a = i / n * 6.283;
        c.fillStyle = ["rgba(199,62,46,.5)", "rgba(46,111,115,.5)", "rgba(217,164,65,.65)"][ring];
        c.beginPath(); c.ellipse(260 + Math.cos(a) * R, 42 + Math.sin(a) * R * .42,
          6.5 - ring, 3 - ring * .5, a, 0, 7); c.fill(); } }
    ellipse(c, 260, 42, 7, 4.6, "rgba(255,243,207,.95)");
    // 崖脚供养人小影一列: 壁画人物剪影
    for (let i = 0; i < 7; i++) { const x = 92 + i * 56, y = 292 + (i % 2) * 4;
      ellipse(c, x, y - 13, 3.4, 4, "rgba(74,52,32,.75)");
      c.fillStyle = i % 2 ? "rgba(46,111,115,.62)" : "rgba(164,58,44,.62)";
      c.beginPath(); c.moveTo(x - 5, y + 8); c.quadraticCurveTo(x, y - 10, x + 5, y + 8);
      c.closePath(); c.fill(); line(c, x + 4, y - 6, x + 10, y - 12, "rgba(74,52,32,.6)", 1.6); }
    // 丝路驼队远影 + 金尘
    for (let i = 0; i < 4; i++) { const x = 356 + i * 34, y = 330 - i * 3, s = .62 - i * .07;
      c.fillStyle = "rgba(90,62,36,.55)";
      c.beginPath(); c.ellipse(x, y, 13 * s + 4, 6 * s + 2, 0, 0, 7); c.fill();
      ellipse(c, x - 4, y - 7 * s, 5 * s + 1.6, 4 * s + 1.2, "rgba(90,62,36,.55)");
      line(c, x + 12 * s, y - 2, x + 17 * s, y - 11 * s, "rgba(90,62,36,.55)", 2.4);
      [-8, 7].forEach(dx => line(c, x + dx * s, y + 4, x + dx * s, y + 13 * s, "rgba(90,62,36,.5)", 1.8)); }
    for (let i = 0; i < 130; i++) ellipse(c, 16 + rnd(i * 11) * (W - 32),
      14 + rnd(i * 13) * (H - 28), 1.2, 1.2, "rgba(255,238,190," + (.18 + rnd(i) * .4) + ")");
    // 底部卷轴题签带: 朱红小印+金字点
    c.fillStyle = "rgba(164,58,44,.88)"; c.fillRect(W - 58, H - 34, 22, 22);
    c.fillStyle = "rgba(255,243,207,.95)"; c.font = "bold 13px serif";
    c.textAlign = "center"; c.fillText("敦", W - 47, H - 18);
  }

  /* ===== 冲刺终层: 飞天华盖/经幡珠帘/金线勾勒(两图共用, 差异在其上) ===== */
  function sprintFinale(c, li, W, H) {
    // 四边垂珠流苏: 上沿珠帘, 装裱华盖感
    for (let x = 28; x < W - 20; x += 24) {
      line(c, x, 12, x, 24 + ((x / 24) % 3) * 4, "rgba(217,164,65,.5)", 1);
      ellipse(c, x, 27 + ((x / 24) % 3) * 4, 2.2, 2.8, "rgba(255,236,180,.85)"); }
    // 双侧金线回纹竖带
    [16, W - 16].forEach(x => { for (let y = 36; y < H - 30; y += 30) {
      c.strokeStyle = "rgba(217,164,65,.45)"; c.lineWidth = 1.3;
      c.strokeRect(x - 5, y, 10, 10); c.strokeRect(x - 2.5, y + 2.5, 5, 5); } });
    if (li !== 5) return;
    // 封面: 双飞天华盖剪影(飘带+璎珞), 顶部构图
    [[150, 66, 1], [370, 66, -1]].forEach(([x, y, dir]) => {
      c.strokeStyle = "rgba(46,111,115,.65)"; c.lineWidth = 5; c.lineCap = "round";
      c.beginPath(); c.moveTo(x - 44 * dir, y + 16);
      c.bezierCurveTo(x - 18 * dir, y - 20, x + 22 * dir, y + 26, x + 52 * dir, y - 8); c.stroke();
      c.strokeStyle = "rgba(199,62,46,.55)"; c.lineWidth = 3.4;
      c.beginPath(); c.moveTo(x - 40 * dir, y + 24);
      c.bezierCurveTo(x - 10 * dir, y - 8, x + 26 * dir, y + 34, x + 50 * dir, y + 4); c.stroke();
      ellipse(c, x, y, 6, 7.4, "rgba(255,236,200,.92)");
      c.fillStyle = "rgba(164,58,44,.78)"; c.beginPath();
      c.moveTo(x - 8, y + 22); c.quadraticCurveTo(x, y + 2, x + 9, y + 22);
      c.quadraticCurveTo(x, y + 30, x - 8, y + 22); c.fill();
      for (let i = 0; i < 7; i++) ellipse(c, x + (i - 3) * 4.4, y + 15 + Math.abs(i - 3) * 1.6,
        1.7, 1.7, "rgba(255,226,160,.95)"); });
    // 中央大龛火焰背光: 放射金焰纹
    for (let i = 0; i < 28; i++) { const a = i / 28 * 6.283;
      line(c, 260 + Math.cos(a) * 62, 178 + Math.sin(a) * 62,
        260 + Math.cos(a) * (78 + (i % 3) * 7), 178 + Math.sin(a) * (78 + (i % 3) * 7),
        "rgba(217,164,65,.34)", 2.2); }
    // 底部莲台水波带: 莲瓣连续纹
    for (let x = 30; x < W - 24; x += 26) {
      c.fillStyle = ((x / 26) | 0) % 2 ? "rgba(46,111,115,.4)" : "rgba(199,62,46,.36)";
      c.beginPath(); c.ellipse(x, H - 18, 11, 5.4, 0, 3.14, 6.29); c.fill(); }
  }

  /* ===== 清晰终饰: 提亮去浊/墨线提神/朱青点睛(两图共用, 差异在其上) ===== */
  function clarityFinale(c, li, W, H) {
    // 宣纸提亮: 压掉褐浊, 让主体与标记跳出(封面关更强)
    c.fillStyle = li === 5 ? "rgba(255,248,228,.13)" : "rgba(255,248,228,.08)";
    c.fillRect(14, 14, W - 28, H - 28);
    // 内框墨线双勾: 工笔收边, 缩略图轮廓清晰
    c.strokeStyle = "rgba(58,40,22,.55)"; c.lineWidth = 2; c.strokeRect(14, 14, W - 28, H - 28);
    c.strokeStyle = "rgba(217,164,65,.65)"; c.lineWidth = 1; c.strokeRect(18, 18, W - 36, H - 36);
    // 朱青点睛: 四边小菱点交替, 色彩记忆点
    for (let x = 40; x < W - 30; x += 34) {
      const col = ((x / 34) | 0) % 2 ? "rgba(46,111,115,.8)" : "rgba(199,62,46,.8)";
      [[x, 14], [x, H - 14]].forEach(([px, py]) => { c.fillStyle = col; c.beginPath();
        c.moveTo(px, py - 4); c.lineTo(px + 4, py); c.lineTo(px, py + 4); c.lineTo(px - 4, py);
        c.closePath(); c.fill(); }); }
    if (li !== 5) return;
    // 封面: 佛龛墨线提神弧(对齐龛阵) + 中央龛金环双勾
    c.strokeStyle = "rgba(74,52,32,.34)"; c.lineWidth = 1.4;
    for (let r = 0; r < 3; r++) for (let q = 0; q < 6; q++) {
      c.beginPath(); c.arc(84 + q * 72, 100 + r * 64, 25, 3.35, 6.05); c.stroke(); }
    c.strokeStyle = "rgba(255,226,160,.75)"; c.lineWidth = 2.4;
    c.beginPath(); c.arc(260, 178, 56, 0, 7); c.stroke();
    c.strokeStyle = "rgba(164,58,44,.55)"; c.lineWidth = 1.4;
    c.beginPath(); c.arc(260, 178, 61, 0, 7); c.stroke();
  }

  /* ===== 美术专项: 电影级构图/笔触纹理/光影/收藏质感(8关,两图共用,差异在其上,坐标不变) ===== */
  function cinematicArt(c, li, W, H) {
    const palettes = [
      ["rgba(46,111,90,", "rgba(255,214,150,", "rgba(24,64,52,"],   // 江南园林 青绿+暖阳
      ["rgba(28,96,128,", "rgba(255,226,170,", "rgba(16,52,84,"],   // 南海渔港 海蓝+落日
      ["rgba(120,52,44,", "rgba(255,196,110,", "rgba(40,26,54,"],    // 长安夜市 朱红+灯火
      ["rgba(24,84,110,", "rgba(170,240,230,", "rgba(10,40,66,"],    // 东海龙宫 深海青光
      ["rgba(90,120,160,", "rgba(255,240,214,", "rgba(44,62,96,"],   // 雪山小筑 冷蓝+炉火
      ["rgba(150,96,52,", "rgba(255,222,160,", "rgba(74,48,28,"],    // 敦煌 矿物赭金
      ["rgba(52,70,110,", "rgba(255,214,150,", "rgba(22,30,58,"],    // 苏州园林夜 月夜黛蓝
      ["rgba(70,118,110,", "rgba(255,232,190,", "rgba(34,70,66,"]];  // 西湖断桥 青绿烟雨
    const [wash, glow, shade] = palettes[li] || palettes[0];
    // 1) 电影色温罩: 上暖下冷双渐变, 统一色调不压主体
    let g = c.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, glow + ".14)"); g.addColorStop(.45, wash + ".05)"); g.addColorStop(1, shade + ".16)");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    // 2) 主光源光晕(每关焦点偏移) + 斜射光束, 空间层次
    const fx = W * (.38 + (li % 3) * .12), fy = H * .34;
    g = c.createRadialGradient(fx, fy, 8, fx, fy, 300);
    g.addColorStop(0, glow + ".30)"); g.addColorStop(.5, glow + ".10)"); g.addColorStop(1, glow + "0)");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.save(); c.globalCompositeOperation = "overlay";
    [[fx - 150, .10], [fx + 30, .07]].forEach(([x, a]) => {
      const lg = c.createLinearGradient(x, 0, x + 190, H);
      lg.addColorStop(0, "rgba(255,244,200," + a + ")"); lg.addColorStop(1, "rgba(255,244,200,0)");
      c.fillStyle = lg; c.beginPath();
      c.moveTo(x, 0); c.lineTo(x + 74, 0); c.lineTo(x + 250, H); c.lineTo(x + 120, H); c.closePath(); c.fill(); });
    c.restore();
    // 3) 工笔笔触: 220道方向性短皴(种子确定,两图一致), 细腻不杂乱
    c.lineCap = "round";
    for (let i = 0; i < 220; i++) {
      const x = 24 + rnd(li * 977 + i * 3) * (W - 48), y = 24 + rnd(li * 613 + i * 7) * (H - 48);
      const len = 7 + rnd(i * 11 + li) * 20, ang = (li % 2 ? .5 : -.35) + (rnd(i * 13) - .5) * .7;
      c.strokeStyle = (i % 3 ? shade : wash) + (0.05 + rnd(i * 17) * 0.09).toFixed(3) + ")";
      c.lineWidth = .8 + rnd(i * 19) * 1.5;
      c.beginPath(); c.moveTo(x, y);
      c.quadraticCurveTo(x + Math.cos(ang) * len * .5, y + Math.sin(ang) * len * .5 - 2,
        x + Math.cos(ang) * len, y + Math.sin(ang) * len); c.stroke(); }
    // 4) 宣纸纤维 + 矿物颜料颗粒: 收藏品纸面质感
    for (let i = 0; i < 260; i++) {
      const x = rnd(li * 331 + i * 5) * W, y = rnd(li * 449 + i * 9) * H;
      c.strokeStyle = "rgba(120,92,54," + (0.04 + rnd(i * 23) * 0.07).toFixed(3) + ")"; c.lineWidth = .7;
      c.beginPath(); c.moveTo(x, y); c.lineTo(x + 4 + rnd(i * 29) * 7, y + (rnd(i * 31) - .5) * 3); c.stroke(); }
    for (let i = 0; i < 150; i++) {
      const x = 20 + rnd(li * 701 + i * 3) * (W - 40), y = 20 + rnd(li * 809 + i * 7) * (H - 40);
      ellipse(c, x, y, .8 + rnd(i * 37) * 1.7, .8 + rnd(i * 41) * 1.4,
        (i % 4 ? glow : wash) + (0.10 + rnd(i * 43) * 0.20).toFixed(3) + ")"); }
    // 5) 前景框景剪影(四角压暗+主题枝影), 电影纵深, 只贴边不遮中心差异
    const corner = (x, y, sx, sy) => {
      const cg = c.createRadialGradient(x, y, 4, x, y, 150);
      cg.addColorStop(0, shade + ".34)"); cg.addColorStop(1, shade + "0)");
      c.fillStyle = cg; c.fillRect(Math.min(x, x + sx * 150), Math.min(y, y + sy * 150), 150, 150);
      c.strokeStyle = shade + ".42)"; c.lineCap = "round";
      for (let i = 0; i < 7; i++) { c.lineWidth = 3.4 - i * .38;
        c.beginPath(); c.moveTo(x, y + sy * i * 9);
        c.quadraticCurveTo(x + sx * (44 + i * 13), y + sy * (16 + i * 7),
          x + sx * (86 + i * 16), y + sy * (6 + i * 12)); c.stroke();
        ellipse(c, x + sx * (70 + i * 15), y + sy * (10 + i * 11), 6.5 - i * .5, 3.4 - i * .2, wash + ".30)"); } };
    corner(0, 0, 1, 1); corner(W, 0, -1, 1); corner(0, H, 1, -1); corner(W, H, -1, -1);
    // 6) 地面/水面反光带 + 底部沉影, 主体立住
    g = c.createLinearGradient(0, H * .72, 0, H);
    g.addColorStop(0, glow + "0)"); g.addColorStop(.55, glow + ".10)"); g.addColorStop(1, shade + ".22)");
    c.fillStyle = g; c.fillRect(0, H * .72, W, H * .28);
    for (let i = 0; i < 26; i++) { const y = H * .76 + rnd(li * 101 + i * 3) * H * .2;
      line(c, 40 + rnd(i * 47 + li) * (W - 160), y, 90 + rnd(i * 53 + li) * (W - 90), y,
        glow + (0.10 + rnd(i * 59) * 0.16).toFixed(3) + ")", 1.3); }
    // 7) 暗角收束 + 金箔微光边(装裱收藏感)
    g = c.createRadialGradient(W / 2, H / 2, H * .42, W / 2, H / 2, W * .78);
    g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, shade + ".30)");
    c.fillStyle = g; c.fillRect(0, 0, W, H);
    c.strokeStyle = "rgba(232,190,96,.55)"; c.lineWidth = 1.2; c.strokeRect(21, 21, W - 42, H - 42);
  }
  /* ===== 真重画: 8关场景主体(建筑/人物/植物/物件,前中远景,两图共用,差异在其上) ===== */
  function gshadow(c, x, y, rx, a) { ellipse(c, x, y, rx, rx * .22, "rgba(30,26,18," + (a || .22) + ")"); }
  function person(c, x, y, s, robe, trim, hat) { // 古装人物: 发髻/交领/广袖/腰带/裙褶, 脚底=y
    gshadow(c, x, y + 2 * s, 17 * s, .2);
    c.fillStyle = robe; c.beginPath(); // 袍身
    c.moveTo(x - 10 * s, y - 46 * s); c.quadraticCurveTo(x, y - 52 * s, x + 10 * s, y - 46 * s);
    c.lineTo(x + 17 * s, y); c.quadraticCurveTo(x, y + 3 * s, x - 17 * s, y); c.closePath(); c.fill();
    c.fillStyle = "rgba(255,255,255,.14)"; c.beginPath(); // 受光面
    c.moveTo(x - 10 * s, y - 46 * s); c.lineTo(x - 2 * s, y - 48 * s); c.lineTo(x - 5 * s, y); c.lineTo(x - 17 * s, y); c.closePath(); c.fill();
    c.strokeStyle = "rgba(30,24,16,.35)"; c.lineWidth = 1.1 * s; // 裙褶
    [-9, -4, 3, 9].forEach(dx => { c.beginPath(); c.moveTo(x + dx * .5 * s, y - 26 * s);
      c.quadraticCurveTo(x + dx * s, y - 12 * s, x + dx * 1.25 * s, y - 1 * s); c.stroke(); });
    c.strokeStyle = trim; c.lineWidth = 2.4 * s; c.lineCap = "round"; // 交领
    c.beginPath(); c.moveTo(x - 7 * s, y - 47 * s); c.lineTo(x, y - 36 * s); c.lineTo(x + 7 * s, y - 47 * s); c.stroke();
    c.fillStyle = trim; c.fillRect(x - 11 * s, y - 28 * s, 22 * s, 4.4 * s); // 腰带
    ellipse(c, x, y - 25.8 * s, 3 * s, 2.6 * s, "#e8c476");
    c.strokeStyle = robe; c.lineWidth = 8 * s; // 广袖双臂
    c.beginPath(); c.moveTo(x - 9 * s, y - 43 * s); c.quadraticCurveTo(x - 20 * s, y - 32 * s, x - 16 * s, y - 20 * s); c.stroke();
    c.beginPath(); c.moveTo(x + 9 * s, y - 43 * s); c.quadraticCurveTo(x + 20 * s, y - 34 * s, x + 15 * s, y - 24 * s); c.stroke();
    c.strokeStyle = trim; c.lineWidth = 2 * s;
    c.beginPath(); c.moveTo(x - 19 * s, y - 24 * s); c.lineTo(x - 13 * s, y - 17 * s); c.stroke();
    c.beginPath(); c.moveTo(x + 18 * s, y - 28 * s); c.lineTo(x + 12 * s, y - 21 * s); c.stroke();
    ellipse(c, x - 15 * s, y - 18 * s, 3 * s, 3.4 * s, "#e8b98a"); ellipse(c, x + 14 * s, y - 22 * s, 3 * s, 3.4 * s, "#e8b98a");
    ellipse(c, x, y - 56 * s, 8 * s, 9 * s, "#eec39a"); // 头
    c.fillStyle = "#2b2118"; c.beginPath(); c.arc(x, y - 59 * s, 8 * s, Math.PI * 1.02, Math.PI * 1.98); c.fill();
    ellipse(c, x, y - 67 * s, 4 * s, 3.6 * s, "#2b2118"); // 发髻
    line(c, x - 6 * s, y - 66 * s, x + 7 * s, y - 69 * s, "#c9a24a", 1.6 * s); // 发簪
    ellipse(c, x - 3 * s, y - 56 * s, 1.1 * s, 1.4 * s, "#333"); ellipse(c, x + 3 * s, y - 56 * s, 1.1 * s, 1.4 * s, "#333");
    c.strokeStyle = "rgba(150,80,60,.8)"; c.lineWidth = 1.2 * s;
    c.beginPath(); c.arc(x, y - 51.5 * s, 2.6 * s, .3, Math.PI - .3); c.stroke();
    if (hat) { c.fillStyle = hat; c.beginPath(); // 斗笠/幞头
      c.moveTo(x - 15 * s, y - 62 * s); c.quadraticCurveTo(x, y - 76 * s, x + 15 * s, y - 62 * s);
      c.quadraticCurveTo(x, y - 57 * s, x - 15 * s, y - 62 * s); c.fill();
      c.strokeStyle = "rgba(90,64,36,.5)"; c.lineWidth = 1 * s;
      [-9, -4, 2, 8].forEach(dx => { c.beginPath(); c.moveTo(x + dx * s, y - 63 * s);
        c.quadraticCurveTo(x + dx * .5 * s, y - 70 * s, x, y - 73 * s); c.stroke(); }); }
    ellipse(c, x - 7 * s, y + 1 * s, 5 * s, 2.2 * s, "#3a2c1e"); ellipse(c, x + 7 * s, y + 1 * s, 5 * s, 2.2 * s, "#3a2c1e"); }
  function roofTier(c, x, y, w, h, col) { // 飞檐翘角屋顶: 瓦垄+脊兽
    c.fillStyle = col; c.beginPath();
    c.moveTo(x - w / 2, y); c.quadraticCurveTo(x - w * .34, y - h * .72, x - w * .2, y - h);
    c.lineTo(x + w * .2, y - h); c.quadraticCurveTo(x + w * .34, y - h * .72, x + w / 2, y);
    c.quadraticCurveTo(x + w * .3, y + h * .22, x, y + h * .16);
    c.quadraticCurveTo(x - w * .3, y + h * .22, x - w / 2, y); c.fill();
    c.strokeStyle = "rgba(255,255,255,.20)"; c.lineWidth = 1.2;
    for (let i = -4; i < 5; i++) { c.beginPath(); c.moveTo(x + i * w * .045, y - h + 2);
      c.quadraticCurveTo(x + i * w * .085, y - h * .4, x + i * w * .105, y + h * .1); c.stroke(); }
    c.fillStyle = "rgba(0,0,0,.28)"; c.fillRect(x - w * .2, y - h - 3, w * .4, 4);
    ellipse(c, x - w * .2, y - h - 4, 3.4, 4.4, col); ellipse(c, x + w * .2, y - h - 4, 3.4, 4.4, col); }
  function pavilion(c, x, y, s, roof, wall) { // 亭台: 台基/柱/栏杆/窗棂/重檐, 基底=y
    gshadow(c, x, y + 4 * s, 52 * s, .24);
    c.fillStyle = "#9a8a70"; c.beginPath(); c.roundRect(x - 48 * s, y - 8 * s, 96 * s, 10 * s, 3 * s); c.fill();
    c.fillStyle = "#b3a284"; c.fillRect(x - 40 * s, y - 13 * s, 80 * s, 6 * s);
    [-16, 0, 16].forEach(dx => c.fillRect(x + (dx - 7) * s, y + 1 * s, 14 * s, 3 * s)); // 台阶
    c.fillStyle = wall; c.fillRect(x - 36 * s, y - 58 * s, 72 * s, 46 * s);
    lattice(c, x - 30 * s, y - 52 * s, 24 * s, 32 * s); lattice(c, x + 7 * s, y - 52 * s, 24 * s, 32 * s);
    c.fillStyle = "rgba(255,214,140,.5)"; c.fillRect(x - 27 * s, y - 49 * s, 18 * s, 26 * s);
    c.fillRect(x + 10 * s, y - 49 * s, 18 * s, 26 * s);
    [-40, -14, 14, 40].forEach(dx => { c.fillStyle = "#7a3b2e"; c.fillRect(x + (dx - 3) * s, y - 62 * s, 6 * s, 52 * s);
      c.fillStyle = "rgba(255,255,255,.18)"; c.fillRect(x + (dx - 3) * s, y - 62 * s, 2 * s, 52 * s); });
    c.strokeStyle = "#6a4a2a"; c.lineWidth = 2.6 * s; // 栏杆
    c.beginPath(); c.moveTo(x - 44 * s, y - 22 * s); c.lineTo(x + 44 * s, y - 22 * s); c.stroke();
    for (let i = -5; i < 6; i++) line(c, x + i * 8 * s, y - 22 * s, x + i * 8 * s, y - 12 * s, "#6a4a2a", 1.8 * s);
    roofTier(c, x, y - 60 * s, 118 * s, 26 * s, roof);
    c.fillStyle = wall; c.fillRect(x - 20 * s, y - 92 * s, 40 * s, 14 * s);
    lattice(c, x - 15 * s, y - 90 * s, 30 * s, 10 * s);
    roofTier(c, x, y - 90 * s, 76 * s, 22 * s, roof);
    line(c, x, y - 112 * s, x, y - 122 * s, "#c9a24a", 2.4 * s); ellipse(c, x, y - 125 * s, 3.6 * s, 4.6 * s, "#e8c476");
    [-46, 46].forEach(dx => { lantern(c, x + dx * s, y - 44 * s, .62 * s); }); }
  function pine(c, x, y, s, col, snowCap) { // 苍松: 虬干/分枝/针叶团
    gshadow(c, x, y + 3 * s, 30 * s, .2);
    c.strokeStyle = "#5a4030"; c.lineCap = "round";
    c.lineWidth = 9 * s; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - 8 * s, y - 44 * s, x + 4 * s, y - 82 * s); c.stroke();
    c.lineWidth = 4.5 * s;
    [[4, -82, -38, -104], [2, -70, 40, -92], [0, -56, -44, -66], [3, -90, 26, -118]].forEach(([x1, y1, x2, y2]) => {
      c.beginPath(); c.moveTo(x + x1 * s, y + y1 * s);
      c.quadraticCurveTo(x + (x1 + x2) / 2 * s, y + (y1 + y2) / 2 * s - 8 * s, x + x2 * s, y + y2 * s); c.stroke(); });
    c.strokeStyle = "rgba(40,28,18,.55)"; c.lineWidth = 1.4 * s; // 树皮纹
    for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(x - 4 * s, y - i * 13 * s);
      c.quadraticCurveTo(x + 3 * s, y - (i * 13 + 6) * s, x - 2 * s, y - (i * 13 + 12) * s); c.stroke(); }
    [[-40, -108, 30], [42, -96, 28], [-46, -70, 26], [28, -122, 26], [2, -128, 30]].forEach(([dx, dy, r], k) => {
      for (let i = 0; i < 9; i++) { const a = i / 9 * 6.28;
        ellipse(c, x + (dx + Math.cos(a) * r * .62) * s, y + (dy + Math.sin(a) * r * .3) * s,
          r * .42 * s, r * .2 * s, i % 2 ? col : "rgba(24,54,40,.92)"); }
      ellipse(c, x + dx * s, y + (dy - 3) * s, r * .5 * s, r * .24 * s, "rgba(120,170,130,.55)");
      if (snowCap) ellipse(c, x + dx * s, y + (dy - r * .3) * s, r * .55 * s, r * .17 * s, "rgba(253,250,240,.95)"); }); }
  function willow(c, x, y, s) { // 垂柳: 曲干/冠/千丝
    gshadow(c, x, y + 3 * s, 34 * s, .2);
    c.strokeStyle = "#5f4a34"; c.lineCap = "round"; c.lineWidth = 10 * s;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - 10 * s, y - 52 * s, x + 2 * s, y - 92 * s); c.stroke();
    c.lineWidth = 5 * s;
    [[-34, -118], [0, -128], [36, -114]].forEach(([dx, dy]) => { c.beginPath();
      c.moveTo(x + 2 * s, y - 90 * s); c.quadraticCurveTo(x + dx * .6 * s, y - 108 * s, x + dx * s, y + dy * s); c.stroke(); });
    for (let i = 0; i < 46; i++) { const dx = (rnd(i * 3 + x) - .5) * 104, len = 62 + rnd(i * 7) * 52;
      c.strokeStyle = i % 3 ? "rgba(95,150,110,.8)" : "rgba(61,122,95,.85)"; c.lineWidth = 2 * s;
      c.beginPath(); c.moveTo(x + dx * s, y - (112 - Math.abs(dx) * .28) * s);
      c.quadraticCurveTo(x + (dx + 7) * s, y - (112 - len * .55) * s, x + (dx + 3) * s, y - (112 - len) * s); c.stroke();
      ellipse(c, x + (dx + 3) * s, y - (112 - len) * s, 3.4 * s, 5 * s, "rgba(120,175,130,.8)"); }
    ellipse(c, x, y - 120 * s, 46 * s, 17 * s, "rgba(85,140,105,.75)");
    ellipse(c, x - 22 * s, y - 128 * s, 28 * s, 12 * s, "rgba(130,180,140,.6)"); }
  function rock(c, x, y, s, col) { // 太湖石: 瘦皱漏透+苔点+草
    gshadow(c, x, y + 3 * s, 30 * s, .22);
    c.fillStyle = col; c.beginPath();
    c.moveTo(x - 28 * s, y); c.lineTo(x - 20 * s, y - 34 * s); c.lineTo(x - 6 * s, y - 52 * s);
    c.lineTo(x + 12 * s, y - 44 * s); c.lineTo(x + 26 * s, y - 18 * s); c.lineTo(x + 22 * s, y); c.closePath(); c.fill();
    c.fillStyle = "rgba(255,255,255,.22)"; c.beginPath();
    c.moveTo(x - 6 * s, y - 52 * s); c.lineTo(x + 12 * s, y - 44 * s); c.lineTo(x + 4 * s, y - 12 * s);
    c.lineTo(x - 12 * s, y - 22 * s); c.closePath(); c.fill();
    c.fillStyle = "rgba(0,0,0,.20)"; c.beginPath();
    c.moveTo(x + 12 * s, y - 44 * s); c.lineTo(x + 26 * s, y - 18 * s); c.lineTo(x + 22 * s, y);
    c.lineTo(x + 4 * s, y - 12 * s); c.closePath(); c.fill();
    [[-10, -34, 5], [8, -26, 4], [-2, -14, 3.4]].forEach(([dx, dy, r]) =>
      ellipse(c, x + dx * s, y + dy * s, r * s, r * 1.35 * s, "rgba(40,44,40,.75)"));
    for (let i = 0; i < 14; i++) ellipse(c, x + (rnd(i * 3 + x) - .5) * 42 * s,
      y - rnd(i * 7) * 44 * s, 2.6 * s, 1.8 * s, "rgba(95,150,110,.65)");
    c.strokeStyle = "rgba(61,122,95,.9)"; c.lineWidth = 2 * s; c.lineCap = "round";
    for (let i = -3; i < 4; i++) { c.beginPath(); c.moveTo(x + i * 8 * s, y);
      c.quadraticCurveTo(x + (i * 8 + 5) * s, y - 14 * s, x + (i * 8 + 11) * s, y - 20 * s); c.stroke(); } }
  function boat(c, x, y, s, hull, sailCol) { // 乌篷/帆船: 船板/篷/桅帆索具/船夫/水痕, 水线=y
    ellipse(c, x, y + 8 * s, 62 * s, 7 * s, "rgba(20,50,56,.30)");
    c.strokeStyle = "rgba(246,239,221,.55)"; c.lineWidth = 1.8 * s;
    [-44, -18, 16, 42].forEach(dx => { c.beginPath(); c.arc(x + dx * s, y + 10 * s, 13 * s, .25, Math.PI - .25); c.stroke(); });
    c.fillStyle = hull; c.beginPath();
    c.moveTo(x - 58 * s, y - 16 * s); c.quadraticCurveTo(x - 40 * s, y + 6 * s, x, y + 7 * s);
    c.quadraticCurveTo(x + 42 * s, y + 6 * s, x + 60 * s, y - 20 * s);
    c.lineTo(x + 50 * s, y - 24 * s); c.lineTo(x - 48 * s, y - 22 * s); c.closePath(); c.fill();
    c.strokeStyle = "rgba(255,240,210,.35)"; c.lineWidth = 1.4 * s;
    [-12, -5, 2].forEach(dy => { c.beginPath(); c.moveTo(x - 50 * s, y + dy * s);
      c.quadraticCurveTo(x, y + (dy + 7) * s, x + 52 * s, y + (dy - 3) * s); c.stroke(); });
    c.fillStyle = "#4a3626"; c.fillRect(x - 30 * s, y - 44 * s, 46 * s, 23 * s); // 船篷
    c.strokeStyle = "rgba(230,205,160,.6)"; c.lineWidth = 1.6 * s;
    for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(x + (-28 + i * 8) * s, y - 44 * s);
      c.lineTo(x + (-28 + i * 8) * s, y - 21 * s); c.stroke(); }
    c.fillStyle = "#2e2118"; c.fillRect(x - 18 * s, y - 40 * s, 20 * s, 17 * s);
    ellipse(c, x - 8 * s, y - 32 * s, 4.4 * s, 5 * s, "#e8b98a");
    line(c, x + 24 * s, y - 22 * s, x + 24 * s, y - 96 * s, "#5a4030", 4 * s); // 桅
    c.fillStyle = sailCol; c.beginPath(); // 帆
    c.moveTo(x + 27 * s, y - 94 * s); c.quadraticCurveTo(x + 62 * s, y - 66 * s, x + 54 * s, y - 30 * s);
    c.lineTo(x + 27 * s, y - 34 * s); c.closePath(); c.fill();
    c.strokeStyle = "rgba(120,90,50,.55)"; c.lineWidth = 1.6 * s;
    [-84, -70, -56, -43].forEach(dy => { c.beginPath(); c.moveTo(x + 27 * s, y + dy * s);
      c.quadraticCurveTo(x + 46 * s, y + (dy + 4) * s, x + (58 + dy * .1) * s, y + (dy + 8) * s); c.stroke(); });
    c.strokeStyle = "rgba(60,44,28,.7)"; c.lineWidth = 1.3 * s; // 索具
    c.beginPath(); c.moveTo(x + 24 * s, y - 96 * s); c.lineTo(x - 54 * s, y - 20 * s);
    c.moveTo(x + 24 * s, y - 96 * s); c.lineTo(x + 58 * s, y - 22 * s); c.stroke();
    person(c, x + 40 * s, y - 20 * s, .52 * s, "#3d5a6b", "#c9a24a", "#c9a86a");
    line(c, x + 46 * s, y - 44 * s, x + 62 * s, y + 4 * s, "#6a4a2a", 3 * s); // 篙
    lantern(c, x - 48 * s, y - 34 * s, .55 * s); }
  function shop(c, x, y, s, sign, awn) { // 夜市商铺: 牌匾/棚布/柜台/货坛/灯笼, 基底=y
    gshadow(c, x, y + 3 * s, 52 * s, .3);
    c.fillStyle = "#4a3826"; c.fillRect(x - 46 * s, y - 86 * s, 92 * s, 86 * s);
    c.fillStyle = "rgba(255,205,120,.30)"; c.fillRect(x - 40 * s, y - 62 * s, 80 * s, 44 * s);
    roofTier(c, x, y - 84 * s, 112 * s, 22 * s, "#33302c");
    c.fillStyle = "#2b2118"; c.fillRect(x - 34 * s, y - 108 * s, 68 * s, 20 * s);
    c.strokeStyle = "#c9a24a"; c.lineWidth = 1.6 * s; c.strokeRect(x - 34 * s, y - 108 * s, 68 * s, 20 * s);
    c.fillStyle = "#f0c060"; c.font = "bold " + Math.round(15 * s) + "px serif";
    c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(sign, x, y - 97 * s);
    for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? awn : "#e6ddc8"; // 棚布条纹+波浪边
      c.beginPath(); c.moveTo(x + (-46 + i * 11.5) * s, y - 64 * s); c.lineTo(x + (-34.5 + i * 11.5) * s, y - 64 * s);
      c.lineTo(x + (-32 + i * 11.5) * s, y - 48 * s);
      c.quadraticCurveTo(x + (-40 + i * 11.5) * s, y - 42 * s, x + (-48 + i * 11.5) * s, y - 48 * s);
      c.closePath(); c.fill(); }
    c.fillStyle = "#6a4a2a"; c.fillRect(x - 44 * s, y - 26 * s, 88 * s, 8 * s); // 柜台
    c.fillStyle = "#54381e"; c.fillRect(x - 40 * s, y - 18 * s, 80 * s, 18 * s);
    [-30, -14, 4, 22].forEach((dx, i) => { // 货坛货包
      ellipse(c, x + dx * s, y - 34 * s, 8 * s, 9 * s, ["#8a5a3a", "#a33b2e", "#2e6f73", "#c9a24a"][i]);
      ellipse(c, x + dx * s, y - 43 * s, 4.6 * s, 2.6 * s, "#3a2c1e");
      c.strokeStyle = "rgba(255,240,210,.5)"; c.lineWidth = 1.2 * s;
      c.beginPath(); c.arc(x + dx * s, y - 34 * s, 5.6 * s, .4, 2.6); c.stroke(); });
    lantern(c, x - 50 * s, y - 58 * s, .72 * s); lantern(c, x + 50 * s, y - 58 * s, .72 * s); }
  function dragon(c, x, y, s) { // 东海青龙: 盘身鳞纹/角须/爪/戏珠
    c.strokeStyle = "#2e7a72"; c.lineCap = "round"; c.lineWidth = 17 * s;
    c.beginPath(); c.moveTo(x - 62 * s, y + 26 * s);
    c.bezierCurveTo(x - 30 * s, y - 26 * s, x + 34 * s, y + 30 * s, x + 58 * s, y - 18 * s); c.stroke();
    c.strokeStyle = "rgba(240,220,170,.85)"; c.lineWidth = 6 * s;
    c.beginPath(); c.moveTo(x - 58 * s, y + 31 * s);
    c.bezierCurveTo(x - 28 * s, y - 18 * s, x + 32 * s, y + 36 * s, x + 54 * s, y - 12 * s); c.stroke();
    c.strokeStyle = "rgba(16,70,66,.55)"; c.lineWidth = 1.6 * s; // 鳞纹
    for (let i = 0; i < 16; i++) { const t = i / 15, px = x + (-58 + t * 112) * s,
        py = y + (26 - Math.sin(t * 6.4) * 30 - t * 40) * s;
      c.beginPath(); c.arc(px, py, 6 * s, .3, Math.PI - .3); c.stroke(); }
    c.fillStyle = "#c73e2e"; // 背鳍
    for (let i = 0; i < 9; i++) { const t = i / 8, px = x + (-52 + t * 100) * s,
        py = y + (14 - Math.sin(t * 6.4) * 30 - t * 38) * s;
      c.beginPath(); c.moveTo(px - 6 * s, py); c.lineTo(px, py - 13 * s); c.lineTo(px + 7 * s, py); c.closePath(); c.fill(); }
    ellipse(c, x + 66 * s, y - 26 * s, 17 * s, 13 * s, "#35907f"); // 头
    ellipse(c, x + 80 * s, y - 20 * s, 10 * s, 7 * s, "#43a58f");
    ellipse(c, x + 62 * s, y - 31 * s, 4.4 * s, 5 * s, "#fff"); ellipse(c, x + 63 * s, y - 31 * s, 2.2 * s, 2.8 * s, "#16262a");
    c.strokeStyle = "#e8c476"; c.lineWidth = 3.4 * s; // 鹿角
    [[56, -38, 44, -56], [70, -39, 66, -58]].forEach(([x1, y1, x2, y2]) => {
      c.beginPath(); c.moveTo(x + x1 * s, y + y1 * s); c.quadraticCurveTo(x + (x1 - 4) * s, y + (y1 - 10) * s, x + x2 * s, y + y2 * s); c.stroke();
      c.beginPath(); c.moveTo(x + (x1 - 3) * s, y + (y1 - 9) * s); c.lineTo(x + (x1 - 13) * s, y + (y1 - 15) * s); c.stroke(); });
    c.strokeStyle = "rgba(246,239,221,.9)"; c.lineWidth = 2 * s; // 龙须
    c.beginPath(); c.moveTo(x + 86 * s, y - 22 * s); c.bezierCurveTo(x + 104 * s, y - 30 * s, x + 108 * s, y - 12 * s, x + 100 * s, y - 2 * s); c.stroke();
    c.beginPath(); c.moveTo(x + 84 * s, y - 15 * s); c.bezierCurveTo(x + 100 * s, y - 10 * s, x + 102 * s, y + 2 * s, x + 94 * s, y + 8 * s); c.stroke();
    c.fillStyle = "#fff"; [-4, 3].forEach(dx => { c.beginPath();
      c.moveTo(x + (76 + dx) * s, y - 13 * s); c.lineTo(x + (79 + dx) * s, y - 6 * s); c.lineTo(x + (82 + dx) * s, y - 13 * s); c.fill(); });
    [[-34, 22], [30, 26]].forEach(([dx, dy]) => { // 爪
      c.strokeStyle = "#2e7a72"; c.lineWidth = 7 * s;
      c.beginPath(); c.moveTo(x + dx * s, y + dy * s); c.quadraticCurveTo(x + (dx + 4) * s, y + (dy + 18) * s, x + (dx + 12) * s, y + (dy + 24) * s); c.stroke();
      c.strokeStyle = "#e8c476"; c.lineWidth = 2.2 * s;
      [-4, 2, 8].forEach(o => { c.beginPath(); c.moveTo(x + (dx + 12) * s, y + (dy + 24) * s);
        c.lineTo(x + (dx + 18 + o) * s, y + (dy + 30) * s); c.stroke(); }); });
    const g = c.createRadialGradient(x + 96 * s, y - 34 * s, 2, x + 96 * s, y - 34 * s, 30 * s); // 龙珠
    g.addColorStop(0, "rgba(255,240,190,.95)"); g.addColorStop(1, "rgba(255,240,190,0)");
    c.fillStyle = g; c.beginPath(); c.arc(x + 96 * s, y - 34 * s, 30 * s, 0, 7); c.fill();
    ellipse(c, x + 96 * s, y - 34 * s, 8 * s, 8 * s, "#f6d98a");
    c.strokeStyle = "rgba(199,62,46,.8)"; c.lineWidth = 2 * s;
    c.beginPath(); c.arc(x + 96 * s, y - 34 * s, 5 * s, .5, 4.4); c.stroke(); }
  function buddha(c, x, y, s) { // 敦煌坐佛: 背光/螺髻/袈裟褶/定印/莲座, 莲座底=y
    for (let i = 0; i < 24; i++) { const a = i / 24 * 6.283; // 火焰背光
      line(c, x + Math.cos(a) * 44 * s, y - 74 * s + Math.sin(a) * 52 * s,
        x + Math.cos(a) * 56 * s, y - 74 * s + Math.sin(a) * 64 * s, "rgba(217,164,65,.5)", 2.6 * s); }
    ellipse(c, x, y - 74 * s, 46 * s, 56 * s, "rgba(240,192,96,.34)");
    ellipse(c, x, y - 74 * s, 38 * s, 48 * s, "rgba(46,111,115,.30)");
    c.strokeStyle = "rgba(255,226,160,.8)"; c.lineWidth = 2 * s;
    c.beginPath(); c.ellipse(x, y - 74 * s, 42 * s, 52 * s, 0, 0, 7); c.stroke();
    c.fillStyle = "#a33b2e"; c.beginPath(); // 袈裟身
    c.moveTo(x - 17 * s, y - 96 * s); c.quadraticCurveTo(x, y - 104 * s, x + 17 * s, y - 96 * s);
    c.lineTo(x + 34 * s, y - 22 * s); c.quadraticCurveTo(x, y - 12 * s, x - 34 * s, y - 22 * s); c.closePath(); c.fill();
    c.fillStyle = "#2e6f73"; c.beginPath(); // 偏袒右肩内衬
    c.moveTo(x + 2 * s, y - 100 * s); c.lineTo(x + 17 * s, y - 96 * s); c.lineTo(x + 26 * s, y - 40 * s);
    c.lineTo(x + 6 * s, y - 58 * s); c.closePath(); c.fill();
    c.strokeStyle = "rgba(90,30,20,.55)"; c.lineWidth = 1.7 * s; // 衣褶
    [-20, -10, 0, 12, 22].forEach(dx => { c.beginPath(); c.moveTo(x + dx * .55 * s, y - 92 * s);
      c.quadraticCurveTo(x + dx * s, y - 56 * s, x + dx * 1.3 * s, y - 24 * s); c.stroke(); });
    c.strokeStyle = "#e8c476"; c.lineWidth = 2.6 * s;
    c.beginPath(); c.moveTo(x - 15 * s, y - 97 * s); c.quadraticCurveTo(x, y - 78 * s, x + 16 * s, y - 94 * s); c.stroke();
    ellipse(c, x, y - 34 * s, 13 * s, 6 * s, "#e8b98a"); // 定印双手
    ellipse(c, x, y - 37 * s, 8 * s, 4.6 * s, "#eec39a");
    ellipse(c, x, y - 112 * s, 14 * s, 16 * s, "#e8b98a"); // 头
    ellipse(c, x - 15 * s, y - 106 * s, 3.6 * s, 8 * s, "#e8b98a"); ellipse(c, x + 15 * s, y - 106 * s, 3.6 * s, 8 * s, "#e8b98a"); // 长耳
    for (let r = 0; r < 4; r++) for (let i = -3; i < 4; i++) // 螺髻
      ellipse(c, x + i * 4 * s, y - (122 + r * 3.4 - Math.abs(i)) * s, 2.2 * s, 2.2 * s, "#3a4a5a");
    ellipse(c, x, y - 132 * s, 5 * s, 5.6 * s, "#3a4a5a"); // 肉髻
    c.strokeStyle = "rgba(90,52,32,.85)"; c.lineWidth = 1.6 * s;
    [-6, 6].forEach(dx => { c.beginPath(); c.arc(x + dx * s, y - 113 * s, 3 * s, .25, Math.PI - .25); c.stroke(); });
    ellipse(c, x, y - 118 * s, 1.8 * s, 1.8 * s, "#f6d98a"); // 白毫
    c.beginPath(); c.arc(x, y - 104 * s, 4 * s, .35, Math.PI - .35); c.stroke();
    for (let i = -4; i < 5; i++) { // 莲座瓣
      c.fillStyle = i % 2 ? "#2e6f73" : "#b03a2e"; c.beginPath();
      c.ellipse(x + i * 9 * s, y - 12 * s, 7 * s, 11 * s, i * .16, 0, 7); c.fill();
      c.strokeStyle = "rgba(255,236,190,.6)"; c.lineWidth = 1.2 * s;
      c.beginPath(); c.moveTo(x + i * 9 * s, y - 21 * s); c.lineTo(x + i * 9 * s, y - 4 * s); c.stroke(); }
    c.fillStyle = "#6a4a2a"; c.fillRect(x - 42 * s, y - 4 * s, 84 * s, 6 * s); }
  function deer(c, x, y, s, col, flip) { const f = flip ? -1 : 1; // 鹿: 枝角/斑点
    gshadow(c, x, y + 2 * s, 30 * s, .2);
    c.fillStyle = col; c.beginPath(); c.ellipse(x, y - 34 * s, 30 * s, 15 * s, 0, 0, 7); c.fill();
    c.strokeStyle = col; c.lineCap = "round"; c.lineWidth = 10 * s;
    c.beginPath(); c.moveTo(x + 24 * f * s, y - 42 * s); c.quadraticCurveTo(x + 36 * f * s, y - 58 * s, x + 40 * f * s, y - 68 * s); c.stroke();
    ellipse(c, x + 44 * f * s, y - 70 * s, 10 * s, 7 * s, col);
    ellipse(c, x + 52 * f * s, y - 67 * s, 3 * s, 2.6 * s, "#3a2c1e");
    ellipse(c, x + 42 * f * s, y - 72 * s, 2 * s, 2.4 * s, "#222");
    ellipse(c, x + 36 * f * s, y - 78 * s, 6 * s, 3 * s, col);
    c.strokeStyle = "#8a6a4a"; c.lineWidth = 2.6 * s; // 枝角
    [0, 7].forEach(o => { c.beginPath(); c.moveTo(x + (40 - o) * f * s, y - 76 * s);
      c.quadraticCurveTo(x + (36 - o) * f * s, y - 94 * s, x + (28 - o) * f * s, y - 102 * s); c.stroke();
      [[38, -88, 28, -92], [34, -96, 26, -104]].forEach(([x1, y1, x2, y2]) => {
        c.beginPath(); c.moveTo(x + (x1 - o) * f * s, y + y1 * s); c.lineTo(x + (x2 - o) * f * s, y + y2 * s); c.stroke(); }); });
    c.lineWidth = 5 * s; c.strokeStyle = col;
    [-20, -12, 16, 24].forEach(dx => { c.beginPath(); c.moveTo(x + dx * s, y - 24 * s);
      c.lineTo(x + (dx + (dx > 0 ? 2 : -2)) * s, y); c.stroke(); });
    ellipse(c, x - 30 * f * s, y - 40 * s, 6 * s, 9 * s, "#f3ead8"); // 尾
    for (let i = 0; i < 12; i++) ellipse(c, x + (rnd(i * 3 + x) - .5) * 44 * s,
      y - (28 + rnd(i * 7) * 14) * s, 2.6 * s, 2 * s, "rgba(253,246,227,.85)"); }
  function turtle(c, x, y, s) { // 海龟: 甲纹/鳍
    ellipse(c, x, y + 14 * s, 44 * s, 8 * s, "rgba(16,52,66,.35)");
    [[-34, 8, -.7], [34, 8, .7], [-28, -16, -.9], [28, -16, .9]].forEach(([dx, dy, r]) => {
      c.fillStyle = "#3d7a6b"; c.beginPath(); c.ellipse(x + dx * s, y + dy * s, 17 * s, 7 * s, r, 0, 7); c.fill(); });
    ellipse(c, x, y, 40 * s, 27 * s, "#4a8a72");
    ellipse(c, x - 8 * s, y - 8 * s, 26 * s, 16 * s, "rgba(180,230,200,.35)");
    c.strokeStyle = "rgba(20,60,50,.6)"; c.lineWidth = 1.8 * s;
    for (let i = -2; i < 3; i++) { c.beginPath(); c.ellipse(x + i * 14 * s, y, 8 * s, 24 * s, 0, 0, 7); c.stroke(); }
    [-12, 2, 15].forEach(dy => { c.beginPath(); c.moveTo(x - 38 * s, y + dy * s);
      c.quadraticCurveTo(x, y + (dy + 6) * s, x + 38 * s, y + dy * s); c.stroke(); });
    ellipse(c, x + 48 * s, y - 6 * s, 11 * s, 9 * s, "#5a9a80");
    ellipse(c, x + 52 * s, y - 9 * s, 2.2 * s, 2.6 * s, "#16262a");
    c.strokeStyle = "rgba(22,38,42,.7)"; c.lineWidth = 1.5 * s;
    c.beginPath(); c.arc(x + 52 * s, y - 2 * s, 4 * s, .4, 2.2); c.stroke(); }
  function crates(c, x, y, s) { // 货箱木桶渔网
    gshadow(c, x, y + 3 * s, 44 * s, .25);
    [[-30, -34, 34, "#a9744f"], [8, -30, 30, "#96653f"], [-12, -62, 30, "#b07d52"]].forEach(([dx, dy, w, col]) => {
      c.fillStyle = col; c.fillRect(x + dx * s, y + dy * s, w * s, w * .82 * s);
      c.strokeStyle = "rgba(80,52,28,.7)"; c.lineWidth = 2 * s;
      c.strokeRect(x + dx * s, y + dy * s, w * s, w * .82 * s);
      c.beginPath(); c.moveTo(x + dx * s, y + dy * s); c.lineTo(x + (dx + w) * s, y + (dy + w * .82) * s);
      c.moveTo(x + (dx + w) * s, y + dy * s); c.lineTo(x + dx * s, y + (dy + w * .82) * s); c.stroke(); });
    ellipse(c, x + 34 * s, y - 26 * s, 15 * s, 17 * s, "#8a5a34"); // 木桶
    c.strokeStyle = "rgba(60,40,22,.75)"; c.lineWidth = 2.4 * s;
    [-38, -26, -14].forEach(dy => { c.beginPath(); c.ellipse(x + 34 * s, y + dy * s, 15 * s, 4 * s, 0, 0, Math.PI); c.stroke(); });
    c.strokeStyle = "rgba(90,70,44,.8)"; c.lineWidth = 1.3 * s; // 渔网
    for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(x + (-44 + i * 7) * s, y - 4 * s);
      c.quadraticCurveTo(x + (-40 + i * 7) * s, y - 20 * s, x + (-34 + i * 6) * s, y - 30 * s); c.stroke(); } }
  function plumBranch(c, x, y, s, dir) { // 梅枝前景框景
    c.strokeStyle = "#4a3628"; c.lineCap = "round"; c.lineWidth = 7 * s;
    c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + dir * 60 * s, y + 22 * s, x + dir * 118 * s, y + 6 * s); c.stroke();
    c.lineWidth = 3.6 * s;
    [[38, 14, 66, -16], [76, 12, 104, 34], [58, 18, 84, 44]].forEach(([x1, y1, x2, y2]) => {
      c.beginPath(); c.moveTo(x + dir * x1 * s, y + y1 * s);
      c.quadraticCurveTo(x + dir * (x1 + x2) / 2 * s, y + (y1 + y2) / 2 * s - 8 * s, x + dir * x2 * s, y + y2 * s); c.stroke(); });
    for (let i = 0; i < 26; i++) { const t = rnd(i * 3 + x), px = x + dir * (14 + t * 108) * s,
        py = y + (6 + Math.sin(t * 5) * 18 + rnd(i * 7) * 26) * s;
      for (let p = 0; p < 5; p++) { const a = p / 5 * 6.28;
        ellipse(c, px + Math.cos(a) * 4.4 * s, py + Math.sin(a) * 4.4 * s, 3.8 * s, 3 * s,
          i % 3 ? "rgba(232,168,192,.95)" : "rgba(253,240,244,.95)"); }
      ellipse(c, px, py, 2 * s, 2 * s, "#d9a441"); } }
  function subjectRepaint(c, li, W, H) {
    if (li === 0) { // 江南园林: 远塔/亭台/士女/池塘锦鲤/梅枝前景
      pavilion(c, 382, 238, .52, "#33555a", "#e9e0c8"); // 远景小亭(避烟囱306,199/太阳452,66)
      pavilion(c, 96, 296, .92, "#33383a", "#f6efdd"); // 中景主亭
      person(c, 196, 344, .82, "#7a9e8a", "#b03a2e"); // 园中仕女
      person(c, 428, 350, .86, "#4a6b7a", "#c9a24a", "#c9a86a"); // 士人
      ellipse(c, 292, 362, 86, 17, "rgba(63,122,110,.55)"); // 池塘
      ellipse(c, 292, 358, 72, 12, "rgba(150,200,185,.45)");
      [[252, 360, "#e4572e"], [318, 366, "#f3ead8"], [288, 354, "#d98a4e"]].forEach(([x, y, col]) => {
        ellipse(c, x, y, 13, 5, col); c.fillStyle = col; c.beginPath();
        c.moveTo(x - 12, y); c.lineTo(x - 21, y - 6); c.lineTo(x - 21, y + 6); c.closePath(); c.fill();
        ellipse(c, x + 8, y - 1, 1.8, 1.8, "#222"); });
      [[226, 356], [356, 358], [300, 370]].forEach(([x, y]) => {
        ellipse(c, x, y, 17, 7, "rgba(61,122,95,.9)");
        c.strokeStyle = "rgba(246,239,221,.5)"; c.lineWidth = 1.3;
        c.beginPath(); c.moveTo(x - 14, y); c.lineTo(x + 14, y); c.stroke(); });
      rock(c, 44, 378, .8, "#8a948c"); rock(c, 486, 380, .7, "#7d8a84");
      plumBranch(c, -6, 26, .9, 1); }
    else if (li === 1) { // 南海渔港: 灯塔/港边商铺/渔夫/货箱/帆船远景
      c.fillStyle = "rgba(70,100,100,.5)"; c.beginPath(); // 远山
      c.moveTo(300, 176); c.quadraticCurveTo(390, 108, 470, 168); c.quadraticCurveTo(505, 150, 520, 176); c.closePath(); c.fill();
      c.fillStyle = "#e6ddc8"; c.beginPath(); // 灯塔
      c.moveTo(478, 252); c.lineTo(486, 150); c.lineTo(500, 150); c.lineTo(508, 252); c.closePath(); c.fill();
      c.fillStyle = "#b03a2e"; c.fillRect(483, 196, 20, 18); c.fillRect(486, 162, 15, 14);
      rect2(c, 482, 134, 22, 18, "#33383a"); ellipse(c, 493, 143, 6, 6, "#ffe9a3");
      tri2(c, 493, 134, 34, 14, "#b03a2e");
      const lg = c.createRadialGradient(493, 143, 3, 493, 143, 66);
      lg.addColorStop(0, "rgba(255,233,163,.55)"); lg.addColorStop(1, "rgba(255,233,163,0)");
      c.fillStyle = lg; c.beginPath(); c.arc(493, 143, 66, 0, 7); c.fill();
      boat(c, 96, 238, .62, "#5a4030", "#e6ddc8"); // 中景渔船(避伞150,268上方水面)
      shop(c, 420, 306, .62, "海味", "#2e6f73"); // 港边铺面(避球430,330在其下)
      person(c, 332, 356, .9, "#8a6a44", "#b03a2e", "#c9a86a"); // 渔夫
      line(c, 344, 316, 386, 356, "#6a4a2a", 3);
      crates(c, 66, 378, .9); crates(c, 196, 380, .66);
      for (let i = 0; i < 5; i++) { const x = 250 + i * 34, y = 66 + (i % 2) * 16; // 海鸥
        c.strokeStyle = "rgba(60,80,90,.85)"; c.lineWidth = 2.6; c.lineCap = "round";
        c.beginPath(); c.arc(x - 9, y, 9, Math.PI * 1.15, Math.PI * 1.9); c.stroke();
        c.beginPath(); c.arc(x + 9, y, 9, Math.PI * 1.1, Math.PI * 1.85); c.stroke();
        ellipse(c, x, y + 3, 7, 3.4, "rgba(253,250,240,.95)"); } }
    else if (li === 2) { // 长安夜市: 商铺前景/行人/灯笼串/酒旗
      c.strokeStyle = "rgba(20,16,12,.9)"; c.lineWidth = 2; // 灯笼串(避月448,62/流星160,89)
      c.beginPath(); c.moveTo(96, 108); c.quadraticCurveTo(262, 142, 420, 104); c.stroke();
      [140, 205, 262, 320, 380].forEach((x, i) => {
        const y = 122 + Math.sin((x - 96) / 324 * Math.PI) * 14;
        lantern(c, x, y + 16, .66); });
      shop(c, 74, 380, .94, "胡饼", "#b03a2e"); // 左前景铺(避窗70,263在其上)
      shop(c, 452, 380, .9, "酒肆", "#2e6f73"); // 右前景铺(避灯468,326在其内侧)
      person(c, 196, 362, .92, "#7a4a5a", "#e8c476"); // 行人
      person(c, 238, 372, 1.02, "#3d5a6b", "#c9a24a", "#4a3626");
      person(c, 330, 366, .95, "#8a5a3a", "#f3ead8");
      person(c, 366, 352, .78, "#5a6b4a", "#e8c476");
      c.fillStyle = "#b03a2e"; c.beginPath(); // 酒旗
      c.moveTo(150, 196); c.lineTo(150, 252); c.lineTo(178, 240); c.lineTo(178, 208); c.closePath(); c.fill();
      c.fillStyle = "#f3ead8"; c.font = "bold 17px serif"; c.textAlign = "center";
      c.fillText("酒", 164, 232); line(c, 150, 188, 150, 300, "#4a3626", 4); }
    else if (li === 3) { // 东海龙宫: 宫门/青龙/龟丞相/蟹将/珊瑚树
      [-1, 1].forEach(sd => { const x = 262 + sd * 108; // 宫门柱
        c.fillStyle = "#8a3b2e"; c.fillRect(x - 11, 128, 22, 176);
        c.fillStyle = "rgba(255,255,255,.16)"; c.fillRect(x - 11, 128, 6, 176);
        c.fillStyle = "#c9a24a"; c.fillRect(x - 15, 120, 30, 12); c.fillRect(x - 15, 296, 30, 12);
        c.strokeStyle = "rgba(232,196,118,.8)"; c.lineWidth = 2;
        for (let i = 0; i < 6; i++) { c.beginPath(); c.arc(x, 152 + i * 26, 8, .4, 5.6); c.stroke(); } });
      roofTier(c, 262, 124, 300, 40, "#2e5f5a"); // 宫门重檐
      roofTier(c, 262, 92, 196, 32, "#357468");
      c.fillStyle = "#173f42"; c.fillRect(212, 96, 100, 24);
      c.strokeStyle = "#c9a24a"; c.lineWidth = 1.8; c.strokeRect(212, 96, 100, 24);
      c.fillStyle = "#f0c060"; c.font = "bold 16px serif"; c.textAlign = "center";
      c.fillText("龙 宫", 262, 113);
      dragon(c, 262, 52, .78); // 门上青龙(避鱼130,130/380,100)
      turtle(c, 112, 238, .82); // 龟丞相(避星86,302/鱼180,262)
      person(c, 448, 252, .8, "#a33b2e", "#e8c476"); // 蟹将(避水母262,242/贝452,294)
      [[424, 196], [474, 196]].forEach(([x, y]) => { // 蟹钳
        ellipse(c, x, y, 13, 10, "#c73e2e"); ellipse(c, x + (x < 448 ? -8 : 8), y - 8, 8, 6, "#e4572e"); });
      line(c, 486, 262, 486, 168, "#8a6a4a", 4); tri2(c, 486, 168, 26, 30, "#c9a24a"); // 三叉戟
      [[52, 378, 1], [470, 380, .85], [196, 382, .6]].forEach(([x, y, s]) => { // 珊瑚树
        c.strokeStyle = "#d96a7a"; c.lineCap = "round";
        const branch = (bx, by, ang, len, w, d) => { if (!d) { ellipse(c, bx, by, 4 * s, 4 * s, "#f2a0ae"); return; }
          const ex = bx + Math.cos(ang) * len, ey = by + Math.sin(ang) * len;
          c.lineWidth = w; c.beginPath(); c.moveTo(bx, by); c.lineTo(ex, ey); c.stroke();
          branch(ex, ey, ang - .55, len * .72, w * .72, d - 1);
          branch(ex, ey, ang + .5, len * .72, w * .72, d - 1); };
        branch(x, y, -Math.PI / 2, 30 * s, 7 * s, 4); });
      rock(c, 330, 382, .62, "#5a7a7d"); }
    else if (li === 4) { // 雪山小筑: 远村/柴堆栅栏/鹿/雪松前景/冰凌
      [[150, 268, .5], [196, 278, .42]].forEach(([x, y, s]) => pavilion(c, x, y, s, "#4a3a2a", "#d8c8a8"));
      pine(c, 52, 372, 1.05, "#2f5f4a", true); pine(c, 478, 376, .95, "#33555a", true);
      deer(c, 452, 356, .72, "#a9744f", true); // 雪地鹿(避雪橇372,341)
      for (let r = 0; r < 3; r++) for (let i = 0; i < 5 - r; i++) { // 柴堆
        const x = 168 + i * 17 + r * 8, y = 366 - r * 15;
        ellipse(c, x, y, 9, 8, "#8a5a34"); ellipse(c, x, y, 5.4, 4.8, "#d9ba7d");
        c.strokeStyle = "rgba(120,84,44,.7)"; c.lineWidth = 1.2;
        c.beginPath(); c.arc(x, y, 3, 0, 7); c.stroke(); }
      c.fillStyle = "#7a5a3a"; // 栅栏
      for (let x = 330; x < 430; x += 22) { c.beginPath(); c.roundRect(x, 300, 8, 40, 3); c.fill();
        ellipse(c, x + 4, 298, 7, 4, "rgba(253,250,240,.95)"); }
      c.fillRect(326, 312, 108, 6); c.fillRect(326, 328, 108, 6);
      person(c, 232, 368, .88, "#a33b2e", "#f3ead8", "#8a5a3a"); // 樵夫
      line(c, 246, 330, 272, 356, "#6a4a2a", 4);
      c.fillStyle = "rgba(190,225,245,.85)"; // 屋檐冰凌
      for (let i = 0; i < 12; i++) { const x = 196 + i * 12;
        c.beginPath(); c.moveTo(x, 262); c.lineTo(x + 5, 262); c.lineTo(x + 2.5, 262 + 12 + (i % 3) * 7); c.closePath(); c.fill(); } }
    else if (li === 5) { // 敦煌: 中央大佛/胁侍菩萨/供桌/壁画人物带
      buddha(c, 262, 268, 1.02); // 中央坐佛(避像202,140/圆光346,92/藻井428,208)
      person(c, 128, 268, .94, "#2e6f73", "#e8c476"); // 胁侍菩萨(避飘带84,172在其上)
      person(c, 392, 270, .94, "#a33b2e", "#e8c476"); // 右胁侍(避藻井428,208)
      [128, 392].forEach(x => { c.strokeStyle = "rgba(255,226,160,.75)"; c.lineWidth = 2;
        c.beginPath(); c.arc(x, 214, 17, 0, 7); c.stroke();
        ellipse(c, x, 214, 21, 21, "rgba(240,192,96,.20)"); });
      c.fillStyle = "#6a4a2a"; c.fillRect(206, 292, 112, 10); // 供桌(避鹿250,338)
      c.fillStyle = "#54381e"; c.fillRect(214, 302, 10, 20); c.fillRect(300, 302, 10, 20);
      [-38, 0, 38].forEach(dx => { ellipse(c, 262 + dx, 288, 13, 6, "#c9a24a");
        ellipse(c, 262 + dx, 284, 8, 6, dx ? "#e88ca8" : "#f0a03c"); });
      for (let i = 0; i < 9; i++) { const x = 62 + i * 50; // 壁画供养人带(崖脚)
        if (x > 190 && x < 340) continue;
        person(c, x, 300, .42, i % 2 ? "#2e6f73" : "#a33b2e", "#e8c476"); } }
    else if (li === 6) { // 苏州园林夜: 水榭/桥上人物/远塔/荷塘前景
      pavilion(c, 66, 138, .46, "#232b33", "#3d4a52"); // 远塔影(避漏窗84,178)
      pavilion(c, 344, 262, .72, "#2b2f31", "#e6ddc8"); // 水榭(避石灯392,182在其上)
      [[312, 262], [344, 262], [376, 262]].forEach(([x, y]) => line(c, x, y, x, y + 26, "#6a5a42", 5));
      ellipse(c, 344, 292, 52, 8, "rgba(240,192,96,.22)"); // 水榭倒影光
      person(c, 228, 240, .8, "#d8cfb8", "#a33b2e"); // 桥上仕女
      person(c, 292, 242, .84, "#3d4a5a", "#c9a24a"); // 桥上士人(避茶壶262,140)
      lantern(c, 216, 206, .62);
      willow(c, 478, 352, .8); // 右前景柳(避柳枝差452,300在其内)
      bamboo(c, 16, 380, 1.15);
      [[70, 356], [150, 368], [430, 366], [360, 352]].forEach(([x, y], i) => { // 荷塘
        ellipse(c, x, y, 24, 10, "rgba(61,122,95,.9)");
        c.strokeStyle = "rgba(246,239,221,.45)"; c.lineWidth = 1.4;
        for (let k = -2; k < 3; k++) { c.beginPath(); c.moveTo(x, y); c.lineTo(x + k * 10, y - 8 + Math.abs(k) * 2); c.stroke(); }
        if (i % 2) { for (let p = -2; p < 3; p++) { c.fillStyle = "#e8a8c0"; c.beginPath();
          c.ellipse(x + 12 + p * 6, y - 14, 5, 10, p * .35, 0, 7); c.fill(); }
          ellipse(c, x + 12, y - 10, 4, 4, "#d9a441"); } });
      rock(c, 36, 380, .72, "#6d7a72"); }
    else { // 西湖断桥: 远亭/桥上行人/垂柳/小船/石灯
      pavilion(c, 202, 212, .58, "#5a4630", "#e9e0c8"); // 湖畔远亭(避伞262,238/鹤104,168)
      willow(c, 44, 330, .92); willow(c, 486, 336, .84);
      person(c, 206, 262, .8, "#a33b2e", "#f3ead8"); // 桥上行人
      person(c, 322, 264, .84, "#3d5a6b", "#c9a24a", "#c9a86a");
      boat(c, 452, 362, .58, "#5a4630", "#e6ddc8"); // 右小船(避荷叶366,330)
      c.fillStyle = "#9a958a"; c.fillRect(352, 252, 10, 30); // 桥头石灯
      rect2(c, 342, 232, 30, 22, "#b5b0a4"); ellipse(c, 357, 243, 7, 7, "#f0c060");
      tri2(c, 357, 232, 42, 14, "#8a8578");
      rock(c, 30, 382, .66, "#7d8a84"); rock(c, 500, 384, .6, "#8a948c");
      plumBranch(c, 526, 20, .85, -1); }
  }
  function rect2(c, x, y, w, h, col) { c.fillStyle = col; c.beginPath(); c.roundRect(x, y, w, h, 3); c.fill(); }
  function tri2(c, x, y, w, h, col) { c.fillStyle = col; c.beginPath();
    c.moveTo(x, y - h); c.lineTo(x - w / 2, y); c.lineTo(x + w / 2, y); c.closePath(); c.fill(); }
  const painters = [garden, beach, city, undersea, snow, dunhuang, suzhouNight, westLake];
  return { draw(c, levelIndex, W, H) {
    atmoBack(c, levelIndex, W, H);
    if (painters[levelIndex]) painters[levelIndex](c, W, H);
    if (levelIndex === 5) { dunhuangExtra(c, W, H); dunhuangMaster(c, W, H); }
    subjectRepaint(c, levelIndex, W, H); // 真重画主体层
    extraDensity(c, levelIndex, W, H);
    atmoFront(c, levelIndex, W, H);
    masterGrade(c, levelIndex, W, H); cinematicArt(c, levelIndex, W, H);
    densePattern(c, W, H);
    top50Polish(c, levelIndex, W, H); coverFinale(c, levelIndex, W, H); sprintFinale(c, levelIndex, W, H); clarityFinale(c, levelIndex, W, H); } };
})();
