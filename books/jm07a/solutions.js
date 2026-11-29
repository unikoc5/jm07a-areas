/**
 * Worked solutions for JM07 (A) Areas and Volumes I, following the teacher's ANS.
 * Field reference: docs/02-book-format.md. House style: docs/03-authoring-style.md.
 * Scattered answers sit in the teacher's red boxes (pins). Column answers flow in the blank beside the figure.
 */

import { m, t, h, pin } from "../../engine/authoring.js";

const cm = "\\text{ cm}^2";
const m2 = "\\text{ m}^2";

export const SOLUTIONS = [
  {
    id: "q1",
    boxes: [{
      bare: true,
      steps: [
        pin(74, 558, 190, 578, "Area", { left: true }),
        pin(74, 578, 190, 600, "$= 5 \\times 7 + 13 \\times 13$", { left: true }),
        pin(74, 600, 190, 622, `$= \\underline{\\underline{204${cm}}}$`, { left: true }),
        pin(339, 538, 530, 560, "$= \\dfrac{1}{2} \\times (4 + 6) \\times 3 + 5 \\times 6$", { left: true }),
        pin(339, 560, 470, 582, `$= (15 + 30)\\text{ m}^2$`, { left: true }),
        pin(339, 582, 470, 604, `$= \\underline{\\underline{45\\text{ m}^2}}$`, { left: true }),
        pin(79, 698, 220, 720, "$= \\left(8 \\times 6 + \\dfrac{1}{2} \\times 4 \\times 3\\right)$", { left: true }),
        pin(79, 720, 220, 742, `$= (48 + 6)${cm}`, { left: true }),
        pin(79, 742, 220, 764, `$= \\underline{\\underline{54${cm}}}$`, { left: true }),
        pin(356, 718, 540, 740, "$= \\dfrac{5 \\times 12}{2} + \\dfrac{(13 + 7) \\times 9}{2}$", { left: true }),
        pin(356, 740, 540, 762, `$= \\underline{\\underline{120${cm}}}$`, { left: true }),
      ],
    }],
  },

  {
    id: "q2",
    boxes: [
      {
        steps: [
          h("(a)"),
          t("Area = area of $ABCF$ + area of $CDEF$"),
          t(`$= \\left[8 \\times 7 + \\dfrac{1}{2}(8 + 12) \\times 11\\right] = \\underline{\\underline{166}}$ cm$^2$`),
        ],
      },
      {
        steps: [
          h("(b)"),
          t("Area = area of $FABE$ + area of $CDEB$"),
          t(`$= \\dfrac{1}{2}(6 + 15) \\times 8 + \\dfrac{1}{2}(15 + 9) \\times 5 = \\underline{\\underline{144}}$ cm$^2$`),
        ],
      },
      {
        w: 130,
        steps: [
          h("(c)"),
          t("Area of rectangle $ABCD$"),
          m(`= 2 \\times 7${cm}`),
          m(`= 14${cm}`),
        ],
      },
      {
        w: 145,
        steps: [
          t("Area of trapezium $DEFG$"),
          m(`= \\dfrac{1}{2}(2 + 4) \\times 5${cm}`),
          m(`= 15${cm}`),
        ],
      },
      {
        w: 155,
        steps: [
          t("Area of polygon $ABCDEFG$"),
          m(`= (14 + 15)${cm}`),
          m(`= \\underline{\\underline{29${cm}}}`),
        ],
      },
      {
        steps: [
          h("(d)"),
          t("$\\triangle ABC = 20$ cm$^2$, trapezium $ACDF = 32$ cm$^2$, $\\triangle DEF = 24$ cm$^2$"),
          t(`Quadrilateral $ABEF = (20 + 32 + 24) = \\underline{\\underline{76}}$ cm$^2$`),
        ],
      },
    ],
  },

  {
    id: "q3",
    boxes: [{
      bare: true,
      steps: [
        pin(90, 548, 230, 570, "Area", { left: true }),
        pin(90, 570, 280, 592, "$= \\dfrac{(12 + 20) \\times 8}{2} - \\dfrac{4 \\times 8}{2}$", { left: true }),
        pin(90, 592, 230, 614, `$= \\underline{\\underline{112${cm}}}$`, { left: true }),
        pin(348, 534, 470, 556, "Area", { left: true }),
        pin(348, 556, 470, 578, "$= 7 \\times 10 - \\dfrac{5 \\times 4}{2}$", { left: true }),
        pin(348, 578, 470, 600, `$= \\underline{\\underline{60${cm}}}$`, { left: true }),
        pin(93, 692, 250, 714, "Area", { left: true }),
        pin(93, 714, 250, 736, "$= 18 \\times 10 - \\dfrac{7 \\times 12}{2}$", { left: true }),
        pin(93, 736, 250, 758, `$= \\underline{\\underline{138${cm}}}$`, { left: true }),
        pin(360, 694, 500, 716, "Area", { left: true }),
        pin(360, 716, 500, 738, "$= \\dfrac{20 \\times 13}{2} - 8 \\times 6$", { left: true }),
        pin(360, 738, 500, 760, `$= \\underline{\\underline{82${cm}}}$`, { left: true }),
      ],
    }],
  },

  {
    id: "q4",
    boxes: [
      {
        steps: [
          h("(a)"),
          t("$\\triangle ABD = \\dfrac{1}{2}(11 + 3) \\times 8 = 56$ cm$^2$, $\\triangle CDE = \\dfrac{1}{2} \\times 3 \\times 4 = 6$ cm$^2$"),
          t(`Shaded $= (56 - 6) = \\underline{\\underline{50}}$ cm$^2$`),
          h("(b)"),
          t("Trapezium $ABCD = 95$ cm$^2$, trapezium $EFGH = 56$ cm$^2$"),
          t(`Shaded $= (95 - 56) = \\underline{\\underline{39}}$ cm$^2$`),
          h("(c)"),
          t("Trapezium $ABDE = 108$ cm$^2$, $\\triangle CDE = 39$ cm$^2$"),
          t(`Shaded $= (108 - 39) = \\underline{\\underline{69}}$ cm$^2$`),
          h("(d)"),
          t("Rectangle $ABCD = 432$ cm$^2$, $\\triangle CDE = 120$ cm$^2$, $\\triangle ABE = 96$ cm$^2$"),
          t(`Shaded $= (432 - 120 - 96) = \\underline{\\underline{216}}$ cm$^2$`),
        ],
      },
    ],
  },

  {
    id: "q5",
    boxes: [{
      steps: [
        t("(a) Area of parallelogram $PQRS = 4 \\times 2.7 = \\underline{\\underline{10.8}}$ cm$^2$"),
        t("(b) $3h = 10.8$, so $h = \\underline{\\underline{3.6}}$"),
      ],
    }],
  },

  {
    id: "q6",
    boxes: [{
      steps: [
        t("(a) Area of $\\triangle ABC = \\dfrac{1}{2} \\times 10 \\times 4.8 = \\underline{\\underline{24}}$ cm$^2$"),
        t("(b) $\\dfrac{1}{2} \\times 8 \\times x = 24$, so $x = \\underline{\\underline{6}}$"),
      ],
    }],
  },

  {
    id: "q7",
    boxes: [{
      steps: [
        t("Trapezium $ABFG = \\dfrac{1}{2}[6 + (3 + 4 + 3)] \\times 4 = 32$ cm$^2$"),
        t("$\\triangle CDE = \\dfrac{1}{2} \\times 4 \\times z = 2z$ cm$^2$"),
        t("Polygon $ABCDEFG = 38$ cm$^2$, so $32 + 2z = 38$"),
        t("$z = \\underline{\\underline{3}}$"),
      ],
    }],
  },

  {
    id: "q8",
    boxes: [{
      steps: [
        t("Trapezium $ABCF = \\dfrac{1}{2}(5 + 9) \\times 2 = 14$ cm$^2$"),
        t("Rectangle $CDEF = 9y$ cm$^2$, shaded $= 86$ cm$^2$"),
        t("$14 + 9y = 86$, so $y = \\underline{\\underline{8}}$"),
      ],
    }],
  },

  {
    id: "q9",
    boxes: [
      {
        w: 175,
        steps: [
          t("Area of rectangle $AECB$"),
          m(`= 9 \\times 6${cm}`),
          m(`= 54${cm}`),
          t("Area of $\\triangle CDE$"),
          m(`= \\dfrac{1}{2} \\times 9 \\times x${cm}`),
          m(`= 4.5x${cm}`),
        ],
      },
      {
        w: 160,
        steps: [
          t("Area of polygon $ABCDE = 45$ cm$^2$"),
          m("54 - 4.5x = 45"),
          m("9 = 4.5x"),
          m("x = \\underline{\\underline{2}}"),
        ],
      },
    ],
  },

  {
    id: "q10",
    boxes: [{
      steps: [
        t("Trapezium $ABCH = \\dfrac{1}{2}[3 + (2 + 2 + 3)](3 + h) = 15 + 5h$ cm$^2$"),
        t("Parallelogram $DEFG = 2h$ cm$^2$, shaded $= 24$ cm$^2$"),
        t("$15 + 5h - 2h = 24$, so $h = \\underline{\\underline{3}}$"),
      ],
    }],
  },

  {
    id: "q11",
    boxes: [
      {
        steps: [
          h("(a)"),
          t("Common height $h$ cm. $\\triangle ACD = 5$ cm$^2$, so $\\dfrac{1}{2}xh = 5$ and $xh = 10$."),
          t(`$\\triangle ABC = \\dfrac{1}{2} \\times 3x \\times h = \\dfrac{1}{2} \\times 3 \\times 10 = \\underline{\\underline{15}}$ cm$^2$`),
        ],
      },
      {
        steps: [
          h("(b)"),
          t(`$\\triangle ABD = 5 + 15 = \\underline{\\underline{20}}$ cm$^2$`),
        ],
      },
    ],
  },

  {
    id: "q12",
    boxes: [
      {
        steps: [
          h("(a)"),
          t("Rectangle $ABGF = 9 \\times 6 = 54$ m$^2$"),
          t("Trapezium $EGCD = \\dfrac{1}{2}(5 + 7) \\times 4 = 24$ m$^2$"),
          t(`Lawn $= 54 + 24 = \\underline{\\underline{78}}$ m$^2$`),
        ],
      },
      {
        steps: [
          h("(b)"),
          t("Total cost $= \\$15 \\times 78 = \\underline{\\underline{\\$1\\,170}}$"),
        ],
      },
    ],
  },

  {
    id: "q13",
    boxes: [
      {
        w: 210,
        steps: [
          h("(a)"),
          t("Area of parallelogram $ABCD$"),
          m(`= 22 \\times 20${m2}`),
          m(`= 440${m2}`),
          t("Area of parallelogram $PRSQ$"),
          m(`= 7 \\times 5${m2}`),
          m(`= 35${m2}`),
          t("Area of the office"),
          m(`= (440 + 35)${m2}`),
          m(`= \\underline{\\underline{475${m2}}}`),
        ],
      },
      {
        w: 190,
        steps: [
          h("(b)"),
          t("Area of the office"),
          m(`= 475${m2}`),
          m("= 475 \\times 10\\,000\\text{ cm}^2"),
          m("= 4\\,750\\,000\\text{ cm}^2"),
          t("The required total cost"),
          m("= \\$\\dfrac{0.3}{10} \\times 4\\,750\\,000"),
          m("= \\underline{\\underline{\\$142\\,500}}"),
        ],
      },
    ],
  },

  {
    id: "q14",
    boxes: [
      {
        w: 180,
        steps: [
          t("Area of the courtyard"),
          m(`= \\left[\\dfrac{1}{2}(4 + 6) \\times 5 + 10 \\times 3\\right]${m2}`),
          m(`= (25 + 30)${m2}`),
          m(`= 55${m2}`),
          t("Area of the garage"),
          m(`= \\left[6 \\times 4 + \\dfrac{1}{2}(3 + 2) \\times 2\\right]${m2}`),
          m(`= (24 + 5)${m2}`),
          m(`= 29${m2}`),
        ],
      },
      {
        w: 175,
        steps: [
          t("Total area of the two places"),
          m(`= (55 + 29)${m2}`),
          m(`= 84${m2}`),
          m("\\therefore\\ \\text{Total cost} = \\$(320 \\times 84)"),
          m("= \\$26\\,880"),
          m("< \\$28\\,000"),
          t("$\\therefore$ He has enough money to cover the floors of these places with cement."),
        ],
      },
    ],
  },

  {
    id: "q15",
    boxes: [{
      steps: [
        t("Rectangle $ABCD = 300$ cm$^2$. $\\triangle ABG = 90$, $\\triangle BCP = 50$, $\\triangle DPQ = 40$ cm$^2$"),
        t(`$\\triangle BPQ = 300 - 90 - 50 - 40 = \\underline{\\underline{120}}$ cm$^2$`),
      ],
    }],
  },

  {
    id: "q16",
    boxes: [{
      steps: [
        t("Trapezium $ABCD = 91$ cm$^2$, $ABFE = 36$ cm$^2$, $EFCD = 28$ cm$^2$"),
        t(`Shaded $= 91 - 36 - 28 = \\underline{\\underline{27}}$ cm$^2$`),
      ],
    }],
  },

  {
    id: "q17",
    boxes: [{
      steps: [
        t("Square $ABCG = 81$ cm$^2$, rectangle $CDEF = 280$ cm$^2$"),
        t("$\\triangle ABD = 103.5$ cm$^2$, $\\triangle DEF = 140$ cm$^2$"),
        t(`Shaded $= 81 + 280 - 103.5 - 140 = \\underline{\\underline{117.5}}$ cm$^2$`),
      ],
    }],
  },

  {
    id: "q18",
    boxes: [
      {
        w: 175,
        steps: [
          h("(a)"),
          m("AB = HG = 6\\text{ m}"),
          m("BC = FE = DE = \\dfrac{1}{2} \\times 16\\text{ m} = 8\\text{ m}"),
          m("AC = AB + BC"),
          m("= (6 + 8)\\text{ m}"),
          m("= \\underline{\\underline{14\\text{ m}}}"),
        ],
      },
      {
        w: 190,
        steps: [
          h("(b)"),
          t("Area of square $ABGH = 6 \\times 6 = 36$ m$^2$"),
          t("Area of rectangle $BCEF = 16 \\times 8 = 128$ m$^2$"),
          t("Area of $\\triangle ACD = \\dfrac{1}{2} \\times 8 \\times 14 = 56$ m$^2$"),
          t("Area of $\\triangle DEF = \\dfrac{1}{2} \\times 8 \\times 8 = 32$ m$^2$"),
          t("Area of polygon $ADFGH$"),
          m(`= (36 + 128 - 56 - 32)${m2}`),
          m(`= \\underline{\\underline{76${m2}}}`),
        ],
      },
    ],
  },

  {
    id: "q19",
    boxes: [
      {
        w: 200,
        steps: [
          h("(a)"),
          t("Trapezium $ABCG = \\dfrac{1}{2}(2 + y) \\times 8 = (8 + 4y)$ cm$^2$"),
          t("Parallelogram $BCDE = 12y$ cm$^2$, $\\triangle BCF = 3y$ cm$^2$"),
        ],
      },
      {
        w: 175,
        steps: [
          h("(b)"),
          t("$(8 + 4y) + 12y - 3y = 99$"),
          t("$8 + 13y = 99$, so $y = \\underline{\\underline{7}}$"),
        ],
      },
    ],
  },

  {
    id: "q20",
    boxes: [{
      steps: [
        t("$\\triangle ABC = 27$ cm$^2$, $\\triangle ABE = 21$ cm$^2$, $\\triangle ABD = 9$ cm$^2$"),
        t(`Shaded $= 27 + 21 - 9 = \\underline{\\underline{39}}$ cm$^2$`),
      ],
    }],
  },

  {
    id: "q21",
    boxes: [{
      steps: [
        t("$\\triangle ABF = 77$ cm$^2$, $\\triangle DEH = 91$ cm$^2$, $\\triangle CFH = 6$ cm$^2$"),
        t(`Shaded $= 77 + 91 - 6 = \\underline{\\underline{162}}$ cm$^2$`),
      ],
    }],
  },

  {
    id: "q22",
    boxes: [{
      steps: [
        t("Trapezium $ABEF = 33$ cm$^2$. $\\triangle ABH = \\triangle ABC = 24$ cm$^2$, $\\triangle ABD = \\triangle ABG = 16$ cm$^2$"),
        t("$\\triangle AGH = 8$ cm$^2$ and $\\triangle BCD = 8$ cm$^2$"),
        t(`Shaded $= 33 + 8 + 8 = \\underline{\\underline{49}}$ cm$^2$`),
      ],
    }],
  },

  {
    id: "q23",
    boxes: [{
      steps: [
        t("Let $QR = x$ cm, so $RS = (100 - x)$ cm."),
        t("$\\triangle PUT = \\dfrac{1}{2}(108 - 33) \\times 100 = 3750$ cm$^2$"),
        t("Trapezium $PQRU = 60x$ cm$^2$, trapezium $URST = (2250 - 22.5x)$ cm$^2$"),
        t("Trapezium $PQST = \\dfrac{1}{2}(108 + 33) \\times 100 = 7050$ cm$^2$"),
        t("$3750 + 60x + (2250 - 22.5x) = 7050$"),
        t("$37.5x = 1050$, so $x = 28$"),
        t("$QR = \\underline{\\underline{28}}$ cm, $RS = \\underline{\\underline{72}}$ cm"),
      ],
    }],
  },

  {
    id: "q24",
    boxes: [
      {
        steps: [
          t("$\\triangle PMW$: $3x + 3y + 8 = 50$"),
          t("$\\triangle PQR$: $x + 2y + 8 = 32$"),
          t("$(1) \\times 2 - (2) \\times 3$"),
          m("3x = 12"),
          t("$\\therefore$ The shaded area is $3x = \\underline{\\underline{12}}$ cm$^2$."),
        ],
      },
      {
        steps: [
          t("Another way:"),
          m("\\text{Area} = 2 \\times \\triangle PMW - (\\triangle PQR + \\triangle LMN + \\triangle UVW) + \\triangle ABC"),
          m("= 2(50) - 3(32) + 8"),
          m(`= \\underline{\\underline{12${cm}}}`),
        ],
      },
    ],
  },
];

