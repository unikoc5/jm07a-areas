/**
 * Interactive graphics for JM07 (A) Areas and Volumes I: the diamond questions
 * Q2 (splitting), Q4 (filling) and Q6 (base and height). Each picture is drawn
 * to the printed lengths; the slider changes one length and the readout keeps
 * the answer's method.
 */

import { C, S, T, scene, clear, slider, readout, question, buttonRow, fmt } from "../../engine/widgets/kit.js";

const pts = (list) => list.map((p) => p.join(",")).join(" ");

function poly(svg, list, attrs) {
  return S("polygon", { points: pts(list), "stroke-linejoin": "round", ...attrs }, svg);
}

function line(svg, p, q, attrs = {}) {
  return S("line", { x1: p[0], y1: p[1], x2: q[0], y2: q[1], stroke: C.line, "stroke-width": 2, ...attrs }, svg);
}

function letter(svg, x, y, s, anchor = "middle") {
  T(svg, x, y, s, { "text-anchor": anchor, "font-size": 17, "font-style": "italic", "font-family": "serif", fill: C.ink });
}

function len(svg, x, y, s, anchor = "middle", color = C.line) {
  T(svg, x, y, s, { "text-anchor": anchor, "font-size": 14, "font-weight": 600, fill: color });
}

/** Right-angle mark at P between pixel unit directions a and b. */
function square(svg, P, a, b, s = 10) {
  const p1 = [P[0] + a[0] * s, P[1] + a[1] * s];
  const p2 = [p1[0] + b[0] * s, p1[1] + b[1] * s];
  const p3 = [P[0] + b[0] * s, P[1] + b[1] * s];
  S("polyline", { points: pts([p1, p2, p3]), fill: "none", stroke: C.line, "stroke-width": 1.4 }, svg);
}

function unit(p, q) {
  const dx = q[0] - p[0];
  const dy = q[1] - p[1];
  const n = Math.hypot(dx, dy) || 1;
  return [dx / n, dy / n];
}

/** Length label beside segment PQ, on the side away from point `away`. */
function sideLabel(svg, P, Q, away, text, color = C.line) {
  const m = [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2];
  const u = unit(P, Q);
  let n = [-u[1], u[0]];
  if ((away[0] - m[0]) * n[0] + (away[1] - m[1]) * n[1] > 0) n = [-n[0], -n[1]];
  const x = m[0] + n[0] * 12;
  const y = m[1] + n[1] * 12 + 5 + (Math.abs(n[0]) < 0.4 ? n[1] * 6 : 0);
  const anchor = n[0] > 0.4 ? "start" : n[0] < -0.4 ? "end" : "middle";
  len(svg, x, y, text, anchor, color);
}

/** Readout with room under the ½ fractions, so the maths box never shows a scrollbar. */
function roomyReadout() {
  const r = readout();
  r.el.querySelector(".g-expr").style.padding = "4px 0";
  return r;
}

/** Lines of panel text: [text, color, size?, bold?]. */
function panel(svg, x, y, rows) {
  let cy = y;
  for (const [text, color, size = 15, bold = false, gap = 22] of rows) {
    if (text) T(svg, x, cy, text, { "font-size": size, "font-weight": bold ? 700 : 500, fill: color });
    cy += gap;
  }
}

/* ---------------------------------------------------------------- Q2(a) splitting */

