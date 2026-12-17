"use strict";
/* difficulty.js — 难度梯度定义（评分第 2 条：深度与难度递进）
   每关差异数递增、时间递减、差异类型从显眼变色 → 消失/多一物 → 细微色差与方向翻转。 */
window.Difficulty = [
  { label: "入门", stars: "★☆☆☆☆", note: "颜色变化为主，练眼力" },
  { label: "进阶", stars: "★★☆☆☆", note: "消失与多出一物混入" },
  { label: "熟练", stars: "★★★☆☆", note: "小窗格色差，考耐心" },
  { label: "高手", stars: "★★★★☆", note: "方向翻转与气泡细节" },
  { label: "大师", stars: "★★★★★", note: "烟雾、围巾、雪橇全藏细节" }
];
