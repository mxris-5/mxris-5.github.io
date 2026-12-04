/* Mario's Universe — Maths Region 5: Shape & Space (Edexcel 1MA1: G1–G4, G7, G9, G12–G18, G24) */
(function () {
  const { ri, nz, pick, shuffle, fix, round, show, num, mc, V, register } = window.MUQ;
  const PI = Math.PI;
  const P = (x, y) => `(${show(x)}, ${show(y)})`;

  const angles = {
    id: 'angles', title: 'Angle Facts', grade: '2–4', spec: ['G1', 'G3', 'G6'],
    blurb: 'Straight lines, points, triangles, isosceles triangles and parallel lines.',
    videos: [V('FD9DVFBpCMI', '5 angle rules to know', ['an-line', 'an-point', 'an-tri', 'an-iso']), V('I5auyoXYoX0', 'Alternate, corresponding and co-interior angles', ['an-par', 'an-par-name'])],
    cards: [
      { title: 'The big five', lines: ['Straight line: 180°', 'Around a point: 360°', 'Triangle: 180°', 'Quadrilateral: 360°', 'Vertically opposite angles are equal.'] },
      { title: 'Isosceles triangles', lines: ['Two equal sides → two equal base angles.', 'Apex 40° → base angles (180 − 40) ÷ 2 = 70° each.'] },
      { title: 'Parallel lines', lines: ['Alternate angles (Z shape) are EQUAL.', 'Corresponding angles (F shape) are EQUAL.', 'Co-interior angles (C shape) ADD to 180°.'] },
      { title: 'Give reasons', lines: ['Exams want the rule named:', '"Angles on a straight line add to 180°"', '"Alternate angles are equal"'] }
    ],
    flash: [
      { f: 'Angles on a straight line add to', b: '180°' }, { f: 'Angles around a point add to', b: '360°' }, { f: 'Alternate angles are…', b: 'Equal (Z shape)' },
      { f: 'Co-interior angles…', b: 'Add to 180° (C shape)' }, { f: 'Corresponding angles are…', b: 'Equal (F shape)' }, { f: 'Isosceles triangle, apex 50°: base angles', b: '65° each' }
    ],
    gens: [
      { id: 'an-line', level: 1, make() { const a = ri(25, 155); return num(`Two angles sit on a straight line. One is ${a}°. Find the other, in degrees.`, 180 - a, [`Angles on a straight line add to 180°.`, `180 − ${a} = ${180 - a}°`]); } },
      { id: 'an-point', level: 1, make() { const a = ri(40, 120), b = ri(40, 120), c = ri(30, 100); const d = 360 - a - b - c; if (d < 15) return this.make();
        return num(`Four angles meet at a point. Three of them are ${a}°, ${b}° and ${c}°. Find the fourth, in degrees.`, d, [`Angles around a point add to 360°.`, `360 − ${a} − ${b} − ${c} = ${d}°`]); } },
      { id: 'an-tri', level: 1, make() { const a = ri(25, 100), b = ri(20, 150 - a); return num(`A triangle has angles of ${a}° and ${b}°. Find the third angle, in degrees.`, 180 - a - b, [`Angles in a triangle add to 180°.`, `180 − ${a} − ${b} = ${180 - a - b}°`]); } },
      { id: 'an-iso', level: 2, make() { if (Math.random() < .5) { const apex = 2 * ri(10, 70); return num(`An isosceles triangle has a top (apex) angle of ${apex}°. Find one of its base angles, in degrees.`, (180 - apex) / 2, [`The two base angles are equal.`, `(180 − ${apex}) ÷ 2 = ${(180 - apex) / 2}°`], { marks: 2 }); }
        const base = ri(30, 85); return num(`An isosceles triangle has two equal base angles of ${base}°. Find the third angle, in degrees.`, 180 - 2 * base, [`Both base angles are ${base}°.`, `180 − 2 × ${base} = ${180 - 2 * base}°`], { marks: 2 }); } },
      { id: 'an-par', level: 2, make() { const a = ri(35, 145), kind = pick(['alternate', 'corresponding', 'co-interior']); const ans = kind === 'co-interior' ? 180 - a : a;
        return num(`A line crosses two parallel lines. One angle is ${a}°. Find the ${kind} angle to it, in degrees.`, ans, [kind === 'co-interior' ? `Co-interior angles add to 180°.` : `${kind[0].toUpperCase() + kind.slice(1)} angles are equal.`, kind === 'co-interior' ? `180 − ${a} = ${ans}°` : `So it is ${a}°.`]); } },
      { id: 'an-par-name', level: 2, make() { const o = pick([['add up to 180°', 'Co-interior angles', ['Alternate angles', 'Corresponding angles', 'Vertically opposite angles']], ['make a Z shape and are equal', 'Alternate angles', ['Corresponding angles', 'Co-interior angles', 'Angles on a straight line']], ['make an F shape and are equal', 'Corresponding angles', ['Alternate angles', 'Co-interior angles', 'Angles at a point']]]);
        return mc(`On parallel lines, which angles ${o[0]}?`, o[1], o[2], [`Alternate (Z): equal.`, `Corresponding (F): equal.`, `Co-interior (C): add to 180°.`]); } },
      { id: 'an-alg', level: 3, make() { const p = ri(1, 3), q = ri(2, 4), r = ri(3, 6), s = p + q + r; if (180 % s) return this.make(); const x = 180 / s;
        return num(`The angles of a triangle are ${p === 1 ? '' : p}x, ${q}x and ${r}x. Find x.`, x, [`Angles in a triangle add to 180°.`, `${p}x + ${q}x + ${r}x = ${s}x = 180`, `x = 180 ÷ ${s} = ${x}`], { marks: 3 }); } }
    ]
  };

  const polygons = {
    id: 'polygons', title: 'Polygons & Quadrilaterals', grade: '2–4', spec: ['G4', 'G3'],
    blurb: 'Interior and exterior angles of polygons and properties of quadrilaterals.',
    videos: [V('qetSusATv2w', 'Regular polygons', ['pg-sum', 'pg-ext', 'pg-int', 'pg-sides']), V('mlG56WCfobI', 'Types of quadrilateral', ['pg-quad', 'pg-quadprop'])],
    cards: [
      { title: 'Interior angle sum', lines: ['(n − 2) × 180°', 'Pentagon: 3 × 180 = 540°', 'Hexagon: 4 × 180 = 720°'] },
      { title: 'Exterior angles', lines: ['Exterior angles always add to 360°.', 'Regular polygon: each = 360 ÷ n', 'Interior + exterior = 180°'] },
      { title: 'Number of sides', lines: ['Sides = 360 ÷ exterior angle.', 'Exterior 24° → 360 ÷ 24 = 15 sides'] },
      { title: 'Quadrilaterals', lines: ['Square, rectangle, rhombus, parallelogram: 2 pairs of parallel sides.', 'Trapezium: exactly 1 pair.', 'Kite: 2 pairs of equal adjacent sides, no parallel sides.'] }
    ],
    flash: [
      { f: 'Interior angle sum formula', b: '(n − 2) × 180°' }, { f: 'Exterior angles of any polygon add to', b: '360°' }, { f: 'Exterior angle of a regular hexagon', b: '60°' },
      { f: 'Interior angle of a regular hexagon', b: '120°' }, { f: 'Exactly one pair of parallel sides', b: 'Trapezium' }, { f: 'Angles in a quadrilateral add to', b: '360°' }
    ],
    gens: [
      { id: 'pg-sum', level: 1, make() { const n = ri(5, 12); const names = { 5: 'pentagon', 6: 'hexagon', 7: 'heptagon', 8: 'octagon', 9: 'nonagon', 10: 'decagon', 11: '11-sided polygon', 12: '12-sided polygon' };
        return num(`Work out the sum of the interior angles of a ${names[n]}, in degrees.`, (n - 2) * 180, [`A ${names[n]} has ${n} sides.`, `(${n} − 2) × 180 = ${(n - 2) * 180}°`]); } },
      { id: 'pg-ext', level: 2, make() { const n = pick([5, 6, 8, 9, 10, 12, 15, 18, 20]); return num(`Work out the size of each exterior angle of a regular polygon with ${n} sides, in degrees.`, 360 / n, [`Exterior angles add to 360°.`, `360 ÷ ${n} = ${360 / n}°`]); } },
      { id: 'pg-int', level: 2, make() { const n = pick([5, 6, 8, 9, 10, 12, 15, 18, 20]); return num(`Work out the size of each interior angle of a regular polygon with ${n} sides, in degrees.`, 180 - 360 / n, [`Exterior angle: 360 ÷ ${n} = ${360 / n}°`, `Interior = 180 − ${360 / n} = ${180 - 360 / n}°`], { marks: 2 }); } },
      { id: 'pg-sides', level: 3, make() { const n = pick([8, 9, 10, 12, 15, 18, 20, 24, 30, 36]); const ext = 360 / n; const asInt = Math.random() < .5;
        if (asInt) return num(`Each interior angle of a regular polygon is ${180 - ext}°. How many sides does it have?`, n, [`Exterior angle = 180 − ${180 - ext} = ${ext}°`, `Sides = 360 ÷ ${ext} = ${n}`], { marks: 2 });
        return num(`Each exterior angle of a regular polygon is ${ext}°. How many sides does it have?`, n, [`Sides = 360 ÷ exterior angle`, `360 ÷ ${ext} = ${n}`], { marks: 2 }); } },
      { id: 'pg-quad', level: 1, make() { const a = ri(60, 130), b = ri(60, 130), c = ri(50, 120); const d = 360 - a - b - c; if (d < 30 || d > 179) return this.make();
        return num(`A quadrilateral has angles ${a}°, ${b}° and ${c}°. Find the fourth angle, in degrees.`, d, [`Angles in a quadrilateral add to 360°.`, `360 − ${a} − ${b} − ${c} = ${d}°`]); } },
      { id: 'pg-quadprop', level: 2, make() { const o = pick([['has exactly one pair of parallel sides', 'Trapezium'], ['has four equal sides but its angles are not all 90°', 'Rhombus'], ['has two pairs of equal adjacent sides and no parallel sides', 'Kite'], ['has opposite sides parallel and equal, but no right angles and sides not all equal', 'Parallelogram'], ['has four right angles but not all sides equal', 'Rectangle']]);
        return mc(`Which quadrilateral ${o[0]}?`, o[1], shuffle(['Trapezium', 'Rhombus', 'Kite', 'Parallelogram', 'Rectangle', 'Square'].filter(x => x !== o[1])), [`Square: 4 equal sides, 4 right angles.`, `Rectangle: 4 right angles. Rhombus: 4 equal sides.`, `Parallelogram: 2 pairs parallel. Trapezium: 1 pair parallel. Kite: 2 pairs equal adjacent sides.`, `Answer: ${o[1]}`]); } }
    ]
  };

  const area = {
    id: 'area', title: 'Perimeter & Area', grade: '2–4', spec: ['G16', 'G14'],
    blurb: 'Rectangles, triangles, parallelograms, trapeziums and compound shapes.',
    videos: [V('tN95TLKpmVQ', 'Area of rectangles, parallelograms, triangles and trapeziums', ['ar-rect', 'ar-tri', 'ar-para', 'ar-trap']), V('EoMPwuBBYq8', 'Area of compound shapes', ['ar-compound', 'ar-perim'])],
    cards: [
      { title: 'Rectangle & parallelogram', lines: ['Rectangle: length × width', 'Parallelogram: base × PERPENDICULAR height', 'Not the slanted side!'] },
      { title: 'Triangle', lines: ['½ × base × perpendicular height', 'Base 10, height 6 → ½ × 10 × 6 = 30'] },
      { title: 'Trapezium', lines: ['½ × (a + b) × h', 'a and b are the parallel sides.', '½ × (5 + 9) × 4 = 28'] },
      { title: 'Compound shapes', lines: ['Split into rectangles (or triangles).', 'Or: big rectangle minus the missing piece.', 'Perimeter = distance all the way round.'] }
    ],
    flash: [
      { f: 'Area of a triangle', b: '½ × base × height' }, { f: 'Area of a trapezium', b: '½(a + b)h' }, { f: 'Area of a parallelogram', b: 'base × perpendicular height' },
      { f: 'Perimeter of a 5 by 3 rectangle', b: '16' }, { f: 'Units of area', b: 'Squared: cm², m²' }, { f: 'Triangle base 8, height 5: area', b: '20' }
    ],
    gens: [
      { id: 'ar-rect', level: 1, make() { const l = ri(3, 20), w = ri(2, 15); return num(`A rectangle is ${l} cm long and ${w} cm wide. Work out its area, in cm².`, l * w, [`Area = length × width`, `${l} × ${w} = ${l * w} cm²`]); } },
      { id: 'ar-perim', level: 1, make() { const l = ri(3, 25), w = ri(2, 18); return num(`A rectangle is ${l} m by ${w} m. Work out its perimeter, in m.`, 2 * (l + w), [`Perimeter = add all four sides.`, `${l} + ${w} + ${l} + ${w} = ${2 * (l + w)} m`]); } },
      { id: 'ar-tri', level: 1, make() { const b = ri(3, 20), h = ri(2, 16); return num(`A triangle has base ${b} cm and perpendicular height ${h} cm. Work out its area, in cm².`, b * h / 2, [`Area = ½ × base × height`, `½ × ${b} × ${h} = ${show(b * h / 2)} cm²`]); } },
      { id: 'ar-para', level: 2, make() { const b = ri(4, 18), h = ri(3, 12), s = h + ri(1, 5); return num(`A parallelogram has base ${b} cm, sloping side ${s} cm and perpendicular height ${h} cm. Work out its area, in cm².`, b * h, [`Area = base × perpendicular height (ignore the sloping side).`, `${b} × ${h} = ${b * h} cm²`]); } },
      { id: 'ar-trap', level: 2, make() { const a = ri(3, 12), b = a + ri(1, 10), h = ri(2, 12); return num(`A trapezium has parallel sides ${a} cm and ${b} cm, and height ${h} cm. Work out its area, in cm².`, (a + b) * h / 2, [`Area = ½(a + b)h`, `½ × (${a} + ${b}) × ${h} = ½ × ${a + b} × ${h} = ${show((a + b) * h / 2)} cm²`], { marks: 2 }); } },
      { id: 'ar-compound', level: 3, make() { const L = ri(8, 16), W = ri(6, 12), l = ri(2, L - 3), w = ri(2, W - 3); const A = L * W - l * w;
        return num(`An L-shaped room is a ${L} m by ${W} m rectangle with a ${l} m by ${w} m rectangle cut out of one corner. Work out the area of the room, in m².`, A, [`Big rectangle: ${L} × ${W} = ${L * W} m²`, `Missing piece: ${l} × ${w} = ${l * w} m²`, `${L * W} − ${l * w} = ${A} m²`], { marks: 3 }); } }
    ]
  };

  const circles = {
    id: 'circles', title: 'Circles, Arcs & Sectors', grade: '3–6', spec: ['G9', 'G17', 'G18'],
    blurb: 'Circumference, area, parts of a circle, arc lengths and sector areas.',
    videos: [V('X3ZyTM78ygk', 'Area and circumference of a circle', ['ci-circ', 'ci-area', 'ci-pi']), V('nDMpINuq1w0', 'Chords, segments, arcs and sectors', ['ci-parts']), V('Wcv0f5PpTv0', 'Area of a sector and arc length', ['ci-arc', 'ci-sector'])],
    cards: [
      { title: 'Circumference', lines: ['C = πd  (or 2πr)', 'd = 10 → C = 31.4 (1 dp)'] },
      { title: 'Area', lines: ['A = πr²', 'Square the RADIUS, not the diameter.', 'r = 6 → A = 36π = 113.1 (1 dp)'] },
      { title: 'Parts of a circle', lines: ['Chord: straight line edge to edge.', 'Arc: part of the circumference.', 'Sector: "pizza slice". Segment: cut off by a chord.', 'Tangent: touches the circle once.'] },
      { title: 'Arcs & sectors', lines: ['Fraction of the circle = angle ÷ 360', 'Arc = (θ/360) × 2πr', 'Sector = (θ/360) × πr²'] }
    ],
    flash: [
      { f: 'Circumference formula', b: 'πd (or 2πr)' }, { f: 'Area of a circle', b: 'πr²' }, { f: 'A "pizza slice" of a circle', b: 'Sector' },
      { f: 'Straight line joining two points on a circle', b: 'Chord' }, { f: 'Area of radius 5, in terms of π', b: '25π' }, { f: 'Sector angle 90° is what fraction of the circle?', b: '¼' }
    ],
    gens: [
      { id: 'ci-circ', level: 1, make() { const d = ri(3, 30), useR = Math.random() < .5; const C = round(PI * d, 1);
        return num(`A circle has ${useR && d % 2 === 0 ? `radius ${d / 2}` : `diameter ${d}`} cm. Work out its circumference to 1 decimal place, in cm.`, C, [`C = π × diameter${useR && d % 2 === 0 ? ` = π × ${d}` : ''}`, `π × ${d} = ${(PI * d).toFixed(4)}…`, `= ${C.toFixed(1)} cm (1 dp)`]); } },
      { id: 'ci-area', level: 2, make() { const r = ri(2, 15), useD = Math.random() < .4; const A = round(PI * r * r, 1);
        return num(`A circle has ${useD ? `diameter ${2 * r}` : `radius ${r}`} cm. Work out its area to 1 decimal place, in cm².`, A, [useD ? `Radius = ${2 * r} ÷ 2 = ${r} cm` : `Radius = ${r} cm`, `A = π × ${r}² = ${r * r}π = ${(PI * r * r).toFixed(4)}…`, `= ${A.toFixed(1)} cm²`], { marks: 2 }); } },
      { id: 'ci-pi', level: 2, make() { const r = ri(2, 12); const area = Math.random() < .5;
        return area ? mc(`Give the area of a circle with radius ${r} cm in terms of π.`, `${r * r}π cm²`, [`${2 * r}π cm²`, `${r}π cm²`, `${4 * r * r}π cm²`, `${r * r + 1}π cm²`], [`A = πr² = π × ${r}²`, `= ${r * r}π cm²`])
          : mc(`Give the circumference of a circle with radius ${r} cm in terms of π.`, `${2 * r}π cm`, [`${r * r}π cm`, `${r}π cm`, `${4 * r}π cm`, `${2 * r + 1}π cm`], [`C = 2πr = 2 × π × ${r}`, `= ${2 * r}π cm`]); } },
      { id: 'ci-parts', level: 1, make() { const o = pick([['A straight line from one point on the circumference to another', 'Chord'], ['Part of the circumference', 'Arc'], ['A region between two radii and an arc', 'Sector'], ['A region between a chord and an arc', 'Segment'], ['A straight line that touches the circle at exactly one point', 'Tangent'], ['A line from the centre to the circumference', 'Radius']]);
        return mc(`What is the name for this? ${o[0]}.`, o[1], shuffle(['Chord', 'Arc', 'Sector', 'Segment', 'Tangent', 'Radius', 'Diameter'].filter(x => x !== o[1])), [`${o[1]}: ${o[0].toLowerCase()}.`, `Sector = pizza slice. Segment = cut off by a chord.`]); } },
      { id: 'ci-arc', level: 3, make() { const r = ri(3, 15), t = pick([30, 40, 45, 60, 72, 80, 90, 120, 135, 150, 210, 240, 270]); const L = round(t / 360 * 2 * PI * r, 1);
        return num(`A sector has radius ${r} cm and angle ${t}°. Work out the arc length to 1 decimal place, in cm.`, L, [`Arc = (${t}/360) × 2π × ${r}`, `= ${(t / 360 * 2 * PI * r).toFixed(4)}…`, `= ${L.toFixed(1)} cm`], { marks: 2 }); } },
      { id: 'ci-sector', level: 3, make() { const r = ri(3, 15), t = pick([30, 40, 45, 60, 72, 80, 90, 120, 135, 150, 210, 240, 270]); const A = round(t / 360 * PI * r * r, 1);
        return num(`A sector has radius ${r} cm and angle ${t}°. Work out its area to 1 decimal place, in cm².`, A, [`Sector = (${t}/360) × π × ${r}²`, `= ${(t / 360 * PI * r * r).toFixed(4)}…`, `= ${A.toFixed(1)} cm²`], { marks: 2 }); } }
    ]
  };

  const volume = {
    id: 'volume', title: '3D Shapes, Volume & Surface Area', grade: '3–6', spec: ['G12', 'G13', 'G16', 'G17'],
    blurb: 'Faces, edges, vertices, plans and elevations, volume and surface area.',
    videos: [V('lEijwy3lrZ8', 'The 3D shapes you need — faces, edges, vertices', ['vo-fev', 'vo-plan']), V('J3MyJmgypUc', 'Volume of cubes and cuboids', ['vo-cuboid', 'vo-sa']), V('_QdIzOVcjNI', 'Volume of cylinders and prisms', ['vo-prism', 'vo-cyl']), V('65mjinHtNCs', 'Volume of spheres', ['vo-sphere'])],
    cards: [
      { title: 'Faces, edges, vertices', lines: ['Cuboid: 6 faces, 12 edges, 8 vertices.', 'Triangular prism: 5 F, 9 E, 6 V.', 'Square-based pyramid: 5 F, 8 E, 5 V.'] },
      { title: 'Prisms', lines: ['Volume = area of cross-section × length.', 'Cuboid: l × w × h', 'Cylinder: πr² × h'] },
      { title: 'Surface area', lines: ['Add the areas of every face.', 'Cuboid: 2(lw + lh + wh)'] },
      { title: 'Spheres, cones, pyramids', lines: ['Sphere: 4/3 πr³ (given in the exam)', 'Cone: 1/3 πr²h', 'Pyramid: 1/3 × base area × height'] },
      { title: 'Plans & elevations', lines: ['Plan: view from above.', 'Front elevation: from the front. Side elevation: from the side.'] }
    ],
    flash: [
      { f: 'Volume of a prism', b: 'Cross-section area × length' }, { f: 'Volume of a cylinder', b: 'πr²h' }, { f: 'Edges on a cuboid', b: '12' },
      { f: 'Plan view means…', b: 'Looking from above' }, { f: 'Volume of a cone', b: '⅓πr²h' }, { f: 'Units of volume', b: 'Cubed: cm³, m³' }
    ],
    gens: [
      { id: 'vo-fev', level: 1, make() { const sh = pick([['cuboid', 6, 12, 8], ['triangular prism', 5, 9, 6], ['square-based pyramid', 5, 8, 5], ['tetrahedron (triangular-based pyramid)', 4, 6, 4], ['pentagonal prism', 7, 15, 10]]); const k = pick([['faces', 1], ['edges', 2], ['vertices', 3]]);
        return num(`How many ${k[0]} does a ${sh[0]} have?`, sh[k[1]], [`${sh[0][0].toUpperCase() + sh[0].slice(1)}: ${sh[1]} faces, ${sh[2]} edges, ${sh[3]} vertices.`]); } },
      { id: 'vo-plan', level: 2, make() { const o = pick([['plan (view from above) of a cylinder standing on its end', 'Circle', ['Rectangle', 'Triangle', 'Square']], ['front elevation of a cylinder standing on its end', 'Rectangle', ['Circle', 'Triangle', 'Square']], ['plan (view from above) of a cone standing on its base', 'Circle with a dot in the centre', ['Triangle', 'Rectangle', 'Square']], ['front elevation of a cone standing on its base', 'Triangle', ['Circle', 'Rectangle', 'Square']], ['plan (view from above) of a square-based pyramid', 'Square with its diagonals drawn', ['Triangle', 'Circle', 'Rectangle']]]);
        return mc(`What shape is the ${o[0]}?`, o[1], o[2], [`Plan = from above. Elevation = from the front or side.`, `Answer: ${o[1]}`]); } },
      { id: 'vo-cuboid', level: 1, make() { const l = ri(2, 15), w = ri(2, 10), h = ri(2, 10); return num(`A cuboid measures ${l} cm by ${w} cm by ${h} cm. Work out its volume, in cm³.`, l * w * h, [`Volume = l × w × h`, `${l} × ${w} × ${h} = ${l * w * h} cm³`]); } },
      { id: 'vo-sa', level: 2, make() { const l = ri(2, 12), w = ri(2, 10), h = ri(2, 10); const S = 2 * (l * w + l * h + w * h);
        return num(`A cuboid measures ${l} cm by ${w} cm by ${h} cm. Work out its total surface area, in cm².`, S, [`Three pairs of faces: ${l}×${w} = ${l * w}, ${l}×${h} = ${l * h}, ${w}×${h} = ${w * h}`, `2 × (${l * w} + ${l * h} + ${w * h}) = ${S} cm²`], { marks: 3 }); } },
      { id: 'vo-prism', level: 2, make() { const b = ri(3, 12), h = ri(2, 10), L = ri(4, 20); return num(`A triangular prism has a triangular end with base ${b} cm and height ${h} cm. The prism is ${L} cm long. Work out its volume, in cm³.`, b * h / 2 * L, [`Cross-section: ½ × ${b} × ${h} = ${show(b * h / 2)} cm²`, `× length: ${show(b * h / 2)} × ${L} = ${show(b * h / 2 * L)} cm³`], { marks: 2 }); } },
      { id: 'vo-cyl', level: 2, make() { const r = ri(2, 10), h = ri(3, 20); const V2 = round(PI * r * r * h, 1);
        return num(`A cylinder has radius ${r} cm and height ${h} cm. Work out its volume to 1 decimal place, in cm³.`, V2, [`V = πr²h = π × ${r}² × ${h}`, `= ${r * r * h}π = ${(PI * r * r * h).toFixed(4)}…`, `= ${V2.toFixed(1)} cm³`], { marks: 2 }); } },
      { id: 'vo-sphere', level: 3, make() { if (Math.random() < .5) { const r = pick([3, 6]); const k = 4 * r * r * r / 3;
          return mc(`Find the volume of a sphere with radius ${r} cm, in terms of π. (V = 4/3 πr³)`, `${k}π cm³`, [`${4 * r * r}π cm³`, `${r * r * r}π cm³`, `${k * 3}π cm³`, `${k / 2}π cm³`], [`r³ = ${r * r * r}`, `4/3 × ${r * r * r} = ${k}`, `V = ${k}π cm³`], { marks: 2 }); }
        const r = ri(2, 6), h = pick([3, 6, 9, 12]); const k = r * r * h / 3;
        return mc(`Find the volume of a cone with radius ${r} cm and height ${h} cm, in terms of π. (V = 1/3 πr²h)`, `${k}π cm³`, [`${r * r * h}π cm³`, `${r * h / 3}π cm³`, `${2 * k}π cm³`, `${k + r}π cm³`], [`r²h = ${r * r} × ${h} = ${r * r * h}`, `⅓ × ${r * r * h} = ${k}`, `V = ${k}π cm³`], { marks: 2 }); } }
    ]
  };

  const transform = {
    id: 'transform', title: 'Transformations', grade: '3–5', spec: ['G7', 'G24'],
    blurb: 'Reflections, rotations, translations, enlargements and symmetry.',
    videos: [V('jVObqHDVOdQ', 'Lines of symmetry', ['tr-sym'])],
    cards: [
      { title: 'Reflection', lines: ['In the y-axis: (x, y) → (−x, y)', 'In the x-axis: (x, y) → (x, −y)', 'In y = x: (x, y) → (y, x)', 'Describe with: the mirror line.'] },
      { title: 'Rotation', lines: ['180° about (0, 0): (x, y) → (−x, −y)', '90° clockwise about (0, 0): (x, y) → (y, −x)', 'Describe with: angle, direction, centre.'] },
      { title: 'Translation', lines: ['Moves every point the same way.', 'Vector (a over b): a right, b up.', 'Describe with: the column vector.'] },
      { title: 'Enlargement', lines: ['Scale factor 2 from (0, 0): (x, y) → (2x, 2y)', 'Describe with: scale factor and centre.', 'Shape stays similar (same angles).'] }
    ],
    flash: [
      { f: 'Describe a rotation: 3 things', b: 'Angle, direction, centre' }, { f: 'Describe an enlargement: 2 things', b: 'Scale factor, centre' }, { f: 'Reflect (4, 1) in the y-axis', b: '(−4, 1)' },
      { f: 'Rotate (2, 3) by 180° about (0, 0)', b: '(−2, −3)' }, { f: 'Lines of symmetry in a regular hexagon', b: '6' }, { f: 'Translate (1, 2) by (3 over −1)', b: '(4, 1)' }
    ],
    gens: [
      { id: 'tr-sym', level: 1, make() { const n = ri(3, 10), kind = pick(['lines of symmetry', 'order of rotational symmetry']); return num(`What is the ${kind === 'lines of symmetry' ? 'number of lines of symmetry' : 'order of rotational symmetry'} of a regular polygon with ${n} sides?`, n, [`A regular polygon with n sides has n lines of symmetry and rotational symmetry of order n.`, `Answer: ${n}`]); } },
      { id: 'tr-reflect', level: 1, make() { const x = nz(-7, 7), y = nz(-7, 7); if (Math.abs(x) === Math.abs(y)) return this.make(); const k = pick(['y-axis', 'x-axis', 'line y = x']); const ans = k === 'y-axis' ? P(-x, y) : k === 'x-axis' ? P(x, -y) : P(y, x);
        return mc(`The point ${P(x, y)} is reflected in the ${k}. Where does it end up?`, ans, [P(-x, y), P(x, -y), P(y, x), P(-x, -y), P(-y, -x)], [k === 'y-axis' ? `Reflecting in the y-axis flips the x-coordinate.` : k === 'x-axis' ? `Reflecting in the x-axis flips the y-coordinate.` : `Reflecting in y = x swaps the coordinates.`, `${P(x, y)} → ${ans}`]); } },
      { id: 'tr-rotate', level: 2, make() { const x = nz(-6, 6), y = nz(-6, 6); if (Math.abs(x) === Math.abs(y)) return this.make(); const k = pick(['180°', '90° clockwise', '90° anticlockwise']); const ans = k === '180°' ? P(-x, -y) : k === '90° clockwise' ? P(y, -x) : P(-y, x);
        return mc(`The point ${P(x, y)} is rotated ${k} about the origin. Where does it end up?`, ans, [P(-x, -y), P(y, -x), P(-y, x), P(-x, y), P(x, -y)], [k === '180°' ? `180° about the origin: (x, y) → (−x, −y)` : k === '90° clockwise' ? `90° clockwise about the origin: (x, y) → (y, −x)` : `90° anticlockwise about the origin: (x, y) → (−y, x)`, `${P(x, y)} → ${ans}`]); } },
      { id: 'tr-translate', level: 1, make() { const x = nz(-6, 6), y = nz(-6, 6), a = nz(-5, 5), b = nz(-5, 5);
        return mc(`The point ${P(x, y)} is translated by the vector (${show(a)} over ${show(b)}) — that's ${Math.abs(a)} ${a > 0 ? 'right' : 'left'} and ${Math.abs(b)} ${b > 0 ? 'up' : 'down'}. Where does it end up?`, P(x + a, y + b), [P(x + b, y + a), P(x - a, y - b), P(x + a, y - b), P(x - a, y + b)], [`Add the top number to x: ${show(x)} + ${br2(a)} = ${show(x + a)}`, `Add the bottom number to y: ${show(y)} + ${br2(b)} = ${show(y + b)}`]); } },
      { id: 'tr-enlarge', level: 2, make() { const x = nz(-5, 5), y = nz(-5, 5), k = pick([2, 3, 0.5, 4]); if (k === 0.5 && (x % 2 || y % 2)) return this.make();
        return mc(`The point ${P(x, y)} is enlarged by scale factor ${show(k)}, centre (0, 0). Where does it end up?`, P(fix(k * x), fix(k * y)), [P(x + k, y + k), P(fix(k * x), y), P(fix(x / k), fix(y / k)), P(fix(k * y), fix(k * x)), P(x, fix(k * y)), P(fix(k * x + 1), fix(k * y))], [`Centre (0, 0): multiply both coordinates by ${show(k)}.`, `${P(x, y)} → ${P(fix(k * x), fix(k * y))}`]); } },
      { id: 'tr-describe', level: 3, make() { const o = pick([['a rotation', 'Angle, direction and centre of rotation', ['Angle and direction only', 'Mirror line', 'Scale factor and centre']], ['an enlargement', 'Scale factor and centre of enlargement', ['Scale factor only', 'Angle and centre', 'Column vector']], ['a translation', 'The column vector', ['The mirror line', 'Angle and centre', 'Scale factor']], ['a reflection', 'The equation of the mirror line', ['The column vector', 'Angle and direction', 'Scale factor']]]);
        return mc(`To fully describe ${o[0]}, what must you state?`, o[1], o[2], [`Missing any part loses marks.`, `${o[0][0].toUpperCase() + o[0].slice(1)}: ${o[1].toLowerCase()}.`], { marks: 3 }); } }
    ]
  };
  const br2 = (n) => (n < 0 ? `(${show(n)})` : show(n));

  const loci = {
    id: 'loci', title: 'Constructions & Loci', grade: '4–5', spec: ['G2'],
    blurb: 'Perpendicular bisectors, angle bisectors and loci.',
    videos: [],
    cards: [
      { title: 'Perpendicular bisector', lines: ['Cuts a line in half at 90°.', 'Compass more than half the line; arcs from both ends.', 'Join where the arcs cross.', 'Locus: equidistant from two POINTS.'] },
      { title: 'Angle bisector', lines: ['Cuts an angle in half.', 'Arc from the corner, then arcs from where it crosses each arm.', 'Locus: equidistant from two LINES.'] },
      { title: 'Distance from a point', lines: ['Points exactly 3 cm from A: a circle, radius 3 cm.', 'Within 3 cm: inside the circle.'] },
      { title: 'Distance from a line segment', lines: ['A "racetrack" shape: two straight sides and two semicircle ends.', 'Shortest distance from a point to a line is the perpendicular.'] }
    ],
    flash: [
      { f: 'Locus equidistant from two points', b: 'Perpendicular bisector' }, { f: 'Locus equidistant from two lines', b: 'Angle bisector' }, { f: 'Locus 4 cm from a point', b: 'Circle of radius 4 cm' },
      { f: 'Locus a fixed distance from a line segment', b: 'Racetrack (stadium) shape' }, { f: 'Shortest distance from a point to a line', b: 'Along the perpendicular' }, { f: 'Constructions: never rub out…', b: 'Your construction arcs' }
    ],
    gens: [
      { id: 'lo-two-points', level: 1, make() { return mc(`Which construction gives all the points that are the same distance from two points A and B?`, 'The perpendicular bisector of AB', ['The angle bisector', 'A circle centred on A', 'A line parallel to AB'], [`Equidistant from two POINTS → perpendicular bisector.`, `Equidistant from two LINES → angle bisector.`]); } },
      { id: 'lo-two-lines', level: 1, make() { return mc(`Which construction gives all the points that are the same distance from two lines that meet at a corner?`, 'The angle bisector', ['The perpendicular bisector', 'A circle centred on the corner', 'A line parallel to one of the lines'], [`Equidistant from two LINES → angle bisector.`]); } },
      { id: 'lo-circle', level: 2, make() { const r = ri(2, 9), inside = Math.random() < .5; return mc(`Describe the locus of points ${inside ? 'less than' : 'exactly'} ${r} cm from a point P.`, inside ? `The region inside a circle, centre P, radius ${r} cm` : `A circle, centre P, radius ${r} cm`, [inside ? `A circle, centre P, radius ${r} cm` : `The region inside a circle, centre P, radius ${r} cm`, `A square of side ${r} cm around P`, `A circle, centre P, radius ${2 * r} cm`, `A straight line ${r} cm from P`], [`A fixed distance from a point is a circle.`, inside ? `"Less than" means everything inside it.` : `"Exactly" means just the circle itself.`]); } },
      { id: 'lo-segment', level: 2, make() { const r = ri(2, 6); return mc(`What shape is the locus of points exactly ${r} cm from a line segment AB?`, 'Two parallel lines joined by two semicircles (a racetrack)', ['A circle', 'Two parallel lines only', 'A rectangle with square corners'], [`Along the sides: parallel lines ${r} cm away.`, `At each end: a semicircle of radius ${r} cm around A and B.`, `Together: a racetrack shape. Square corners would be wrong.`]); } },
      { id: 'lo-steps', level: 3, make() { return mc(`When constructing a perpendicular bisector of AB, how wide should you open your compasses?`, 'More than half the length of AB, the same for both arcs', ['Exactly the length of AB', 'Less than half the length of AB', 'Any width, different for each arc'], [`Open the compasses to more than half of AB.`, `Draw arcs from A and B with the SAME width.`, `Join the two crossing points. Leave the arcs visible — they earn the marks.`], { marks: 2 }); } }
    ]
  };

  const bearings = {
    id: 'bearings', title: 'Bearings & Scale', grade: '4–5', spec: ['G15'],
    blurb: 'Three-figure bearings, compass directions and back bearings.',
    videos: [V('pm8i-thxvCo', 'What are bearings?')],
    cards: [
      { title: 'The three rules', lines: ['1. Measure from NORTH.', '2. Go CLOCKWISE.', '3. Use THREE figures: 45° → 045°'] },
      { title: 'Compass bearings', lines: ['N = 000°  E = 090°', 'S = 180°  W = 270°', 'NE = 045°  SE = 135°  SW = 225°  NW = 315°'] },
      { title: '"From" is key', lines: ['"The bearing of B from A": stand at A, face north, turn clockwise to B.'] },
      { title: 'Back bearings', lines: ['Bearing of A from B = bearing of B from A ± 180°.', 'B from A is 070° → A from B is 250°.', 'If over 180°, subtract 180°.'] }
    ],
    flash: [
      { f: 'Bearings are measured from…', b: 'North, clockwise' }, { f: 'Bearing of South-East', b: '135°' }, { f: 'Write 7° as a bearing', b: '007°' },
      { f: 'B from A is 060°. A from B?', b: '240°' }, { f: 'Bearing of West', b: '270°' }, { f: 'B from A is 300°. A from B?', b: '120°' }
    ],
    gens: [
      { id: 'be-compass', level: 1, make() { const d = pick([['north-east', 45], ['east', 90], ['south-east', 135], ['south', 180], ['south-west', 225], ['west', 270], ['north-west', 315]]);
        return num(`What is the three-figure bearing of due ${d[0]}? (Type the number, e.g. 45 for 045°.)`, d[1], [`Start at north, turn clockwise.`, `${d[0]} = ${String(d[1]).padStart(3, '0')}°`]); } },
      { id: 'be-3fig', level: 1, make() { const a = pick([5, 8, 30, 45, 72, 90]); const right = String(a).padStart(3, '0') + '°';
        return mc(`How should a bearing of ${a}° be written?`, right, [`${a}°`, `${a}0°`, `0${a}0°`, `00${a}°`].filter(x => x !== right), [`Bearings always use three figures.`, `${a}° → ${right}`]); } },
      { id: 'be-back', level: 2, make() { const b = ri(10, 350); if (b === 180) return this.make(); const back = b < 180 ? b + 180 : b - 180;
        return num(`The bearing of B from A is ${String(b).padStart(3, '0')}°. Work out the bearing of A from B.`, back, [`Back bearing = bearing ${b < 180 ? '+' : '−'} 180°`, `${b} ${b < 180 ? '+' : '−'} 180 = ${String(back).padStart(3, '0')}°`], { marks: 2 }); } },
      { id: 'be-rules', level: 2, make() { return mc(`Which of these is a correct rule for bearings?`, 'Measure clockwise from north', ['Measure anticlockwise from north', 'Measure clockwise from east', 'Use two figures'], [`North, clockwise, three figures.`]); } }
    ]
  };

  register('r5', [angles, polygons, area, circles, volume, transform, loci, bearings]);
})();