function q2(root) {
  const svg = scene(640, 320);
  const s = slider({ label: "Length ED (book: 11 cm)", min: 8, max: 14, step: 1, value: 11, fmt: (v) => `${v} cm` });
  const r = roomyReadout();
  root.append(
    question("Find the area of polygon $ABCDEF$ in (a) using the splitting method.", [
      "Cut along the dashed line $BE$: parallelogram $ABEF$ and trapezium $BCDE$.",
      "$AF = BE = 8$ cm, $CD = 12$ cm; $F$ to $E$ is 7 cm across, $E$ to $D$ is 11 cm across.",
    ]),
    svg, s.el, r.el,
    buttonRow([["Book value: 11 cm", () => s.set(11)]]),
  );
  const k = 16;
  const ox = 70;
  const oy = 262;
  const M = ([x, y]) => [ox + x * k, oy - y * k];

  const draw = (w) => {
    clear(svg);
    const F = M([0, 3.5]);
    const A = M([0, 11.5]);
    const B = M([7, 8]);
    const E = M([7, 0]);
    const D = M([7 + w, 2.5]);
    const Cc = M([7 + w, 14.5]);
    const F0 = M([0, 0]);
    const D0 = M([7 + w, 0]);
    const left = 8 * 7;
    const right = 0.5 * (8 + 12) * w;
    const total = left + right;

    poly(svg, [A, B, E, F], { fill: C.blueSoft, stroke: "none" });
    poly(svg, [B, Cc, D, E], { fill: C.amberSoft, stroke: "none" });
    poly(svg, [A, B, Cc, D, E, F], { fill: "none", stroke: C.line, "stroke-width": 2.2 });

    // Base line and the drops from F and D, as on the paper.
    line(svg, F0, D0, { stroke: C.grey, "stroke-width": 1.3, "stroke-dasharray": "5 4" });
    line(svg, F, F0, { stroke: C.grey, "stroke-width": 1.3, "stroke-dasharray": "5 4" });
    line(svg, D, D0, { stroke: C.grey, "stroke-width": 1.3, "stroke-dasharray": "5 4" });
    line(svg, B, E, { stroke: C.red, "stroke-width": 2.4, "stroke-dasharray": "7 5" });
    square(svg, F0, [1, 0], [0, -1]);
    square(svg, E, [1, 0], [0, -1]);
    square(svg, D0, [-1, 0], [0, -1]);

    letter(svg, A[0] - 10, A[1] + 6, "A", "end");
    letter(svg, F[0] - 10, F[1] + 6, "F", "end");
    letter(svg, B[0], B[1] - 12, "B");
    letter(svg, Cc[0] + 6, Cc[1] - 6, "C", "start");
    letter(svg, D[0] + 10, D[1] + 6, "D", "start");
    letter(svg, E[0], E[1] + 19, "E");

    len(svg, A[0] - 10, M([0, 7.5])[1] + 5, "8 cm", "end");
    len(svg, B[0] + 6, M([7, 3])[1] + 5, "8 cm", "start", C.red);
    len(svg, D[0] + 10, M([0, 8.5])[1] + 5, "12 cm", "start");

    // Widths under the base line.
    const dy = oy + 32;
    const dim = (x1, x2, text, color) => {
      line(svg, [x1, dy], [x2, dy], { stroke: color, "stroke-width": 1.4 });
      line(svg, [x1, dy - 5], [x1, dy + 5], { stroke: color, "stroke-width": 1.4 });
      line(svg, [x2, dy - 5], [x2, dy + 5], { stroke: color, "stroke-width": 1.4 });
      len(svg, (x1 + x2) / 2, dy + 18, text, "middle", color);
    };
    dim(F0[0], E[0], "7 cm", C.line);
    dim(E[0], D0[0], `${fmt(w)} cm`, w === 11 ? C.line : C.red);

    const pc = M([3.5, 6.6]);
    T(svg, pc[0], pc[1], "ABEF", { "text-anchor": "middle", "font-size": 16, "font-weight": 700, fill: C.blue });
    T(svg, pc[0], pc[1] + 17, "parallelogram", { "text-anchor": "middle", "font-size": 12, fill: C.blue });
    const tc = M([7 + w / 2, 8.4]);
    T(svg, tc[0], tc[1], "BCDE", { "text-anchor": "middle", "font-size": 16, "font-weight": 700, fill: "#b36b00" });
    T(svg, tc[0], tc[1] + 17, "trapezium", { "text-anchor": "middle", "font-size": 12, fill: "#b36b00" });

    panel(svg, 476, 50, [
      ["ABEF", C.blue, 16, true],
      ["8 × 7", C.line],
      [`= ${fmt(left)} cm²`, C.line, 15, false, 36],
      ["BCDE", "#b36b00", 16, true],
      [`½ × (8 + 12) × ${fmt(w)}`, C.line],
      [`= ${fmt(right)} cm²`, C.line, 15, false, 36],
      ["Total", C.green, 16, true],
      [`${fmt(left)} + ${fmt(right)} = ${fmt(total)} cm²`, C.green, 16, true],
    ]);

    r.set(
      `\\text{Area} = 8\\times 7 + \\tfrac12\\times(8+12)\\times ${fmt(w)} = ${fmt(left)} + ${fmt(right)} = ${fmt(total)}\\text{ cm}^2`,
      w === 11 ? true : null,
      w === 11
        ? "The book's figure: 56 + 110 = 166 cm²."
        : `ED is ${fmt(w)} cm, not 11 cm: only the trapezium changes. Press "Book value" for the answer 166 cm².`,
      { yes: "book's answer" },
    );
  };
  s.on(draw);
  draw(s.get());
}