const UNDER = {
  q1: [28, 468],
  q2: [28, 100],
  q3: [28, 504],
  q4: [28, 100],
  q5: [28, 512],
  q6: [28, 670],
  q7: [28, 90],
  q8: [28, 218],
  q9: [28, 356],
  q10: [28, 500],
  q11: [28, 616],
  q12: [28, 96],
  q13: [28, 276],
  q14: [28, 546],
  q15: [28, 118],
  q16: [28, 272],
  q17: [28, 436],
  q18: [28, 590],
  q19: [28, 96],
  q20: [28, 326],
  q21: [28, 470],
  q22: [28, 616],
  q23: [28, 112],
  q24: [28, 440],
};
const SHORT = new Set(["q5", "q8", "q10", "q12", "q16"]);
const PACK = new Set(["q2", "q4", "q7", "q9", "q11", "q12", "q13", "q14", "q15", "q17", "q18", "q19", "q23", "q24"]);
const SCALE = { q9: 0.94, q10: 0.9, q12: 0.84 };

for (const s of SOLUTIONS) {
  s.ctlAt = UNDER[s.id];
  s.ctlRows = SHORT.has(s.id) ? 2 : 4;
  if (PACK.has(s.id)) s.pack = true;
  if (SCALE[s.id]) s.scale = SCALE[s.id];
}
