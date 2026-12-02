/* Geometry Chapter 9 practice exam (9.1-9.7). Original questions; numeric answers verified with Python (see verify.py). */
window.CH9X = [
 {
  "s": "9.1 Pythagorean Theorem",
  "p": "Which set of three side lengths forms a <b>right</b> triangle?",
  "svg": "",
  "parts": [
   {
    "l": "Choose one:",
    "t": "mc",
    "c": [
     "8, 14, 17",
     "9, 40, 41",
     "10, 23, 25",
     "12, 35, 38"
    ],
    "a": 1
   }
  ],
  "e": [
   "A set of side lengths makes a right triangle only if the two shorter sides satisfy <i>a</i>² + <i>b</i>² = <i>c</i>², where <i>c</i> is the longest.",
   "8, 14, 17: 64 + 196 = 260, but 17² = 289. ✗",
   "<b>9, 40, 41</b>: 81 + 1600 = 1681 = 41². ✓",
   "10, 23, 25: 100 + 529 = 629, but 25² = 625. ✗ (close, but not equal)",
   "12, 35, 38: 144 + 1225 = 1369, but 38² = 1444. ✗ (12, 35, 37 would work.)"
  ]
 },
 {
  "s": "9.1 Pythagorean Theorem",
  "p": "A rectangular field is 48 m long and 20 m wide. Maria walks along two edges from one corner to the opposite corner. Sam walks straight across the field along the diagonal. How many meters <b>shorter</b> is Sam's path than Maria's?",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"rectangle with diagonal\"><polygon class=\"face\" points=\"50.0,170.0 290.0,170.0 290.0,70.0 50.0,70.0\"/><line class=\"ln-main\" x1=\"50.0\" y1=\"170.0\" x2=\"290.0\" y2=\"170.0\"/><line class=\"ln-main\" x1=\"290.0\" y1=\"170.0\" x2=\"290.0\" y2=\"70.0\"/><line class=\"ln-main\" x1=\"290.0\" y1=\"70.0\" x2=\"50.0\" y2=\"70.0\"/><line class=\"ln-main\" x1=\"50.0\" y1=\"70.0\" x2=\"50.0\" y2=\"170.0\"/><line class=\"ln-hid\" x1=\"50.0\" y1=\"170.0\" x2=\"290.0\" y2=\"70.0\"/><text class=\"anum\" x=\"170.0\" y=\"192.0\" text-anchor=\"middle\">48 m</text><text class=\"anum\" x=\"298.0\" y=\"125.0\" text-anchor=\"start\">20 m</text></svg></div>",
  "parts": [
   {
    "l": "Meters shorter =",
    "t": "num",
    "a": 16.0,
    "show": "16"
   }
  ],
  "e": [
   "Sam's path is the diagonal, the hypotenuse of a right triangle with legs 48 and 20.",
   "Diagonal² = 48² + 20² = 2304 + 400 = 2704, so the diagonal = √2704 = 52 m.",
   "Maria walks 48 + 20 = 68 m.",
   "Difference: 68 − 52 = <b>16 m</b>."
  ]
 },
 {
  "s": "9.1 Pythagorean Theorem",
  "p": "A triangle has side lengths 7, 9, and 12. Classify the triangle.",
  "svg": "",
  "parts": [
   {
    "l": "Choose one:",
    "t": "mc",
    "c": [
     "Acute",
     "Obtuse",
     "Right",
     "Not a triangle"
    ],
    "a": 1
   }
  ],
  "e": [
   "First check that it is a triangle: 7 + 9 = 16 > 12, so the sides can form a triangle.",
   "Compare the square of the longest side with the sum of the squares of the other two: 7² + 9² = 49 + 81 = 130, and 12² = 144.",
   "Since 130 &lt; 144 (<i>a</i>² + <i>b</i>² &lt; <i>c</i>²), the largest angle is greater than 90°. The triangle is <b>obtuse</b>."
  ]
 },
 {
  "s": "9.1 Pythagorean Theorem",
  "p": "A triangle has sides of length 9, 12, and <i>k</i>, where <i>k</i> is a whole number. Find the smallest and the largest value of <i>k</i> that make the triangle <b>acute</b>.",
  "svg": "",
  "parts": [
   {
    "l": "Smallest k =",
    "t": "num",
    "a": 8,
    "show": "8"
   },
   {
    "l": "Largest k =",
    "t": "num",
    "a": 14,
    "show": "14"
   }
  ],
  "e": [
   "The triangle is acute when the square of the longest side is <b>less than</b> the sum of the squares of the other two. Check two cases.",
   "Case 1: <i>k</i> is the longest side. Need <i>k</i>² &lt; 9² + 12² = 225, so <i>k</i> &lt; 15. The largest whole number is <b>14</b>.",
   "Case 2: 12 is the longest side. Need 12² &lt; 9² + <i>k</i>², so 144 &lt; 81 + <i>k</i>², so <i>k</i>² &gt; 63 and <i>k</i> &gt; 7.9…. The smallest whole number is <b>8</b>.",
   "(The triangle inequality, 3 &lt; <i>k</i> &lt; 21, is satisfied for all of these.) Check: 8, 9, 12 gives 64 + 81 = 145 &gt; 144 ✓; 9, 12, 14 gives 81 + 144 = 225 &gt; 196 ✓."
  ]
 },
 {
  "s": "9.1 Pythagorean Theorem",
  "p": "An isosceles triangle has two sides of length 26 and a base of length 20. Find its <b>area</b>.",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"isosceles triangle with sides 26, 26, 20\"><polygon class=\"face\" points=\"102.5,196.0 237.5,196.0 170.0,34.0\"/><line class=\"ln-main\" x1=\"102.5\" y1=\"196.0\" x2=\"237.5\" y2=\"196.0\"/><line class=\"ln-main\" x1=\"237.5\" y1=\"196.0\" x2=\"170.0\" y2=\"34.0\"/><line class=\"ln-main\" x1=\"170.0\" y1=\"34.0\" x2=\"102.5\" y2=\"196.0\"/><text class=\"anum\" x=\"170.0\" y=\"221.0\" text-anchor=\"middle\">20</text><text class=\"anum\" x=\"223.1\" y=\"110.9\" text-anchor=\"middle\">26</text><text class=\"anum\" x=\"116.9\" y=\"110.9\" text-anchor=\"middle\">26</text><line class=\"ln-hid\" x1=\"170.0\" y1=\"34.0\" x2=\"170.0\" y2=\"196.0\"/><path class=\"rmark\" d=\"M158.0,196.0 L158.0,184.0 L170.0,184.0\"/><text class=\"anum\" x=\"186.0\" y=\"115.0\" text-anchor=\"middle\">h</text></svg></div>",
  "parts": [
   {
    "l": "Area =",
    "t": "num",
    "a": 240.0,
    "show": "240"
   }
  ],
  "e": [
   "Draw the altitude to the base. In an isosceles triangle it bisects the base, making two right triangles with a leg of 10 and hypotenuse of 26.",
   "Height² = 26² − 10² = 676 − 100 = 576, so height = 24.",
   "Area = ½ · base · height = ½ · 20 · 24 = <b>240</b> square units."
  ]
 },
 {
  "s": "9.2 Special Right Triangles",
  "p": "The hypotenuse of a 45°-45°-90° triangle is 18 cm. Find the <b>perimeter</b> of the triangle. (Round to the nearest tenth, or give an exact form such as 3 + 4√5.)",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"45-45-90 triangle with hypotenuse 18\"><polygon class=\"face\" points=\"89.0,196.0 251.0,196.0 89.0,34.0\"/><line class=\"ln-main\" x1=\"89.0\" y1=\"196.0\" x2=\"251.0\" y2=\"196.0\"/><line class=\"ln-main\" x1=\"251.0\" y1=\"196.0\" x2=\"89.0\" y2=\"34.0\"/><line class=\"ln-main\" x1=\"89.0\" y1=\"34.0\" x2=\"89.0\" y2=\"196.0\"/><path class=\"rmark\" d=\"M101.0,196.0 L101.0,184.0 L89.0,184.0\"/><path class=\"arc\" d=\"M234.0,179.0 A24,24 0 0 0 227.0,196.0\"/><text class=\"alab\" x=\"214.0\" y=\"185.7\" text-anchor=\"middle\">45°</text><path class=\"arc\" d=\"M89.0,58.0 A24,24 0 0 0 106.0,51.0\"/><text class=\"alab\" x=\"104.3\" y=\"76.0\" text-anchor=\"middle\">45°</text><text class=\"anum\" x=\"184.8\" y=\"104.2\" text-anchor=\"middle\">18</text><text class=\"anum\" x=\"170.0\" y=\"221.0\" text-anchor=\"middle\">?</text><text class=\"anum\" x=\"68.0\" y=\"119.0\" text-anchor=\"middle\">?</text></svg></div>",
  "parts": [
   {
    "l": "Perimeter =",
    "t": "num",
    "a": 43.455844,
    "show": "43.5 (exact: 18 + 18√2)"
   }
  ],
  "e": [
   "In a 45°-45°-90° triangle, hypotenuse = leg · √2, so leg = hypotenuse ÷ √2.",
   "Leg = 18 ÷ √2 = 18√2 ÷ 2 = 9√2 ≈ 12.73 cm.",
   "Perimeter = 18 + 9√2 + 9√2 = 18 + 18√2 ≈ 18 + 25.46 = <b>43.5 cm</b>."
  ]
 },
 {
  "s": "9.2 Special Right Triangles",
  "p": "A skateboard ramp has a side view shaped like a 30°-60°-90° triangle. The horizontal (longer) leg along the ground is 15 ft. Find the <b>height</b> of the ramp and the <b>length of the sloped surface</b>. (Round to the nearest tenth, or give exact radical form.)",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"ramp, a 30-60-90 triangle\"><polygon class=\"face\" points=\"46.0,186.6 294.0,186.6 46.0,43.4\"/><line class=\"ln-main\" x1=\"46.0\" y1=\"186.6\" x2=\"294.0\" y2=\"186.6\"/><line class=\"ln-main\" x1=\"294.0\" y1=\"186.6\" x2=\"46.0\" y2=\"43.4\"/><line class=\"ln-main\" x1=\"46.0\" y1=\"43.4\" x2=\"46.0\" y2=\"186.6\"/><path class=\"rmark\" d=\"M58.0,186.6 L58.0,174.6 L46.0,174.6\"/><path class=\"arc\" d=\"M273.2,174.6 A24,24 0 0 0 270.0,186.6\"/><text class=\"alab\" x=\"255.4\" y=\"181.2\" text-anchor=\"middle\">30°</text><text class=\"anum\" x=\"170.0\" y=\"211.6\" text-anchor=\"middle\">15 ft</text><text class=\"anum\" x=\"25.0\" y=\"119.0\" text-anchor=\"middle\">height</text><text class=\"anum\" x=\"180.5\" y=\"100.8\" text-anchor=\"middle\">slope</text></svg></div>",
  "parts": [
   {
    "l": "Height =",
    "t": "num",
    "a": 8.660254,
    "show": "8.7 (exact: 5√3)"
   },
   {
    "l": "Sloped length =",
    "t": "num",
    "a": 17.320508,
    "show": "17.3 (exact: 10√3)"
   }
  ],
  "e": [
   "In a 30°-60°-90° triangle the sides are in the ratio shorter leg : longer leg : hypotenuse = 1 : √3 : 2. The ramp's height is the shorter leg and the sloped surface is the hypotenuse.",
   "Longer leg = shorter leg · √3, so 15 = <i>x</i>√3 and <i>x</i> = 15/√3 = 5√3 ≈ <b>8.7 ft</b>.",
   "Hypotenuse = 2<i>x</i> = 10√3 ≈ <b>17.3 ft</b>."
  ]
 },
 {
  "s": "9.2 Special Right Triangles",
  "p": "An equilateral triangle has side length 14. Find its <b>area</b>. (Round to the nearest tenth, or give exact radical form.)",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"equilateral triangle with side 14\"><polygon class=\"face\" points=\"76.5,196.0 263.5,196.0 170.0,34.0\"/><line class=\"ln-main\" x1=\"76.5\" y1=\"196.0\" x2=\"263.5\" y2=\"196.0\"/><line class=\"ln-main\" x1=\"263.5\" y1=\"196.0\" x2=\"170.0\" y2=\"34.0\"/><line class=\"ln-main\" x1=\"170.0\" y1=\"34.0\" x2=\"76.5\" y2=\"196.0\"/><text class=\"anum\" x=\"170.0\" y=\"221.0\" text-anchor=\"middle\">14</text><text class=\"anum\" x=\"235.0\" y=\"108.5\" text-anchor=\"middle\">14</text><text class=\"anum\" x=\"105.0\" y=\"108.5\" text-anchor=\"middle\">14</text><line class=\"ln-hid\" x1=\"170.0\" y1=\"34.0\" x2=\"170.0\" y2=\"196.0\"/></svg></div>",
  "parts": [
   {
    "l": "Area =",
    "t": "num",
    "a": 84.87049,
    "show": "84.9 (exact: 49√3)"
   }
  ],
  "e": [
   "Draw an altitude. It splits the equilateral triangle into two 30°-60°-90° triangles with hypotenuse 14 and shorter leg 7.",
   "The altitude is the longer leg: 7√3 ≈ 12.12.",
   "Area = ½ · 14 · 7√3 = 49√3 ≈ <b>84.9</b> square units."
  ]
 },
 {
  "s": "9.2 Special Right Triangles",
  "p": "A rhombus has side length 10 and one angle of 60°. Find the length of its <b>longer diagonal</b>. (Round to the nearest tenth, or give exact radical form.)",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"rhombus with a 60 degree angle\"><polygon class=\"face\" points=\"60.0,178.5 206.7,178.5 280.0,51.5 133.3,51.5\"/><line class=\"ln-main\" x1=\"60.0\" y1=\"178.5\" x2=\"206.7\" y2=\"178.5\"/><line class=\"ln-main\" x1=\"206.7\" y1=\"178.5\" x2=\"280.0\" y2=\"51.5\"/><line class=\"ln-main\" x1=\"280.0\" y1=\"51.5\" x2=\"133.3\" y2=\"51.5\"/><line class=\"ln-main\" x1=\"133.3\" y1=\"51.5\" x2=\"60.0\" y2=\"178.5\"/><line class=\"ln-hid\" x1=\"60.0\" y1=\"178.5\" x2=\"280.0\" y2=\"51.5\"/><line class=\"ln-hid\" x1=\"206.7\" y1=\"178.5\" x2=\"133.3\" y2=\"51.5\"/><path class=\"arc\" d=\"M84.0,178.5 A24,24 0 0 0 72.0,157.7\"/><text class=\"alab\" x=\"98.1\" y=\"161.5\" text-anchor=\"middle\">60°</text><text class=\"anum\" x=\"133.3\" y=\"203.5\" text-anchor=\"middle\">10</text></svg></div>",
  "parts": [
   {
    "l": "Longer diagonal =",
    "t": "num",
    "a": 17.320508,
    "show": "17.3 (exact: 10√3)"
   }
  ],
  "e": [
   "The diagonals of a rhombus are perpendicular, bisect each other, and bisect the angles. Together they cut the rhombus into four congruent right triangles.",
   "Each right triangle has hypotenuse 10 (a side of the rhombus) and an acute angle of 60° ÷ 2 = 30° (at the 60° vertex), so it is a 30°-60°-90° triangle.",
   "The leg opposite the 30° angle is 5 (half the shorter diagonal). The longer leg is 5√3, and that is half of the longer diagonal.",
   "Longer diagonal = 2 · 5√3 = 10√3 ≈ <b>17.3</b>."
  ]
 },
 {
  "s": "9.3 Similar Right Triangles",
  "p": "In right triangle <i>ABC</i> with the right angle at <i>C</i>, altitude <i>CD</i> is drawn to the hypotenuse <i>AB</i>. If <i>AD</i> = 4 and <i>DB</i> = 9, find the length of the altitude <i>CD</i> and the length of leg <i>BC</i>. (Round to the nearest tenth, or give exact radical form.)",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"right triangle with altitude to the hypotenuse, segments 4 and 9\"><polygon class=\"face\" points=\"40.0,175.0 300.0,175.0 120.0,55.0\"/><line class=\"ln-main\" x1=\"40.0\" y1=\"175.0\" x2=\"300.0\" y2=\"175.0\"/><line class=\"ln-main\" x1=\"300.0\" y1=\"175.0\" x2=\"120.0\" y2=\"55.0\"/><line class=\"ln-main\" x1=\"120.0\" y1=\"55.0\" x2=\"40.0\" y2=\"175.0\"/><line class=\"ln-hid\" x1=\"120.0\" y1=\"55.0\" x2=\"120.0\" y2=\"175.0\"/><path class=\"rmark\" d=\"M110.0,175.0 L110.0,165.0 L120.0,165.0\"/><path class=\"rmark\" d=\"M113.3,65.0 L123.3,71.6 L130.0,61.7\"/><text class=\"anum\" x=\"80.0\" y=\"195.0\" text-anchor=\"middle\">4</text><text class=\"anum\" x=\"210.0\" y=\"195.0\" text-anchor=\"middle\">9</text><text class=\"anum\" x=\"134.0\" y=\"119.0\" text-anchor=\"middle\">?</text><text class=\"lname\" x=\"26.0\" y=\"181.0\" text-anchor=\"middle\">A</text><text class=\"lname\" x=\"314.0\" y=\"181.0\" text-anchor=\"middle\">B</text><text class=\"lname\" x=\"120.0\" y=\"47.0\" text-anchor=\"middle\">C</text><text class=\"lname\" x=\"120.0\" y=\"211.0\" text-anchor=\"middle\">D</text></svg></div>",
  "parts": [
   {
    "l": "CD =",
    "t": "num",
    "a": 6.0,
    "show": "6"
   },
   {
    "l": "BC =",
    "t": "num",
    "a": 10.816654,
    "show": "10.8 (exact: √117 = 3√13)"
   }
  ],
  "e": [
   "The altitude to the hypotenuse of a right triangle is the <b>geometric mean</b> of the two segments of the hypotenuse: <i>CD</i>² = <i>AD</i> · <i>DB</i>.",
   "<i>CD</i>² = 4 · 9 = 36, so <i>CD</i> = <b>6</b>.",
   "Each leg is the geometric mean of the hypotenuse and the segment next to that leg: <i>BC</i>² = <i>DB</i> · <i>AB</i>. Here <i>AB</i> = 4 + 9 = 13.",
   "<i>BC</i>² = 9 · 13 = 117, so <i>BC</i> = √117 = 3√13 ≈ <b>10.8</b>.",
   "Check with the Pythagorean Theorem in △<i>CDB</i>: 6² + 9² = 36 + 81 = 117 ✓."
  ]
 },
 {
  "s": "9.3 Similar Right Triangles",
  "p": "In right triangle <i>ABC</i> with the right angle at <i>C</i>, altitude <i>CD</i> to the hypotenuse is 12 long, and <i>AD</i> = 9. Find the length of the <b>hypotenuse</b> <i>AB</i>.",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"right triangle with altitude 12 and a hypotenuse segment of 9\"><polygon class=\"face\" points=\"40.0,177.4 300.0,177.4 133.6,52.6\"/><line class=\"ln-main\" x1=\"40.0\" y1=\"177.4\" x2=\"300.0\" y2=\"177.4\"/><line class=\"ln-main\" x1=\"300.0\" y1=\"177.4\" x2=\"133.6\" y2=\"52.6\"/><line class=\"ln-main\" x1=\"133.6\" y1=\"52.6\" x2=\"40.0\" y2=\"177.4\"/><line class=\"ln-hid\" x1=\"133.6\" y1=\"52.6\" x2=\"133.6\" y2=\"177.4\"/><path class=\"rmark\" d=\"M123.6,177.4 L123.6,167.4 L133.6,167.4\"/><path class=\"rmark\" d=\"M126.4,62.2 L136.0,69.4 L143.2,59.8\"/><text class=\"anum\" x=\"86.8\" y=\"197.4\" text-anchor=\"middle\">9</text><text class=\"anum\" x=\"216.8\" y=\"197.4\" text-anchor=\"middle\">?</text><text class=\"anum\" x=\"147.6\" y=\"119.0\" text-anchor=\"middle\">12</text><text class=\"lname\" x=\"26.0\" y=\"183.4\" text-anchor=\"middle\">A</text><text class=\"lname\" x=\"314.0\" y=\"183.4\" text-anchor=\"middle\">B</text><text class=\"lname\" x=\"133.6\" y=\"44.6\" text-anchor=\"middle\">C</text><text class=\"lname\" x=\"133.6\" y=\"213.4\" text-anchor=\"middle\">D</text></svg></div>",
  "parts": [
   {
    "l": "AB =",
    "t": "num",
    "a": 25.0,
    "show": "25"
   }
  ],
  "e": [
   "Use <i>CD</i>² = <i>AD</i> · <i>DB</i>.",
   "12² = 9 · <i>DB</i>, so 144 = 9 · <i>DB</i> and <i>DB</i> = 16.",
   "<i>AB</i> = <i>AD</i> + <i>DB</i> = 9 + 16 = <b>25</b>.",
   "Check: leg <i>AC</i> = √(9 · 25) = 15 and leg <i>BC</i> = √(16 · 25) = 20, and 15² + 20² = 625 = 25² ✓."
  ]
 },
 {
  "s": "9.3 Similar Right Triangles",
  "p": "In the figure, <i>CD</i> is the altitude to the hypotenuse of right triangle <i>ABC</i> (right angle at <i>C</i>). Which equation is <b>true</b> for every such triangle?",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"right triangle ABC with altitude CD to the hypotenuse\"><polygon class=\"face\" points=\"40.0,176.3 300.0,176.3 126.7,53.7\"/><line class=\"ln-main\" x1=\"40.0\" y1=\"176.3\" x2=\"300.0\" y2=\"176.3\"/><line class=\"ln-main\" x1=\"300.0\" y1=\"176.3\" x2=\"126.7\" y2=\"53.7\"/><line class=\"ln-main\" x1=\"126.7\" y1=\"53.7\" x2=\"40.0\" y2=\"176.3\"/><line class=\"ln-hid\" x1=\"126.7\" y1=\"53.7\" x2=\"126.7\" y2=\"176.3\"/><path class=\"rmark\" d=\"M116.7,176.3 L116.7,166.3 L126.7,166.3\"/><path class=\"rmark\" d=\"M119.7,63.5 L129.5,70.4 L136.5,60.6\"/><text class=\"anum\" x=\"83.3\" y=\"196.3\" text-anchor=\"middle\"></text><text class=\"anum\" x=\"213.3\" y=\"196.3\" text-anchor=\"middle\"></text><text class=\"anum\" x=\"140.7\" y=\"119.0\" text-anchor=\"middle\"></text><text class=\"lname\" x=\"26.0\" y=\"182.3\" text-anchor=\"middle\">A</text><text class=\"lname\" x=\"314.0\" y=\"182.3\" text-anchor=\"middle\">B</text><text class=\"lname\" x=\"126.7\" y=\"45.7\" text-anchor=\"middle\">C</text><text class=\"lname\" x=\"126.7\" y=\"212.3\" text-anchor=\"middle\">D</text></svg></div>",
  "parts": [
   {
    "l": "Choose one:",
    "t": "mc",
    "c": [
     "<i>AC</i>² = <i>DB</i> · <i>AB</i>",
     "<i>CD</i>² = <i>AD</i> · <i>DB</i>",
     "<i>AC</i>² = <i>AD</i> · <i>DB</i>",
     "<i>CD</i> = <i>AD</i> + <i>DB</i>"
    ],
    "a": 1
   }
  ],
  "e": [
   "△<i>ACD</i> ~ △<i>CBD</i> ~ △<i>ABC</i>, which gives three geometric-mean relationships.",
   "<b>Altitude rule:</b> <i>CD</i>² = <i>AD</i> · <i>DB</i> ✓.",
   "<b>Leg rule:</b> each leg² = (hypotenuse) · (the segment touching that leg). So <i>AC</i>² = <i>AB</i> · <i>AD</i>, and <i>BC</i>² = <i>AB</i> · <i>DB</i>. That makes <i>AC</i>² = <i>DB</i> · <i>AB</i> false (the segment touching <i>AC</i> is <i>AD</i>, not <i>DB</i>).",
   "<i>AC</i>² = <i>AD</i> · <i>DB</i> mixes up the rules, and <i>CD</i> = <i>AD</i> + <i>DB</i> is false (the sum of the two segments is the hypotenuse <i>AB</i>)."
  ]
 },
 {
  "s": "9.3 Similar Right Triangles",
  "p": "Ana stands 6 m from the base of a tree. Her eyes are 1.5 m above the ground. She holds a drafting triangle so that the right angle is at her eyes, and sights along one side to the top of the tree and along the other side to the base of the tree. (Her line of sight to the top, and to the base, form a 90° angle.) How tall is the tree?",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"a person looking at a tree, not to scale\"><line class=\"ln-main\" x1=\"20.0\" y1=\"190.0\" x2=\"320.0\" y2=\"190.0\"/><line class=\"ln-main\" x1=\"250.0\" y1=\"190.0\" x2=\"250.0\" y2=\"30.0\"/><line class=\"ln-hid\" x1=\"60.0\" y1=\"150.0\" x2=\"250.0\" y2=\"190.0\"/><line class=\"ln-hid\" x1=\"60.0\" y1=\"150.0\" x2=\"250.0\" y2=\"30.0\"/><line class=\"ln-main\" x1=\"60.0\" y1=\"150.0\" x2=\"250.0\" y2=\"150.0\"/><line class=\"ln-main\" x1=\"60.0\" y1=\"150.0\" x2=\"60.0\" y2=\"190.0\"/><text class=\"anum\" x=\"155.0\" y=\"143.0\" text-anchor=\"middle\">6 m</text><text class=\"anum\" x=\"50.0\" y=\"172.0\" text-anchor=\"end\">1.5 m</text><text class=\"anum\" x=\"52.0\" y=\"142.0\" text-anchor=\"end\">eye</text><text class=\"anum\" x=\"262.0\" y=\"98.0\" text-anchor=\"start\">?</text><text class=\"anum\" x=\"262.0\" y=\"172.0\" text-anchor=\"start\">1.5 m</text><text class=\"tick\" x=\"170.0\" y=\"215.0\" text-anchor=\"middle\">not drawn to scale</text></svg></div>",
  "parts": [
   {
    "l": "Tree height (m) =",
    "t": "num",
    "a": 25.5,
    "show": "25.5"
   }
  ],
  "e": [
   "Let the horizontal line from Ana's eyes meet the tree at point <i>H</i>. Then <i>EH</i> = 6 m is the <b>altitude</b> to the hypotenuse of the big right triangle (eye, top of tree, base of tree). The hypotenuse is the tree itself.",
   "The tree is split at <i>H</i> into a lower part (1.5 m, same as her eye height) and an upper part <i>x</i>.",
   "Altitude rule: 6² = 1.5 · <i>x</i>, so <i>x</i> = 36 ÷ 1.5 = 24 m.",
   "Tree height = 1.5 + 24 = <b>25.5 m</b>."
  ]
 },
 {
  "s": "9.3 Similar Right Triangles",
  "p": "A right triangle has legs of length 15 and 8. Find the length of the <b>altitude to the hypotenuse</b>. (Round to the nearest tenth.)",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"right triangle with legs 15 and 8\"><polygon class=\"face\" points=\"46.0,181.1 294.0,181.1 46.0,48.9\"/><line class=\"ln-main\" x1=\"46.0\" y1=\"181.1\" x2=\"294.0\" y2=\"181.1\"/><line class=\"ln-main\" x1=\"294.0\" y1=\"181.1\" x2=\"46.0\" y2=\"48.9\"/><line class=\"ln-main\" x1=\"46.0\" y1=\"48.9\" x2=\"46.0\" y2=\"181.1\"/><path class=\"rmark\" d=\"M58.0,181.1 L58.0,169.1 L46.0,169.1\"/><text class=\"anum\" x=\"170.0\" y=\"206.1\" text-anchor=\"middle\">15</text><text class=\"anum\" x=\"25.0\" y=\"119.0\" text-anchor=\"middle\">8</text><text class=\"anum\" x=\"179.9\" y=\"100.5\" text-anchor=\"middle\">17</text></svg></div>",
  "parts": [
   {
    "l": "Altitude =",
    "t": "num",
    "a": 7.058824,
    "show": "7.1"
   }
  ],
  "e": [
   "First find the hypotenuse: √(15² + 8²) = √289 = 17.",
   "The area can be computed two ways. Using the legs: ½ · 15 · 8 = 60. Using the hypotenuse as the base: ½ · 17 · <i>h</i>.",
   "Set them equal: ½ · 17 · <i>h</i> = 60, so <i>h</i> = 120 ÷ 17 ≈ <b>7.1</b>.",
   "(Same result from the geometric-mean rules: the segment next to the 15 leg is 15² ÷ 17 ≈ 13.24, the other segment is 8² ÷ 17 ≈ 3.76, and √(13.24 · 3.76) ≈ 7.1.)"
  ]
 },
 {
  "s": "9.4 Tangent Ratio",
  "p": "In right triangle <i>ABC</i>, the right angle is at <i>C</i> and tan <i>A</i> = 5/12. What is tan <i>B</i>?",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"right triangle ABC with legs 12 and 5\"><polygon class=\"face\" points=\"46.0,166.7 294.0,166.7 46.0,63.3\"/><line class=\"ln-main\" x1=\"46.0\" y1=\"166.7\" x2=\"294.0\" y2=\"166.7\"/><line class=\"ln-main\" x1=\"294.0\" y1=\"166.7\" x2=\"46.0\" y2=\"63.3\"/><line class=\"ln-main\" x1=\"46.0\" y1=\"63.3\" x2=\"46.0\" y2=\"166.7\"/><path class=\"rmark\" d=\"M58.0,166.7 L58.0,154.7 L46.0,154.7\"/><text class=\"anum\" x=\"170.0\" y=\"191.7\" text-anchor=\"middle\">12</text><text class=\"anum\" x=\"25.0\" y=\"119.0\" text-anchor=\"middle\">5</text><text class=\"lname\" x=\"33.1\" y=\"177.1\" text-anchor=\"middle\">C</text><text class=\"lname\" x=\"307.7\" y=\"174.5\" text-anchor=\"middle\">A</text><text class=\"lname\" x=\"35.2\" y=\"59.4\" text-anchor=\"middle\">B</text></svg></div>",
  "parts": [
   {
    "l": "Choose one:",
    "t": "mc",
    "c": [
     "12/5",
     "12/13",
     "5/13",
     "5/12"
    ],
    "a": 0
   }
  ],
  "e": [
   "tan <i>A</i> = (leg opposite <i>A</i>) ÷ (leg adjacent to <i>A</i>) = 5/12, so take the leg opposite <i>A</i> (side <i>BC</i>) as 5 and the leg adjacent to <i>A</i> (side <i>AC</i>) as 12.",
   "From angle <i>B</i>, the roles swap: the opposite leg is <i>AC</i> = 12 and the adjacent leg is <i>BC</i> = 5.",
   "tan <i>B</i> = 12/5 = <b>2.4</b>. In general, the tangents of the two acute angles of a right triangle are reciprocals of each other.",
   "(5/13 and 12/13 are sine and cosine values; they involve the hypotenuse 13, which tangent never uses.)"
  ]
 },
 {
  "s": "9.4 Tangent Ratio",
  "p": "A flagpole stands on a concrete platform that is 2 m tall. At a time when the Sun's angle of elevation is 52°, the pole and platform together cast a shadow 14.5 m long on level ground. How tall is the flagpole itself (not counting the platform)? Round to the nearest tenth.",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"shadow triangle with 52 degree sun angle\"><polygon class=\"face\" points=\"106.7,196.0 233.3,196.0 233.3,34.0\"/><line class=\"ln-main\" x1=\"106.7\" y1=\"196.0\" x2=\"233.3\" y2=\"196.0\"/><line class=\"ln-main\" x1=\"233.3\" y1=\"196.0\" x2=\"233.3\" y2=\"34.0\"/><line class=\"ln-main\" x1=\"233.3\" y1=\"34.0\" x2=\"106.7\" y2=\"196.0\"/><path class=\"rmark\" d=\"M233.3,184.0 L221.3,184.0 L221.3,196.0\"/><path class=\"arc\" d=\"M130.7,196.0 A24,24 0 0 0 121.5,177.1\"/><text class=\"alab\" x=\"142.7\" y=\"183.5\" text-anchor=\"middle\">52°</text><text class=\"anum\" x=\"170.0\" y=\"221.0\" text-anchor=\"middle\">14.5 m</text><line class=\"ln-hid\" x1=\"223.3\" y1=\"178.5\" x2=\"243.3\" y2=\"178.5\"/><text class=\"anum\" x=\"247.3\" y=\"191.3\" text-anchor=\"start\">2 m</text><text class=\"anum\" x=\"247.3\" y=\"106.3\" text-anchor=\"start\">pole</text></svg></div>",
  "parts": [
   {
    "l": "Flagpole height (m) =",
    "t": "num",
    "a": 16.559154,
    "show": "16.6"
   }
  ],
  "e": [
   "Picture a right triangle: the horizontal leg is the shadow (14.5 m), the vertical leg is the total height (platform + pole), and the angle at the end of the shadow is the Sun's angle of elevation, 52°.",
   "The vertical leg is <i>opposite</i> the 52° angle and the shadow is <i>adjacent</i>, so use tangent: tan 52° = total ÷ 14.5.",
   "Total = 14.5 · tan 52° ≈ 14.5 · 1.2799 ≈ 18.56 m.",
   "Flagpole = 18.56 − 2 ≈ <b>16.6 m</b>."
  ]
 },
 {
  "s": "9.4 Tangent Ratio",
  "p": "A wheelchair ramp must rise 30 inches to reach a porch. The ramp makes an angle of 4.8° with the ground. What is the <b>horizontal distance</b> from the start of the ramp to the porch, in <b>feet</b>? Round to the nearest tenth.",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"ramp rising 30 inches at 4.8 degrees (not to scale)\"><polygon class=\"face\" points=\"46.0,144.8 294.0,144.8 294.0,85.2\"/><line class=\"ln-main\" x1=\"46.0\" y1=\"144.8\" x2=\"294.0\" y2=\"144.8\"/><line class=\"ln-main\" x1=\"294.0\" y1=\"144.8\" x2=\"294.0\" y2=\"85.2\"/><line class=\"ln-main\" x1=\"294.0\" y1=\"85.2\" x2=\"46.0\" y2=\"144.8\"/><path class=\"rmark\" d=\"M294.0,132.8 L282.0,132.8 L282.0,144.8\"/><path class=\"arc\" d=\"M70.0,144.8 A24,24 0 0 0 69.3,139.2\"/><text class=\"alab\" x=\"85.7\" y=\"145.1\" text-anchor=\"middle\">4.8°</text><text class=\"anum\" x=\"170.0\" y=\"169.8\" text-anchor=\"middle\">? ft</text><text class=\"anum\" x=\"315.0\" y=\"119.0\" text-anchor=\"middle\">30 in</text><text class=\"tick\" x=\"170.0\" y=\"222.0\" text-anchor=\"middle\">not drawn to scale</text></svg></div>",
  "parts": [
   {
    "l": "Horizontal distance (ft) =",
    "t": "num",
    "a": 29.771706,
    "show": "29.8"
   }
  ],
  "e": [
   "Sketch a right triangle: the rise (30 in) is the leg opposite the 4.8° angle, and the horizontal distance is the leg adjacent to it.",
   "Convert to feet first: 30 in ÷ 12 = 2.5 ft.",
   "tan 4.8° = 2.5 ÷ <i>x</i>, so <i>x</i> = 2.5 ÷ tan 4.8°.",
   "<i>x</i> ≈ 2.5 ÷ 0.08397 ≈ <b>29.8 ft</b>."
  ]
 },
 {
  "s": "9.4 Tangent Ratio",
  "p": "From a point on level ground, the angle of elevation to the top of a tower is 35°. After walking 40 ft directly toward the tower, the angle of elevation is 50°. How tall is the tower? Round to the nearest tenth. (Ignore the height of the observer.)",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"tower seen from two points, angles of elevation 35 and 50 degrees\"><line class=\"ln-main\" x1=\"54.3\" y1=\"196.0\" x2=\"285.7\" y2=\"196.0\"/><line class=\"ln-main\" x1=\"285.7\" y1=\"196.0\" x2=\"285.7\" y2=\"34.0\"/><line class=\"ln-hid\" x1=\"54.3\" y1=\"196.0\" x2=\"285.7\" y2=\"34.0\"/><line class=\"ln-hid\" x1=\"149.7\" y1=\"196.0\" x2=\"285.7\" y2=\"34.0\"/><path class=\"rmark\" d=\"M275.7,196.0 L275.7,186.0 L285.7,186.0\"/><path class=\"arc\" d=\"M88.3,196.0 A34,34 0 0 0 82.2,176.5\"/><text class=\"alab\" x=\"103.9\" y=\"185.4\" text-anchor=\"middle\">35°</text><path class=\"arc\" d=\"M171.7,196.0 A22,22 0 0 0 163.9,179.1\"/><text class=\"alab\" x=\"186.0\" y=\"184.1\" text-anchor=\"middle\">50°</text><text class=\"anum\" x=\"102.0\" y=\"216.0\" text-anchor=\"middle\">40 ft</text><text class=\"anum\" x=\"301.7\" y=\"115.0\" text-anchor=\"start\">h</text><text class=\"anum\" x=\"54.3\" y=\"216.0\" text-anchor=\"middle\"></text></svg></div>",
  "parts": [
   {
    "l": "Tower height (ft) =",
    "t": "num",
    "a": 67.906138,
    "show": "67.9"
   }
  ],
  "e": [
   "Let <i>h</i> be the tower height. Let the first point be <i>far</i> from the tower's base and the second point be <i>near</i>. Then (far distance) − (near distance) = 40.",
   "From tan = opposite ÷ adjacent: far distance = <i>h</i> ÷ tan 35° and near distance = <i>h</i> ÷ tan 50°.",
   "So <i>h</i>/tan 35° − <i>h</i>/tan 50° = 40, or <i>h</i> · (1/tan 35° − 1/tan 50°) = 40.",
   "1/tan 35° ≈ 1.4281 and 1/tan 50° ≈ 0.8391, so <i>h</i> · 0.5890 = 40.",
   "<i>h</i> ≈ 40 ÷ 0.5890 ≈ <b>67.9 ft</b>. (Check: far ≈ 97.0 ft, near ≈ 57.0 ft, difference ≈ 40.0 ✓.)"
  ]
 },
 {
  "s": "9.5 Sine and Cosine",
  "p": "A 20-ft ladder leans against a vertical wall and makes a 72° angle with the level ground. How high up the wall does the ladder reach, and how far is the foot of the ladder from the wall? Round each answer to the nearest tenth.",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"20 foot ladder against a wall at 72 degrees\"><polygon class=\"face\" points=\"143.7,196.0 196.3,196.0 143.7,34.0\"/><line class=\"ln-main\" x1=\"143.7\" y1=\"196.0\" x2=\"196.3\" y2=\"196.0\"/><line class=\"ln-main\" x1=\"196.3\" y1=\"196.0\" x2=\"143.7\" y2=\"34.0\"/><line class=\"ln-main\" x1=\"143.7\" y1=\"34.0\" x2=\"143.7\" y2=\"196.0\"/><path class=\"rmark\" d=\"M155.7,196.0 L155.7,184.0 L143.7,184.0\"/><path class=\"arc\" d=\"M188.9,173.2 A24,24 0 0 0 172.3,196.0\"/><text class=\"alab\" x=\"164.0\" y=\"177.5\" text-anchor=\"middle\">72°</text><text class=\"anum\" x=\"170.0\" y=\"221.0\" text-anchor=\"middle\">? ft</text><text class=\"anum\" x=\"122.7\" y=\"119.0\" text-anchor=\"middle\">? ft</text><text class=\"anum\" x=\"190.0\" y=\"112.5\" text-anchor=\"middle\">20 ft</text></svg></div>",
  "parts": [
   {
    "l": "Height on wall (ft) =",
    "t": "num",
    "a": 19.02113,
    "show": "19.0"
   },
   {
    "l": "Distance from wall (ft) =",
    "t": "num",
    "a": 6.18034,
    "show": "6.2"
   }
  ],
  "e": [
   "The ladder is the hypotenuse (20 ft). The 72° angle is at the ground, so the height on the wall is the leg <i>opposite</i> 72° and the distance from the wall is the leg <i>adjacent</i> to 72°.",
   "Height: sin 72° = height ÷ 20, so height = 20 · sin 72° ≈ 20 · 0.9511 ≈ <b>19.0 ft</b>.",
   "Distance: cos 72° = distance ÷ 20, so distance = 20 · cos 72° ≈ 20 · 0.3090 ≈ <b>6.2 ft</b>.",
   "Check: 19.0² + 6.2² ≈ 400 ≈ 400 = 20² ✓."
  ]
 },
 {
  "s": "9.5 Sine and Cosine",
  "p": "Marcus stands 85 ft from the base of a building on level ground. His eyes are 5.5 ft above the ground, and the angle of elevation from his eyes to the top of the building is 38°. Find the height of the building. Round to the nearest tenth.",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"angle of elevation of 38 degrees to a building\"><polygon class=\"face\" points=\"66.3,196.0 273.7,196.0 273.7,34.0\"/><line class=\"ln-main\" x1=\"66.3\" y1=\"196.0\" x2=\"273.7\" y2=\"196.0\"/><line class=\"ln-main\" x1=\"273.7\" y1=\"196.0\" x2=\"273.7\" y2=\"34.0\"/><line class=\"ln-main\" x1=\"273.7\" y1=\"34.0\" x2=\"66.3\" y2=\"196.0\"/><path class=\"rmark\" d=\"M273.7,184.0 L261.7,184.0 L261.7,196.0\"/><path class=\"arc\" d=\"M90.3,196.0 A24,24 0 0 0 85.2,181.2\"/><text class=\"alab\" x=\"104.1\" y=\"188.0\" text-anchor=\"middle\">38°</text><text class=\"anum\" x=\"170.0\" y=\"221.0\" text-anchor=\"middle\">85 ft</text><text class=\"anum\" x=\"294.7\" y=\"119.0\" text-anchor=\"middle\">above eye level</text><text class=\"anum\" x=\"60.3\" y=\"190.0\" text-anchor=\"end\">eye 5.5 ft</text></svg></div>",
  "parts": [
   {
    "l": "Building height (ft) =",
    "t": "num",
    "a": 71.909278,
    "show": "71.9"
   }
  ],
  "e": [
   "The horizontal distance (85 ft) is the leg <i>adjacent</i> to the 38° angle. The leg <i>opposite</i> the angle is the part of the building <b>above eye level</b>.",
   "tan 38° = (height above eye level) ÷ 85, so the part above eye level = 85 · tan 38° ≈ 85 · 0.7813 ≈ 66.41 ft.",
   "Add Marcus's eye height: 66.41 + 5.5 ≈ <b>71.9 ft</b>."
  ]
 },
 {
  "s": "9.5 Sine and Cosine",
  "p": "A lifeguard sits in a tower with her eyes 12 m above the water. She sees a swimmer at an angle of depression of 18°. How far is the swimmer from her eyes along the line of sight? Round to the nearest tenth.",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"angle of depression of 18 degrees\"><polygon class=\"face\" points=\"46.0,155.3 294.0,155.3 46.0,74.7\"/><line class=\"ln-main\" x1=\"46.0\" y1=\"155.3\" x2=\"294.0\" y2=\"155.3\"/><line class=\"ln-main\" x1=\"294.0\" y1=\"155.3\" x2=\"46.0\" y2=\"74.7\"/><line class=\"ln-main\" x1=\"46.0\" y1=\"74.7\" x2=\"46.0\" y2=\"155.3\"/><path class=\"rmark\" d=\"M58.0,155.3 L58.0,143.3 L46.0,143.3\"/><text class=\"anum\" x=\"25.0\" y=\"119.0\" text-anchor=\"middle\">12 m</text><text class=\"anum\" x=\"176.5\" y=\"99.0\" text-anchor=\"middle\">d</text><line class=\"ln-hid\" x1=\"46.0\" y1=\"74.7\" x2=\"314.0\" y2=\"74.7\"/><text class=\"tick\" x=\"314.0\" y=\"66.7\" text-anchor=\"end\">eye level</text><path class=\"arc\" d=\"M86.0,74.7 A40,40 0 0 1 84.0,87.1\"/><text class=\"alab\" x=\"107.2\" y=\"89.4\" text-anchor=\"middle\">18°</text></svg></div>",
  "parts": [
   {
    "l": "Line-of-sight distance (m) =",
    "t": "num",
    "a": 38.832816,
    "show": "38.8"
   }
  ],
  "e": [
   "The angle of depression is measured down from the horizontal. The horizontal line through her eyes is parallel to the water, so (alternate interior angles) the angle at the swimmer, between the water and the line of sight, is also 18°.",
   "In the right triangle, the 12 m height is the leg <i>opposite</i> the 18° angle and the line of sight is the hypotenuse.",
   "sin 18° = 12 ÷ <i>d</i>, so <i>d</i> = 12 ÷ sin 18° ≈ 12 ÷ 0.3090 ≈ <b>38.8 m</b>.",
   "(The swimmer's horizontal distance from the tower is 12 ÷ tan 18° ≈ 36.9 m.)"
  ]
 },
 {
  "s": "9.5 Sine and Cosine",
  "p": "Which expression is <b>equal to</b> sin 28°?",
  "svg": "",
  "parts": [
   {
    "l": "Choose one:",
    "t": "mc",
    "c": [
     "sin 62°",
     "tan 62°",
     "cos 28°",
     "cos 62°"
    ],
    "a": 3
   }
  ],
  "e": [
   "In a right triangle the two acute angles are complementary, and the side <i>opposite</i> one acute angle is <i>adjacent</i> to the other. So the sine of an acute angle equals the cosine of its complement: sin <i>x</i> = cos(90° − <i>x</i>).",
   "sin 28° = cos(90° − 28°) = <b>cos 62°</b>. Numerically both are ≈ 0.4695.",
   "The other choices: cos 28° ≈ 0.8829, tan 62° ≈ 1.8807, sin 62° ≈ 0.8829."
  ]
 },
 {
  "s": "9.6 Solving Right Triangles",
  "p": "A right triangle has legs of length 7 and 24. Find the measures of its two acute angles to the nearest tenth of a degree.",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"right triangle with legs 7 and 24\"><polygon class=\"face\" points=\"46.0,151.2 294.0,151.2 46.0,78.8\"/><line class=\"ln-main\" x1=\"46.0\" y1=\"151.2\" x2=\"294.0\" y2=\"151.2\"/><line class=\"ln-main\" x1=\"294.0\" y1=\"151.2\" x2=\"46.0\" y2=\"78.8\"/><line class=\"ln-main\" x1=\"46.0\" y1=\"78.8\" x2=\"46.0\" y2=\"151.2\"/><path class=\"rmark\" d=\"M58.0,151.2 L58.0,139.2 L46.0,139.2\"/><path class=\"arc\" d=\"M271.0,144.4 A24,24 0 0 0 270.0,151.2\"/><text class=\"alab\" x=\"254.4\" y=\"150.5\" text-anchor=\"middle\">?</text><path class=\"arc\" d=\"M46.0,102.8 A24,24 0 0 0 69.0,85.6\"/><text class=\"alab\" x=\"70.0\" y=\"115.8\" text-anchor=\"middle\">?</text><text class=\"anum\" x=\"170.0\" y=\"176.2\" text-anchor=\"middle\">24</text><text class=\"anum\" x=\"25.0\" y=\"119.0\" text-anchor=\"middle\">7</text></svg></div>",
  "parts": [
   {
    "l": "Smaller angle (°) =",
    "t": "num",
    "a": 16.260205,
    "show": "16.3"
   },
   {
    "l": "Larger angle (°) =",
    "t": "num",
    "a": 73.739795,
    "show": "73.7"
   }
  ],
  "e": [
   "The smaller angle is opposite the shorter leg (7) and adjacent to the longer leg (24), so use tangent: tan <i>A</i> = 7/24.",
   "<i>A</i> = tan⁻¹(7/24) ≈ <b>16.3°</b>.",
   "The acute angles add to 90°, so the larger angle = 90° − 16.3° = <b>73.7°</b>.",
   "Check: tan⁻¹(24/7) ≈ 73.7° ✓. (The hypotenuse is 25, so you could also use sin⁻¹(7/25).)"
  ]
 },
 {
  "s": "9.6 Solving Right Triangles",
  "p": "A 14-ft ramp rises 2.5 ft from the ground to the back of a truck. Find the angle the ramp makes with the ground. Round to the nearest tenth of a degree.",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"ramp 14 ft long rising 2.5 ft (not to scale)\"><polygon class=\"face\" points=\"46.0,152.2 294.0,152.2 294.0,77.8\"/><line class=\"ln-main\" x1=\"46.0\" y1=\"152.2\" x2=\"294.0\" y2=\"152.2\"/><line class=\"ln-main\" x1=\"294.0\" y1=\"152.2\" x2=\"294.0\" y2=\"77.8\"/><line class=\"ln-main\" x1=\"294.0\" y1=\"77.8\" x2=\"46.0\" y2=\"152.2\"/><path class=\"rmark\" d=\"M294.0,140.2 L282.0,140.2 L282.0,152.2\"/><path class=\"arc\" d=\"M70.0,152.2 A24,24 0 0 0 69.0,145.3\"/><text class=\"alab\" x=\"85.6\" y=\"151.4\" text-anchor=\"middle\">x</text><text class=\"anum\" x=\"164.0\" y=\"98.9\" text-anchor=\"middle\">14 ft</text><text class=\"anum\" x=\"315.0\" y=\"119.0\" text-anchor=\"middle\">2.5 ft</text><text class=\"tick\" x=\"170.0\" y=\"222.0\" text-anchor=\"middle\">not drawn to scale</text></svg></div>",
  "parts": [
   {
    "l": "Angle (°) =",
    "t": "num",
    "a": 10.286561,
    "show": "10.3"
   }
  ],
  "e": [
   "The ramp is the hypotenuse (14 ft). The rise (2.5 ft) is the leg <i>opposite</i> the angle <i>x</i> at the ground.",
   "Opposite and hypotenuse means sine: sin <i>x</i> = 2.5/14.",
   "<i>x</i> = sin⁻¹(2.5/14) = sin⁻¹(0.1786) ≈ <b>10.3°</b>.",
   "(Check with the horizontal run, √(14² − 2.5²) ≈ 13.77 ft: tan⁻¹(2.5/13.77) ≈ 10.3° ✓.)"
  ]
 },
 {
  "s": "9.6 Solving Right Triangles",
  "p": "Solve right triangle <i>ABC</i>, with the right angle at <i>C</i>, <i>a</i> = 11 (opposite <i>A</i>), and hypotenuse <i>c</i> = 19. Find <i>m∠A</i> to the nearest tenth of a degree and the length of side <i>b</i> to the nearest tenth.",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"right triangle ABC with a=11 and c=19\"><polygon class=\"face\" points=\"55.9,196.0 284.1,196.0 55.9,34.0\"/><line class=\"ln-main\" x1=\"55.9\" y1=\"196.0\" x2=\"284.1\" y2=\"196.0\"/><line class=\"ln-main\" x1=\"284.1\" y1=\"196.0\" x2=\"55.9\" y2=\"34.0\"/><line class=\"ln-main\" x1=\"55.9\" y1=\"34.0\" x2=\"55.9\" y2=\"196.0\"/><path class=\"rmark\" d=\"M67.9,196.0 L67.9,184.0 L55.9,184.0\"/><path class=\"arc\" d=\"M264.5,182.1 A24,24 0 0 0 260.1,196.0\"/><text class=\"alab\" x=\"246.0\" y=\"188.8\" text-anchor=\"middle\">?</text><text class=\"anum\" x=\"170.0\" y=\"221.0\" text-anchor=\"middle\">b</text><text class=\"anum\" x=\"34.9\" y=\"119.0\" text-anchor=\"middle\">11</text><text class=\"anum\" x=\"182.2\" y=\"101.9\" text-anchor=\"middle\">19</text><text class=\"lname\" x=\"44.5\" y=\"209.1\" text-anchor=\"middle\">C</text><text class=\"lname\" x=\"297.3\" y=\"205.7\" text-anchor=\"middle\">A</text><text class=\"lname\" x=\"47.9\" y=\"27.6\" text-anchor=\"middle\">B</text></svg></div>",
  "parts": [
   {
    "l": "m∠A (°) =",
    "t": "num",
    "a": 35.37654,
    "show": "35.4"
   },
   {
    "l": "b =",
    "t": "num",
    "a": 15.491933,
    "show": "15.5"
   }
  ],
  "e": [
   "Side <i>a</i> is opposite <i>A</i>, and <i>c</i> is the hypotenuse, so use sine: sin <i>A</i> = 11/19.",
   "<i>m∠A</i> = sin⁻¹(11/19) ≈ <b>35.4°</b>. (Then <i>m∠B</i> = 90° − 35.4° ≈ 54.6°.)",
   "Use the Pythagorean Theorem for <i>b</i>: <i>b</i>² = 19² − 11² = 361 − 121 = 240.",
   "<i>b</i> = √240 ≈ <b>15.5</b>.",
   "Check: <i>b</i> = 19 · cos 35.4° ≈ 15.5 ✓."
  ]
 },
 {
  "s": "9.6 Solving Right Triangles",
  "p": "A right triangle has legs of length 8 and 15. Let <i>x</i> be the acute angle <b>opposite</b> the leg of length 15. Which expression gives <i>m∠x</i>?",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"right triangle with legs 8 and 15 and angle x\"><polygon class=\"face\" points=\"126.8,196.0 213.2,196.0 126.8,34.0\"/><line class=\"ln-main\" x1=\"126.8\" y1=\"196.0\" x2=\"213.2\" y2=\"196.0\"/><line class=\"ln-main\" x1=\"213.2\" y1=\"196.0\" x2=\"126.8\" y2=\"34.0\"/><line class=\"ln-main\" x1=\"126.8\" y1=\"34.0\" x2=\"126.8\" y2=\"196.0\"/><path class=\"rmark\" d=\"M138.8,196.0 L138.8,184.0 L126.8,184.0\"/><path class=\"arc\" d=\"M201.9,174.8 A24,24 0 0 0 189.2,196.0\"/><text class=\"alab\" x=\"178.9\" y=\"180.4\" text-anchor=\"middle\">x</text><text class=\"anum\" x=\"170.0\" y=\"221.0\" text-anchor=\"middle\">8</text><text class=\"anum\" x=\"105.8\" y=\"119.0\" text-anchor=\"middle\">15</text></svg></div>",
  "parts": [
   {
    "l": "Choose one:",
    "t": "mc",
    "c": [
     "tan⁻¹(15/8)",
     "cos⁻¹(15/8)",
     "tan⁻¹(8/15)",
     "sin⁻¹(15/8)"
    ],
    "a": 0
   }
  ],
  "e": [
   "Angle <i>x</i> is opposite the leg 15 and adjacent to the leg 8. Opposite ÷ adjacent is the tangent ratio, so tan <i>x</i> = 15/8.",
   "Therefore <i>x</i> = tan⁻¹(15/8) ≈ 61.9°. (tan⁻¹(8/15) ≈ 28.1° is the <i>other</i> acute angle.)",
   "sin⁻¹(15/8) and cos⁻¹(15/8) are undefined: a sine or cosine can never be greater than 1 (a leg can't be longer than the hypotenuse)."
  ]
 },
 {
  "s": "9.7 Law of Sines and Cosines",
  "p": "In △<i>ABC</i>, <i>m∠A</i> = 48°, <i>m∠B</i> = 71°, and side <i>a</i> = 16 (opposite <i>A</i>). Find sides <i>b</i> and <i>c</i> to the nearest tenth.",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"triangle with angles 48 and 71 and side a = 16\"><polygon class=\"face\" points=\"69.2,196.0 270.8,196.0 215.0,34.0\"/><line class=\"ln-main\" x1=\"69.2\" y1=\"196.0\" x2=\"270.8\" y2=\"196.0\"/><line class=\"ln-main\" x1=\"270.8\" y1=\"196.0\" x2=\"215.0\" y2=\"34.0\"/><line class=\"ln-main\" x1=\"215.0\" y1=\"34.0\" x2=\"69.2\" y2=\"196.0\"/><path class=\"arc\" d=\"M93.2,196.0 A24,24 0 0 0 85.2,178.2\"/><text class=\"alab\" x=\"105.7\" y=\"184.7\" text-anchor=\"middle\">48°</text><path class=\"arc\" d=\"M263.0,173.3 A24,24 0 0 0 246.8,196.0\"/><text class=\"alab\" x=\"238.3\" y=\"177.8\" text-anchor=\"middle\">71°</text><text class=\"anum\" x=\"262.8\" y=\"112.2\" text-anchor=\"middle\">16</text><text class=\"anum\" x=\"126.5\" y=\"104.9\" text-anchor=\"middle\">b</text><text class=\"anum\" x=\"170.0\" y=\"221.0\" text-anchor=\"middle\">c</text><text class=\"lname\" x=\"56.5\" y=\"206.9\" text-anchor=\"middle\">A</text><text class=\"lname\" x=\"282.7\" y=\"208.5\" text-anchor=\"middle\">B</text><text class=\"lname\" x=\"218.8\" y=\"25.5\" text-anchor=\"middle\">C</text></svg></div>",
  "parts": [
   {
    "l": "b =",
    "t": "num",
    "a": 20.357132,
    "show": "20.4"
   },
   {
    "l": "c =",
    "t": "num",
    "a": 18.83067,
    "show": "18.8"
   }
  ],
  "e": [
   "You know two angles and a side opposite one of them (AAS), so use the Law of Sines: <i>a</i>/sin <i>A</i> = <i>b</i>/sin <i>B</i> = <i>c</i>/sin <i>C</i>.",
   "<i>b</i> = 16 · sin 71° ÷ sin 48° ≈ 16 · 0.9455 ÷ 0.7431 ≈ <b>20.4</b>.",
   "For <i>c</i> we need <i>C</i>: 180° − 48° − 71° = 61°.",
   "<i>c</i> = 16 · sin 61° ÷ sin 48° ≈ 16 · 0.8746 ÷ 0.7431 ≈ <b>18.8</b>."
  ]
 },
 {
  "s": "9.7 Law of Sines and Cosines",
  "p": "In △<i>ABC</i>, <i>a</i> = 9, <i>b</i> = 14, and the included angle <i>m∠C</i> = 52°. Find side <i>c</i> to the nearest tenth.",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"triangle with sides 9 and 14 and included angle 52 degrees\"><polygon class=\"face\" points=\"103.9,196.0 236.1,196.0 230.5,34.0\"/><line class=\"ln-main\" x1=\"103.9\" y1=\"196.0\" x2=\"236.1\" y2=\"196.0\"/><line class=\"ln-main\" x1=\"236.1\" y1=\"196.0\" x2=\"230.5\" y2=\"34.0\"/><line class=\"ln-main\" x1=\"230.5\" y1=\"34.0\" x2=\"103.9\" y2=\"196.0\"/><path class=\"arc\" d=\"M127.9,196.0 A24,24 0 0 0 118.7,177.1\"/><text class=\"alab\" x=\"139.9\" y=\"183.5\" text-anchor=\"middle\">52°</text><text class=\"anum\" x=\"170.0\" y=\"221.0\" text-anchor=\"middle\">9</text><text class=\"anum\" x=\"150.7\" y=\"106.1\" text-anchor=\"middle\">14</text><text class=\"anum\" x=\"254.3\" y=\"118.3\" text-anchor=\"middle\">c</text><text class=\"lname\" x=\"92.1\" y=\"208.4\" text-anchor=\"middle\">C</text><text class=\"lname\" x=\"245.1\" y=\"211.7\" text-anchor=\"middle\">B</text><text class=\"lname\" x=\"235.4\" y=\"25.9\" text-anchor=\"middle\">A</text></svg></div>",
  "parts": [
   {
    "l": "c =",
    "t": "num",
    "a": 11.038719,
    "show": "11.0"
   }
  ],
  "e": [
   "Two sides and the <b>included</b> angle are known (SAS), so use the Law of Cosines: <i>c</i>² = <i>a</i>² + <i>b</i>² − 2<i>ab</i> cos <i>C</i>.",
   "<i>c</i>² = 9² + 14² − 2(9)(14) cos 52° = 81 + 196 − 252 · 0.6157 ≈ 121.85.",
   "<i>c</i> = √121.85 ≈ <b>11.0</b>."
  ]
 },
 {
  "s": "9.7 Law of Sines and Cosines",
  "p": "A triangle has sides of length 7, 10, and 13. Find the measure of its <b>largest angle</b> to the nearest tenth of a degree.",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"triangle with sides 7, 10, 13\"><polygon class=\"face\" points=\"124.4,196.0 239.0,196.0 101.0,34.0\"/><line class=\"ln-main\" x1=\"124.4\" y1=\"196.0\" x2=\"239.0\" y2=\"196.0\"/><line class=\"ln-main\" x1=\"239.0\" y1=\"196.0\" x2=\"101.0\" y2=\"34.0\"/><line class=\"ln-main\" x1=\"101.0\" y1=\"34.0\" x2=\"124.4\" y2=\"196.0\"/><path class=\"arc\" d=\"M148.4,196.0 A24,24 0 0 0 121.0,172.2\"/><text class=\"alab\" x=\"150.6\" y=\"170.8\" text-anchor=\"middle\">?</text><text class=\"anum\" x=\"181.7\" y=\"221.0\" text-anchor=\"middle\">7</text><text class=\"anum\" x=\"186.0\" y=\"105.4\" text-anchor=\"middle\">13</text><text class=\"anum\" x=\"91.9\" y=\"122.0\" text-anchor=\"middle\">10</text><text class=\"lname\" x=\"117.5\" y=\"213.2\" text-anchor=\"middle\">C</text><text class=\"lname\" x=\"250.8\" y=\"208.6\" text-anchor=\"middle\">B</text><text class=\"lname\" x=\"94.8\" y=\"26.5\" text-anchor=\"middle\">A</text></svg></div>",
  "parts": [
   {
    "l": "Largest angle (°) =",
    "t": "num",
    "a": 98.213211,
    "show": "98.2"
   }
  ],
  "e": [
   "The largest angle is opposite the longest side (13). Three sides are known (SSS), so use the Law of Cosines solved for the angle: cos <i>C</i> = (<i>a</i>² + <i>b</i>² − <i>c</i>²) ÷ (2<i>ab</i>), with <i>c</i> = 13.",
   "cos <i>C</i> = (7² + 10² − 13²) ÷ (2 · 7 · 10) = (49 + 100 − 169) ÷ 140 = −20/140 ≈ −0.1429.",
   "<i>C</i> = cos⁻¹(−0.1429) ≈ <b>98.2°</b>.",
   "A negative cosine means an obtuse angle, which matches 7² + 10² = 149 &lt; 169 = 13²."
  ]
 },
 {
  "s": "9.7 Law of Sines and Cosines",
  "p": "Two boats leave the same dock at the same time. Boat A travels 12 km in a straight line. Boat B travels 9 km in a straight line, on a course that makes a 70° angle with Boat A's course. How far apart are the boats when they stop? Round to the nearest tenth.",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"two boats leave a dock\"><polygon class=\"face\" points=\"60.0,170.0 276.0,170.0 115.4,17.8\"/><line class=\"ln-main\" x1=\"60.0\" y1=\"170.0\" x2=\"276.0\" y2=\"170.0\"/><line class=\"ln-main\" x1=\"60.0\" y1=\"170.0\" x2=\"115.4\" y2=\"17.8\"/><line class=\"ln-hid\" x1=\"276.0\" y1=\"170.0\" x2=\"115.4\" y2=\"17.8\"/><path class=\"arc\" d=\"M90.0,170.0 A30,30 0 0 0 70.3,141.8\"/><text class=\"alab\" x=\"102.6\" y=\"145.2\" text-anchor=\"middle\">70°</text><text class=\"anum\" x=\"168.0\" y=\"190.0\" text-anchor=\"middle\">12 km</text><text class=\"anum\" x=\"69.7\" y=\"87.9\" text-anchor=\"middle\">9 km</text><text class=\"anum\" x=\"223.7\" y=\"93.9\" text-anchor=\"start\">?</text><text class=\"lname\" x=\"52.0\" y=\"186.0\" text-anchor=\"end\">Dock</text></svg></div>",
  "parts": [
   {
    "l": "Distance apart (km) =",
    "t": "num",
    "a": 12.293236,
    "show": "12.3"
   }
  ],
  "e": [
   "The dock and the two boats form a triangle. Two sides (12 km and 9 km) and the included angle (70°) are known, so use the Law of Cosines.",
   "<i>d</i>² = 12² + 9² − 2(12)(9) cos 70° = 144 + 81 − 216 · 0.3420 ≈ 151.12.",
   "<i>d</i> = √151.12 ≈ <b>12.3 km</b>."
  ]
 },
 {
  "s": "9.7 Law of Sines and Cosines",
  "p": "A triangular garden has two sides of length 13 ft and 20 ft with an included angle of 38°. Find the <b>area</b> of the garden to the nearest tenth of a square foot, and then the height of the garden measured to the 20-ft side.",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"triangle with sides 13 and 20 and included angle 38\"><polygon class=\"face\" points=\"46.0,164.6 294.0,164.6 173.0,65.4\"/><line class=\"ln-main\" x1=\"46.0\" y1=\"164.6\" x2=\"294.0\" y2=\"164.6\"/><line class=\"ln-main\" x1=\"294.0\" y1=\"164.6\" x2=\"173.0\" y2=\"65.4\"/><line class=\"ln-main\" x1=\"173.0\" y1=\"65.4\" x2=\"46.0\" y2=\"164.6\"/><path class=\"arc\" d=\"M70.0,164.6 A24,24 0 0 0 64.9,149.8\"/><text class=\"alab\" x=\"83.8\" y=\"156.6\" text-anchor=\"middle\">38°</text><text class=\"anum\" x=\"170.0\" y=\"189.6\" text-anchor=\"middle\">20 ft</text><text class=\"anum\" x=\"96.6\" y=\"102.5\" text-anchor=\"middle\">13 ft</text></svg></div>",
  "parts": [
   {
    "l": "Area (sq ft) =",
    "t": "num",
    "a": 80.035992,
    "show": "80.0"
   },
   {
    "l": "Height to the 20-ft side (ft) =",
    "t": "num",
    "a": 8.003599,
    "show": "8.0"
   }
  ],
  "e": [
   "For a triangle with two sides and the included angle, Area = ½ · <i>a</i> · <i>b</i> · sin <i>C</i>. (This comes from using <i>b</i> sin <i>C</i> as the height to side <i>a</i>.)",
   "Area = ½ · 13 · 20 · sin 38° = 130 · 0.6157 ≈ <b>80.0 ft²</b>.",
   "Area is also ½ · base · height. With the 20-ft side as the base: ½ · 20 · <i>h</i> = 80.04, so <i>h</i> = 160.07 ÷ 20 ≈ <b>8.0 ft</b>. (Also 13 · sin 38° ≈ 8.0 ✓.)"
  ]
 },
 {
  "s": "9.7 Law of Sines and Cosines",
  "p": "In △<i>ABC</i>, you know <i>a</i> = 8, <i>b</i> = 11, and the <b>included</b> angle <i>m∠C</i> = 65°. To find side <i>c</i>, which method should you use <b>first</b>?",
  "svg": "<div class=\"figwrap\"><svg class=\"fig\" viewBox=\"0 0 340 230\" width=\"340\" height=\"230\" xmlns=\"http://www.w3.org/2000/svg\" role=\"img\" aria-label=\"triangle with sides 8 and 11 and included angle 65 degrees\"><polygon class=\"face\" points=\"105.0,196.0 235.0,196.0 180.5,34.0\"/><line class=\"ln-main\" x1=\"105.0\" y1=\"196.0\" x2=\"235.0\" y2=\"196.0\"/><line class=\"ln-main\" x1=\"235.0\" y1=\"196.0\" x2=\"180.5\" y2=\"34.0\"/><line class=\"ln-main\" x1=\"180.5\" y1=\"34.0\" x2=\"105.0\" y2=\"196.0\"/><path class=\"arc\" d=\"M129.0,196.0 A24,24 0 0 0 115.1,174.2\"/><text class=\"alab\" x=\"138.7\" y=\"179.5\" text-anchor=\"middle\">65°</text><text class=\"anum\" x=\"170.0\" y=\"221.0\" text-anchor=\"middle\">8</text><text class=\"anum\" x=\"123.7\" y=\"110.1\" text-anchor=\"middle\">11</text><text class=\"anum\" x=\"227.7\" y=\"112.3\" text-anchor=\"middle\">c</text><text class=\"lname\" x=\"94.0\" y=\"209.7\" text-anchor=\"middle\">C</text><text class=\"lname\" x=\"245.5\" y=\"210.2\" text-anchor=\"middle\">B</text><text class=\"lname\" x=\"181.5\" y=\"25.0\" text-anchor=\"middle\">A</text></svg></div>",
  "parts": [
   {
    "l": "Choose one:",
    "t": "mc",
    "c": [
     "Law of Sines, using sin 65° ÷ <i>c</i>",
     "Pythagorean Theorem",
     "Law of Cosines",
     "Tangent ratio"
    ],
    "a": 2
   }
  ],
  "e": [
   "Choosing the right tool: the Law of Sines needs a known angle <i>and its opposite side</i> as a pair. Here the only known angle is <i>C</i>, but its opposite side <i>c</i> is exactly what we are trying to find, so no pair is known.",
   "The triangle is not stated to have a right angle, so the Pythagorean Theorem and the tangent ratio do not apply.",
   "Two sides and the included angle (SAS) is the classic case for the <b>Law of Cosines</b>: <i>c</i>² = 8² + 11² − 2(8)(11) cos 65°.",
   "(That gives <i>c</i> ≈ 10.5.)"
  ]
 }
];
