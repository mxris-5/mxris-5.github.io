/* Mario's Universe — Learn pages, Maths region 8 (grade 7–9). Written for this app. */
(function () {
  const L = window.MU_LEARN = window.MU_LEARN || {};
  const add = (id, read, example, watch) => { L[id] = { read, example, watch }; };

  add('surds', [
    'A surd is a square root that is not a whole number, like √2 or √5. Leaving answers as surds keeps them exact.',
    'Rules: √a × √b = √(ab), and √a × √a = a.',
    'Simplify by finding the biggest square factor: √50 = √25 × √2 = 5√2. Only like surds add: 3√2 + 4√2 = 7√2.',
    'Rationalise the denominator by multiplying top and bottom by the surd on the bottom: 6/√3 = 6√3/3 = 2√3.'
  ], { q: 'Simplify √12 + √75', steps: ['√12 = √4 × √3 = 2√3', '√75 = √25 × √3 = 5√3', '2√3 + 5√3'], a: '7√3' },
  '√9 + √16 is NOT √25. You can\'t add inside square roots.');

  add('recur', [
    'A fraction gives a recurring decimal if, once simplified, its denominator has a prime factor other than 2 or 5. 1/8 terminates (0.125); 1/6 recurs (0.1666…).',
    'To turn a recurring decimal into a fraction: call it x, multiply by 10, 100 or 1000 so the repeating parts line up, then subtract.',
    'One digit repeats → × 10. Two digits repeat → × 100.'
  ], { q: 'Write 0.363636… as a fraction in its simplest form.', steps: ['x = 0.3636…', '100x = 36.3636…', 'Subtract: 99x = 36', 'x = 36/99 = 4/11'], a: '4/11' },
  'If the repeat starts later (like 0.1666…), you need two multiples, e.g. 100x and 10x, so the tails cancel.');

  add('bounds', [
    'A measurement rounded to the nearest unit could be up to half a unit either side. 7.4 to 1 d.p. lies between 7.35 and 7.45.',
    'Write it as an error interval: 7.35 ≤ x < 7.45. Truncated numbers are different: 7.4 truncated means 7.4 ≤ x < 7.5.',
    'In calculations, choose bounds to make the answer as big or as small as possible. For the maximum of a ÷ b, use the upper bound of a and the LOWER bound of b.'
  ], { q: 'A rectangle is 8 cm by 5 cm, each to the nearest cm. Find the upper bound of its area.', steps: ['Upper bounds: 8.5 cm and 5.5 cm', '8.5 × 5.5'], a: '46.75 cm²' },
  'For subtraction too, the maximum uses upper − LOWER.');

  add('fracidx', [
    'A negative power means "one over": 4⁻² = 1/16.',
    'A fractional power means a root: the bottom of the fraction is the root. 25^(1/2) = √25 = 5 and 27^(1/3) = ∛27 = 3.',
    'For a power like 8^(2/3), take the root first, then the power: ∛8 = 2, then 2² = 4. If it is negative too, flip at the end: 8^(−2/3) = 1/4.'
  ], { q: 'Work out 16^(−3/4)', steps: ['Root: ⁴√16 = 2', 'Power: 2³ = 8', 'Negative → flip'], a: '1/8' },
  'A negative power does not make the answer negative — it makes a fraction.');

  add('ctsq', [
    'Completing the square writes x² + bx + c as (x + b/2)² − (b/2)² + c. For x² + 6x + 1: (x + 3)² − 9 + 1 = (x + 3)² − 8.',
    'In the form y = (x + p)² + q, the turning point (minimum) is at (−p, q).',
    'The quadratic formula solves any ax² + bx + c = 0: x = (−b ± √(b² − 4ac)) ÷ 2a. Use it when it won\'t factorise or when asked for decimal answers.',
    'The discriminant b² − 4ac tells you how many solutions: positive → 2, zero → 1, negative → none.'
  ], { q: 'Solve x² + 4x − 1 = 0, giving answers to 2 d.p.', steps: ['a = 1, b = 4, c = −1', 'b² − 4ac = 16 + 4 = 20', 'x = (−4 ± √20) ÷ 2', 'x = 0.236… or x = −4.236…'], a: 'x = 0.24 or x = −4.24' },
  'Be careful when c is negative: −4 × 1 × (−1) = +4.');

  add('algfrac', [
    'Algebraic fractions follow the same rules as number fractions.',
    'To simplify, factorise the top and bottom fully, then cancel common BRACKETS. (x² − 9)/(x + 3) = (x + 3)(x − 3)/(x + 3) = x − 3.',
    'To add, use a common denominator — usually the two denominators multiplied together.',
    'To solve an equation with fractions, multiply every term by the denominators to clear them.'
  ], { q: 'Simplify (x² + 5x + 6)/(x² − 4)', steps: ['Top: (x + 2)(x + 3)', 'Bottom: (x + 2)(x − 2)', 'Cancel (x + 2)'], a: '(x + 3)/(x − 2)' },
  'You can only cancel factors, never single terms: x/(x + 3) does not simplify.');

  add('functions', [
    'A function is a rule: f(x) = 2x + 3 means "double then add 3". f(4) = 11.',
    'Composite functions: fg(x) means do g first, then f. If f(x) = 2x and g(x) = x + 1, then fg(3) = f(4) = 8.',
    'The inverse f⁻¹ undoes f. Write y = f(x), rearrange to make x the subject, then rename it f⁻¹(x).'
  ], { q: 'f(x) = 5x − 2. Find f⁻¹(x).', steps: ['y = 5x − 2', 'Add 2: y + 2 = 5x', 'Divide by 5: x = (y + 2)/5'], a: 'f⁻¹(x) = (x + 2)/5' },
  'fg(x) and gf(x) are usually different. Read the order carefully — the function nearest x goes first.');

  add('graphtrans', [
    'Changes OUTSIDE the bracket move the graph vertically, the way you expect: y = f(x) + 3 moves it up 3.',
    'Changes INSIDE the bracket move it horizontally, the opposite way: y = f(x + 3) moves it LEFT 3.',
    'y = −f(x) reflects it in the x-axis. y = f(−x) reflects it in the y-axis.'
  ], { q: '(2, 7) is on y = f(x). Where does it move to on y = f(x − 4)?', steps: ['Inside the bracket → horizontal, opposite way', 'x − 4 → move right 4'], a: '(6, 7)' },
  'Translations are written as vectors: y = f(x + 3) is a translation by (−3 over 0).');

  add('curves', [
    'The gradient of a graph is a rate of change. On a distance–time graph it is speed; on a velocity–time graph it is acceleration.',
    'For a curve, draw a tangent at the point and find the tangent\'s gradient.',
    'The area under a velocity–time graph is the distance travelled. Split it into triangles, rectangles and trapeziums.',
    'To estimate the area under a curve, split it into strips (trapeziums) and add them up.'
  ], { q: 'A velocity–time graph goes in a straight line from 4 m/s to 16 m/s over 6 seconds. Find the distance travelled.', steps: ['The area is a trapezium.', '½ × (4 + 16) × 6'], a: '60 m' },
  'Units: m/s ÷ s gives m/s² (acceleration); m/s × s gives m (distance).');

  add('circleeq', [
    'A circle with centre (0, 0) and radius r has the equation x² + y² = r². So x² + y² = 49 has radius 7.',
    'A tangent to a circle is perpendicular to the radius where it touches.',
    'To find a tangent at a point: find the gradient of the radius, take the negative reciprocal, then use y − y₁ = m(x − x₁).'
  ], { q: 'Find the equation of the tangent to x² + y² = 25 at (3, 4).', steps: ['Radius gradient: 4 ÷ 3 = 4/3', 'Tangent gradient: −3/4', 'y − 4 = −¾(x − 3) → 4y − 16 = −3x + 9'], a: '3x + 4y = 25' },
  'r² is on the right of the equation — the radius is the square root of it.');

  add('iteration', [
    'Iteration finds approximate solutions to equations you can\'t solve exactly.',
    'If f(a) and f(b) have different signs, there is a root between a and b (a sign change).',
    'Rearrange the equation to x = something, then turn it into a formula xₙ₊₁ = … and keep feeding each answer back in. On a calculator: type x₀, press =, type the formula using ANS, then keep pressing =.'
  ], { q: 'Use xₙ₊₁ = √(xₙ + 6) with x₀ = 2 to find x₁ and x₂.', steps: ['x₁ = √(2 + 6) = √8 = 2.828…', 'x₂ = √(2.828… + 6) = 2.971…'], a: 'x₁ ≈ 2.828, x₂ ≈ 2.971' },
  'Don\'t round between steps — use the full calculator value each time.');

  add('qineqseq', [
    'Quadratic inequalities: solve the equation first to find the critical values, then sketch the U-shaped graph.',
    '< 0 means below the x-axis → BETWEEN the roots. > 0 means above → OUTSIDE the roots.',
    'Quadratic sequences have a constant SECOND difference. Halve it to get the n² coefficient, subtract that part, and find the linear nth term of what is left.',
    'Geometric sequences multiply by the same number each time; Fibonacci-type sequences add the two previous terms.'
  ], { q: 'Solve x² − x − 12 < 0', steps: ['Factorise: (x − 4)(x + 3) = 0 → x = 4 or −3', 'U-shape below the axis between the roots'], a: '−3 < x < 4' },
  'x² > 9 gives TWO regions: x < −3 or x > 3.');

  add('proof', [
    'Algebraic proof shows something is ALWAYS true, using n for any integer.',
    'Building blocks: even = 2n, odd = 2n + 1, consecutive numbers = n, n + 1, n + 2.',
    'Expand and simplify, then factorise to show the result: 6n + 9 = 3(2n + 3), which is a multiple of 3. Finish with a sentence.',
    'To DISPROVE a statement you only need one counterexample.'
  ], { q: 'Prove that the sum of three consecutive integers is a multiple of 3.', steps: ['n + (n + 1) + (n + 2) = 3n + 3', '= 3(n + 1)', '3 × an integer is a multiple of 3'], a: 'Always a multiple of 3' },
  'Testing a few numbers is not a proof — you must use algebra.');

  add('sinecos', [
    'For triangles without a right angle: label sides a, b, c opposite angles A, B, C.',
    'Sine rule: a/sin A = b/sin B. Use it when you know a side and its opposite angle.',
    'Cosine rule: a² = b² + c² − 2bc cos A. Use it with two sides and the angle between them, or all three sides.',
    'Area of any triangle = ½ab sin C, where C is the angle between sides a and b.'
  ], { q: 'Find the area of a triangle with sides 8 cm and 5 cm and an angle of 30° between them.', steps: ['Area = ½ab sin C', '½ × 8 × 5 × sin 30° = 20 × ½'], a: '10 cm²' },
  'For the cosine rule, do the whole of 2bc cos A before subtracting.');

  add('circleth', [
    'The angle at the centre is twice the angle at the circumference. The angle in a semicircle is 90°.',
    'Angles in the same segment are equal. Opposite angles in a cyclic quadrilateral add up to 180°.',
    'A tangent meets a radius at 90°. Two tangents from the same point are equal in length.',
    'Alternate segment theorem: the angle between a tangent and a chord equals the angle in the alternate segment.',
    'Every step in an exam answer needs the theorem written as the reason.'
  ], { q: 'O is the centre. Angle ACB at the circumference is 38°. Find angle AOB.', steps: ['Angle at the centre is twice the angle at the circumference.', '2 × 38'], a: '76°' },
  'Look for isosceles triangles — two radii make equal sides.');

  add('vecproof', [
    'Find vectors by following a route: if OA = a and OB = b, then AB = AO + OB = −a + b = b − a.',
    'The midpoint M of AB: OM = a + ½(b − a) = ½(a + b).',
    'Two vectors are parallel if one is a multiple of the other: 4a + 6b = 2(2a + 3b).',
    'Three points lie on a straight line if the vectors between them are parallel AND they share a point.'
  ], { q: 'OA = a, OB = b. P divides AB in the ratio 1 : 3. Find OP.', steps: ['AB = b − a', 'AP = ¼(b − a)', 'OP = a + ¼(b − a) = ¾a + ¼b'], a: '¾a + ¼b' },
  'Ratio 1 : 3 means P is ¼ of the way along, not ⅓.');

  add('histbox', [
    'Histograms have bars of different widths. The height is frequency density = frequency ÷ class width, and the AREA of each bar is the frequency.',
    'A cumulative frequency graph is a running total, plotted at the END of each class. Read the median at half the total and the quartiles at ¼ and ¾.',
    'A box plot shows the minimum, lower quartile, median, upper quartile and maximum. Interquartile range = UQ − LQ.',
    'When comparing, compare an average (median) and a spread (IQR), and say what it means in context.'
  ], { q: 'A class 20 < t ≤ 30 has frequency 15. Find its frequency density.', steps: ['Class width: 30 − 20 = 10', '15 ÷ 10'], a: '1.5' },
  'A smaller IQR means more consistent, not better.');

  add('condprob', [
    'Conditional probability is "the probability of A, GIVEN that B has happened", written P(A | B).',
    'Given that… means you only look at that group. From a Venn diagram or table: P(A | B) = number in both ÷ number in B.',
    'Without replacement, the second probabilities change: after taking a red from 5 red and 3 blue, there are 4 red out of 7.',
    'A and B are independent if P(A and B) = P(A) × P(B).'
  ], { q: '30 students: 12 do art, 8 of them also do music. Find P(music | art).', steps: ['Given art → only look at the 12 art students', '8 of them do music: 8/12'], a: '2/3' },
  'The denominator is the "given" group, not the whole total.');
})();
