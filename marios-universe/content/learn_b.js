/* Mario's Universe — Learn pages, Maths regions 4–6. Written for this app. */
(function () {
  const L = window.MU_LEARN = window.MU_LEARN || {};
  const add = (id, read, example, watch) => { L[id] = { read, example, watch }; };

  add('ratio', [
    'A ratio compares amounts. 3 : 2 means for every 3 of the first thing there are 2 of the second. Simplify ratios like fractions — divide every part by the same number.',
    'To share an amount in a ratio: add the parts, find what one part is worth, then multiply.',
    'If you are told one part\'s amount instead of the total, find one part from that, then scale up.'
  ], { q: 'Share £240 in the ratio 5 : 3.', steps: ['Total parts: 5 + 3 = 8', 'One part: 240 ÷ 8 = £30', '5 × 30 = £150 and 3 × 30 = £90'], a: '£150 and £90' },
  'Check the shares add up to the total: 150 + 90 = 240 ✓.');

  add('propn', [
    'Two things are in direct proportion if doubling one doubles the other. The easiest method: find the value of ONE, then multiply.',
    'Recipes: if 4 people need 300 g, then 1 person needs 75 g, so 6 people need 450 g.',
    'Best buys: work out the price per unit (per gram, per ml) for each option. The lowest price per unit is the best value.'
  ], { q: '500 g costs £2.40 and 750 g costs £3.45. Which is better value?', steps: ['500 g: 240p ÷ 500 = 0.48p per gram', '750 g: 345p ÷ 750 = 0.46p per gram'], a: 'The 750 g pack (cheaper per gram)' },
  'Compare like with like — make sure every option is per the same unit.');

  add('pct', [
    'To find a percentage of an amount, find 10% (÷ 10) or 1% (÷ 100) and build up, or use a multiplier: 35% of 80 = 0.35 × 80 = 28.',
    'Percentage increase: multiply by (1 + the percentage as a decimal). Up 15% → × 1.15. Percentage decrease: down 15% → × 0.85.',
    'Percentage change = change ÷ original × 100.',
    'Reverse percentages: if a price after a 20% increase is £96, then £96 is 120% of the original. Divide by 1.2 to get back: £80.'
  ], { q: 'A coat is reduced by 30% to £56. What was the original price?', steps: ['£56 is 70% of the original.', 'Original = 56 ÷ 0.7'], a: '£80' },
  'In reverse percentage questions, never take 30% off £56 again — divide by the multiplier.');

  add('cmeasures', [
    'Compound measures combine two units. Speed = distance ÷ time. Density = mass ÷ volume. Pressure = force ÷ area.',
    'Use a formula triangle or rearrange: distance = speed × time, time = distance ÷ speed.',
    'Watch the units. Speed in km/h needs time in hours: 30 minutes = 0.5 hours, 45 minutes = 0.75 hours.'
  ], { q: 'A car travels 150 km in 2 hours 30 minutes. Find its average speed.', steps: ['2 hours 30 minutes = 2.5 hours', 'Speed = 150 ÷ 2.5'], a: '60 km/h' },
  '2 hours 30 minutes is 2.5 hours, NOT 2.3 hours.');

  add('scale', [
    'A map scale like 1 : 50 000 means 1 cm on the map is 50 000 cm in real life.',
    'Map to real: multiply by the scale, then convert units (100 cm = 1 m, 100 000 cm = 1 km). Real to map: convert to cm, then divide by the scale.',
    'Scale drawings work the same way — every length is multiplied by the same number.'
  ], { q: 'On a 1 : 25 000 map, two towns are 8 cm apart. How far is that in km?', steps: ['Real distance: 8 × 25 000 = 200 000 cm', '200 000 cm ÷ 100 = 2000 m', '2000 m = 2 km'], a: '2 km' },
  'Convert carefully: there are 100 000 cm in 1 km.');

  add('growth', [
    'Simple interest adds the same amount every year. Compound interest adds interest on top of interest, so it grows faster.',
    'Compound growth: amount × (multiplier)ⁿ, where n is the number of years. 4% growth → multiplier 1.04. Depreciation of 10% → multiplier 0.9.',
    '£500 at 4% compound interest for 3 years = 500 × 1.04³ = £562.43 (to the nearest penny).'
  ], { q: 'A car worth £12 000 loses 15% of its value each year. Find its value after 2 years.', steps: ['Multiplier for −15%: 0.85', '12 000 × 0.85² = 12 000 × 0.7225'], a: '£8670' },
  'Don\'t just multiply the percentage by the years — that is simple interest, not compound.');

  add('angles', [
    'Angles on a straight line add up to 180°. Angles around a point add up to 360°. Vertically opposite angles are equal.',
    'Angles in a triangle add up to 180°. Angles in a quadrilateral add up to 360°.',
    'With parallel lines: alternate angles are equal (Z shape), corresponding angles are equal (F shape), co-interior angles add up to 180° (C shape).',
    'In an exam, write the reason for every angle you find.'
  ], { q: 'A triangle has angles 47° and 68°. Find the third angle.', steps: ['Angles in a triangle add up to 180°.', '180 − 47 − 68'], a: '65°' },
  '"Alternate", "corresponding" and "co-interior" only apply when the lines are parallel.');

  add('polygons', [
    'A polygon is a closed shape with straight sides. A regular polygon has all sides and all angles equal.',
    'Exterior angles of ANY polygon add up to 360°. For a regular polygon, each exterior angle = 360 ÷ number of sides.',
    'Interior + exterior = 180° at every corner. The interior angles add up to (n − 2) × 180°.'
  ], { q: 'Find the interior angle of a regular hexagon.', steps: ['Exterior angle: 360 ÷ 6 = 60°', 'Interior angle: 180 − 60'], a: '120°' },
  'Learn the quadrilaterals: a rhombus has 4 equal sides; a parallelogram has 2 pairs of parallel sides; a trapezium has exactly 1 pair.');

  add('area', [
    'Perimeter is the distance around the outside. Area is the space inside, measured in square units.',
    'Rectangle: length × width. Triangle: ½ × base × height. Parallelogram: base × height. Trapezium: ½(a + b) × h, where a and b are the parallel sides.',
    'For compound shapes, split into rectangles and triangles, then add the areas.'
  ], { q: 'A trapezium has parallel sides 7 cm and 11 cm, and height 4 cm. Find its area.', steps: ['½ × (7 + 11) × 4', '½ × 18 × 4'], a: '36 cm²' },
  'The height must be perpendicular (at 90°) to the base — not the sloping side.');

  add('circles', [
    'Circumference = πd (or 2πr). Area = πr². The radius is half the diameter.',
    'An arc is part of the circumference. A sector is a "pizza slice". For an angle θ at the centre: arc length = θ/360 × πd, and sector area = θ/360 × πr².',
    'Give answers in terms of π when asked: a circle of radius 5 has area 25π cm².'
  ], { q: 'Find the area of a sector with radius 6 cm and angle 120°. Leave π in your answer.', steps: ['Full circle area: π × 6² = 36π', 'Fraction of the circle: 120/360 = 1/3', '1/3 × 36π'], a: '12π cm²' },
  'Square the radius, not the diameter. If you are given the diameter, halve it first.');

  add('volume', [
    'Volume of a prism = area of the cross-section × length. A cuboid is length × width × height; a cylinder is πr²h.',
    'Surface area is the total area of all the faces. Sketch the net if it helps.',
    'Cones, pyramids and spheres use formulas from the exam formula sheet: cone ⅓πr²h, pyramid ⅓ × base area × height, sphere 4/3πr³.'
  ], { q: 'Find the volume of a cylinder with radius 3 cm and height 10 cm, to 1 d.p.', steps: ['V = πr²h = π × 9 × 10 = 90π', '90π = 282.743…'], a: '282.7 cm³' },
  'Volume units are cubed (cm³); area units are squared (cm²).');

  add('transform', [
    'Translation: slide, described by a vector like (3 over −2) — 3 right, 2 down.',
    'Reflection: flip in a mirror line, e.g. "in the line y = x". Rotation: turn — give the angle, the direction (clockwise or anticlockwise) and the centre.',
    'Enlargement: give the scale factor and the centre. A scale factor of 2 doubles every length. A fractional scale factor like ½ makes the shape smaller. A negative scale factor puts the image on the other side of the centre, upside down.'
  ], { q: 'Describe fully the translation that moves (1, 4) to (−2, 9).', steps: ['x change: −2 − 1 = −3', 'y change: 9 − 4 = 5'], a: 'Translation by the vector (−3 over 5)' },
  '"Describe fully" means give every detail — for a rotation that is three things.');

  add('loci', [
    'Constructions are drawn with a ruler and compasses only — never measure angles with a protractor for these.',
    'Perpendicular bisector: points the same distance from two points. Angle bisector: points the same distance from two lines.',
    'A locus is all the points that follow a rule. Points a fixed distance from a point make a circle. Points a fixed distance from a line make a "sausage" shape.',
    'Leave your compass arcs showing — they are your working.'
  ], null, 'Read "within", "less than" and "at least" carefully — they decide which side of the line to shade.');

  add('bearings', [
    'A bearing is a direction measured clockwise from North, always written with three figures: 045°, 120°, 300°.',
    'Draw a North line at the point you are measuring FROM. "The bearing of B from A" means stand at A.',
    'Back bearings: add 180° if the bearing is less than 180°; subtract 180° if it is more.'
  ], { q: 'The bearing of B from A is 070°. Find the bearing of A from B.', steps: ['070 is less than 180, so add 180.', '70 + 180 = 250'], a: '250°' },
  'Always three figures: 45° is written 045°.');

  add('charts', [
    'Data can be shown in bar charts, pie charts, pictograms and two-way tables. Always read the scale and the key.',
    'Pie charts: the whole circle is 360°. Angle for a group = (frequency ÷ total) × 360.',
    'Samples should be random and big enough to represent the whole population. A small or one-sided sample gives biased results.'
  ], { q: '72 people were asked. 18 chose football. What angle is football on a pie chart?', steps: ['Fraction: 18/72 = 1/4', '1/4 × 360'], a: '90°' },
  'Pie charts show proportions, not totals — you need the total to find actual numbers.');

  add('averages', [
    'Mean: add them all up and divide by how many. Median: the middle value once they are in order. Mode: the most common. Range: biggest − smallest.',
    'For a frequency table, the mean = total of (value × frequency) ÷ total frequency.',
    'For grouped data you can only ESTIMATE the mean — use the midpoint of each group.'
  ], { q: 'Find the median of 7, 3, 9, 4, 12, 6', steps: ['Order: 3, 4, 6, 7, 9, 12', 'Two middle values: 6 and 7', 'Halfway: (6 + 7) ÷ 2'], a: '6.5' },
  'Put the numbers in order before finding the median.');

  add('scatter', [
    'A scatter graph plots pairs of data to see if they are related. Positive correlation: both go up together. Negative: one goes up as the other goes down. No correlation: no pattern.',
    'A line of best fit follows the trend with roughly equal points either side. Use it to estimate values.',
    'Estimates inside the data range (interpolation) are reliable. Estimates outside it (extrapolation) are not.'
  ], null, 'Correlation does not prove one thing causes the other.');

  add('prob', [
    'Probability goes from 0 (impossible) to 1 (certain). Write it as a fraction, decimal or percentage — never as a ratio.',
    'P(event) = number of ways it can happen ÷ total number of equally likely outcomes.',
    'P(not A) = 1 − P(A). All the probabilities of the different outcomes add up to 1.',
    'Expected number of times = probability × number of trials.'
  ], { q: 'P(red) = 0.35. The spinner is spun 200 times. How many reds would you expect?', steps: ['Expected = probability × trials', '0.35 × 200'], a: '70' },
  'Relative frequency (from an experiment) gets closer to the true probability the more trials you do.');

  add('combined', [
    'For two events, list all the outcomes in a sample space diagram, or draw a tree diagram.',
    'On a tree diagram, multiply ALONG the branches (A and then B). Add the end results for different routes (this OR that).',
    'Without replacement: the second set of branches changes, because one item has been taken out.'
  ], { q: 'A coin is flipped twice. Find P(exactly one head).', steps: ['P(H then T) = ½ × ½ = ¼', 'P(T then H) = ½ × ½ = ¼', 'Add the two routes: ¼ + ¼'], a: '½' },
  'Each set of branches from one point must add up to 1.');
})();