/* ---------------------------------------------------------------- Q4(a) filling */

function q4(root) {
  const svg = scene(640, 280);
  const s = slider({ label: "Side DE drop (book: 4 cm)", min: 2, max: 6, step: 0.5, value: 4, fmt: (v) => `${fmt(v)} cm` });
  const r = roomyReadout();
  root.append(
    question("Find the area of the shaded region in (a) using the filling method.", [
      "Fill in the corner: the whole triangle $ABD$ has top $11 + 3 = 14$ cm and height 8 cm.",
      "Then take away the unshaded corner $\\triangle CDE$ (top 3 cm, height 4 cm).",
    ]),
    svg, s.el, r.el,
    buttonRow([["Book value: 4 cm", () => s.set(4)]]),
  );
  const k = 22;
  const ox = 90;
  const oy = 62;
  const M = ([x, y]) => [ox + x * k, oy + y * k];
  const A = M([0, 0]);
  const Cc = M([11, 0]);
  const D = M([14, 0]);
  const B = M([3.5, 8]);

  const draw = (h) => {
    clear(svg);
    const E = M([14 - (10.5 * h) / 8, h]);
    const big = 0.5 * 14 * 8;
    const small = 0.5 * 3 * h;
    const shaded = big - small;

    poly(svg, [A, Cc, E, B], { fill: C.greenSoft, stroke: C.green, "stroke-width": 2.2 });
    poly(svg, [Cc, D, E], { fill: C.redSoft, stroke: "none" });
    line(svg, Cc, D, { stroke: C.red, "stroke-width": 2, "stroke-dasharray": "6 4" });
    line(svg, D, E, { stroke: C.red, "stroke-width": 2, "stroke-dasharray": "6 4" });
    T(svg, (Cc[0] + D[0] + E[0]) / 3, (Cc[1] + D[1] + E[1]) / 3 + 5, "−", { "text-anchor": "middle", "font-size": 18, "font-weight": 700, fill: C.red });

    letter(svg, A[0] - 10, A[1] + 6, "A", "end");
    letter(svg, Cc[0], Cc[1] - 9, "C");
    letter(svg, D[0] + 8, D[1] + 6, "D", "start");
    letter(svg, E[0] + 10, E[1] + 14, "E", "start");
    letter(svg, B[0], B[1] + 22, "B");

    len(svg, (A[0] + Cc[0]) / 2, oy - 28, "11 cm");
    len(svg, (Cc[0] + D[0]) / 2, oy - 28, "3 cm");

    // Heights at the sides, as on the paper.
    const vdim = (x, y1, y2, text, color, anchor) => {
      line(svg, [x, y1], [x, y2], { stroke: color, "stroke-width": 1.4 });
      line(svg, [x - 5, y1], [x + 5, y1], { stroke: color, "stroke-width": 1.4 });
      line(svg, [x - 5, y2], [x + 5, y2], { stroke: color, "stroke-width": 1.4 });
      len(svg, anchor === "end" ? x - 8 : x + 8, (y1 + y2) / 2 + 5, text, anchor, color);
    };
    vdim(A[0] - 34, oy, B[1], "8 cm", C.line, "end");
    vdim(D[0] + 30, oy, E[1], `${fmt(h)} cm`, h === 4 ? C.line : C.red, "start");
    line(svg, E, [D[0] + 30, E[1]], { stroke: C.grey, "stroke-width": 1, "stroke-dasharray": "3 4" });

    panel(svg, 500, 52, [
      ["Big △ABD", C.ink, 15, true],
      ["½ × (11 + 3) × 8", C.line, 14],
      [`= ${fmt(big)} cm²`, C.line, 14, false, 34],
      ["Corner △CDE", C.red, 15, true],
      [`½ × 3 × ${fmt(h)}`, C.red, 14],
      [`= ${fmt(small)} cm²`, C.red, 14, false, 34],
      ["Shaded", C.green, 15, true],
      [`${fmt(big)} − ${fmt(small)} = ${fmt(shaded)} cm²`, C.green, 14, true],
    ]);

    r.set(
      `\\tfrac12\\times(11+3)\\times 8 - \\tfrac12\\times 3\\times ${fmt(h)} = ${fmt(big)} - ${fmt(small)} = ${fmt(shaded)}\\text{ cm}^2`,
      h === 4 ? true : null,
      h === 4
        ? "The book's figure: 56 − 6 = 50 cm²."
        : `With a ${fmt(h)} cm drop the corner is ${fmt(small)} cm², so the shaded part is ${fmt(shaded)} cm². The big triangle stays 56 cm².`,
      { yes: "book's answer" },
    );
  };
  s.on(draw);
  draw(s.get());
}

/* ---------------------------------------------------------------- Q6 base and height */

function q6(root) {
  const svg = scene(640, 300);
  const BOOK = 3.6;
  const s = slider({ label: "Foot D: AD", min: 1, max: 9, step: 0.2, value: BOOK, fmt: (v) => `${fmt(v, 1)} cm` });
  const r = roomyReadout();
  root.append(
    question("In the figure, $ADC$ is a straight line. (a) Find the area of $\\triangle ABC$. (b) Find the value of $x$.", [
      "(a) Base $AC = 10$ cm, height $BD = 4.8$ cm.",
      "(b) The same triangle on base $BC = 8$ cm has height $AB = x$ cm.",
    ]),
    svg, s.el, r.el,
    buttonRow([["Book figure: ∠ABC = 90°", () => s.set(BOOK)]]),
  );
  const k = 25;
  const ox = 110;
  const oy = 180;
  const M = ([x, y]) => [ox + x * k, oy - y * k];
  const Acm = [0, 6];
  const Ccm = [8, 0];
  const u = [0.8, -0.6];
  const n = [-0.6, -0.8];
  const at = (t, h = 4.8) => [Acm[0] + u[0] * t + n[0] * h, Acm[1] + u[1] * t + n[1] * h];
  const pu = [u[0], -u[1]];
  const pn = [n[0], -n[1]];

  const draw = (t) => {
    clear(svg);
    const book = Math.abs(t - BOOK) < 1e-6;
    const A = M(Acm);
    const Cc = M(Ccm);
    const D = M(at(t, 0));
    const B = M(at(t));
    const Bcm = at(t);
    const ab = Math.hypot(Bcm[0] - Acm[0], Bcm[1] - Acm[1]);
    const bc = Math.hypot(Bcm[0] - Ccm[0], Bcm[1] - Ccm[1]);
    const cosB = ((Acm[0] - Bcm[0]) * (Ccm[0] - Bcm[0]) + (Acm[1] - Bcm[1]) * (Ccm[1] - Bcm[1])) / (ab * bc);
    const angB = (Math.acos(Math.max(-1, Math.min(1, cosB))) * 180) / Math.PI;

    // The line B slides along: parallel to AC, always 4.8 cm away.
    const g0 = M(at(0.4));
    const g1 = M(at(9.6));
    line(svg, g0, g1, { stroke: C.grey, "stroke-width": 1.3, "stroke-dasharray": "4 5" });
    T(svg, g1[0] + 6, g1[1] + 4, "path of B", { "font-size": 12, fill: C.grey });

    poly(svg, [A, B, Cc], { fill: C.blueSoft, stroke: C.line, "stroke-width": 2.2 });
    line(svg, A, Cc, { stroke: C.ink, "stroke-width": 3.2 });
    line(svg, B, D, { stroke: C.red, "stroke-width": 2.2, "stroke-dasharray": "6 4" });
    square(svg, D, pu, pn);
    if (book) square(svg, B, unit(B, A), unit(B, Cc), 11);

    const off = (P, d, dist) => [P[0] + d[0] * dist, P[1] + d[1] * dist];
    const la = off(A, [-pu[0], -pu[1]], 14);
    letter(svg, la[0], la[1] + 4, "A", "end");
    const lc = off(Cc, pu, 14);
    letter(svg, lc[0], lc[1] + 8, "C", "start");
    const lb = off(B, pn, 14);
    letter(svg, lb[0], lb[1] + 8, "B", pn[0] < 0 ? "end" : "start");
    const ld = off(D, [-pn[0], -pn[1]], 12);
    letter(svg, ld[0], ld[1] + 2, "D", "start");

    const mid = t < 5.4 ? 7.4 : 2.6;
    sideLabel(svg, M(at(mid - 1, 0)), M(at(mid + 1, 0)), B, "10 cm", C.ink);
    sideLabel(svg, B, D, t < 7 ? A : Cc, "4.8 cm", C.red);
    sideLabel(svg, A, B, Cc, book ? "x cm" : `${fmt(ab, 1)} cm`);
    sideLabel(svg, B, Cc, A, book ? "8 cm" : `${fmt(bc, 1)} cm`);

    panel(svg, 400, 46, [
      ["Base AC = 10 cm", C.ink, 15, true],
      ["Height BD = 4.8 cm", C.red, 15, true, 30],
      ["Area of △ABC", C.line, 15],
      ["= ½ × 10 × 4.8", C.line, 15, false, 27],
      ["= 24 cm²", C.green, 18, true, 36],
      [`AB = ${fmt(ab, 2)} cm, BC = ${fmt(bc, 2)} cm`, C.line, 13],
      [`∠ABC = ${fmt(angB, 1)}°`, book ? C.green : C.line, 13, book, 26],
      [book ? "(b) ½ × 8 × x = 24" : "(b) needs ∠ABC = 90°", book ? C.green : C.grey, 14, true],
      [book ? "x = 6" : "press the book button", book ? C.green : C.grey, 14, true],
    ]);

    r.set(
      "\\text{Area of }\\triangle ABC = \\tfrac12\\times AC\\times BD = \\tfrac12\\times 10\\times 4.8 = 24\\text{ cm}^2",
      true,
      book
        ? "The book's figure: ∠ABC = 90°, so BC = 8 cm is also a base with height AB = x. Then ½ × 8 × x = 24, so x = 6."
        : "B slides parallel to AC, so the height to AC is still 4.8 cm and the area stays 24 cm². Only at the book's position is AB the height on base BC.",
      { yes: "area stays 24 cm²" },
    );
  };
  s.on(draw);
  draw(s.get());
}

const REGISTRY = { q2, q4, q6 };

export function hasGraphic(id) {
  return Boolean(REGISTRY[id]);
}

export function mountGraphic(id, root) {
  REGISTRY[id]?.(root);
}
