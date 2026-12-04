/* Mario's Universe — Learn pages, Maths region 7. Written for this app. */
(function () {
  const L = window.MU_LEARN = window.MU_LEARN || {};
  const add = (id, read, example, watch) => { L[id] = { read, example, watch }; };

  add('gradient', [
    'Every straight line can be written y = mx + c. m is the gradient (how steep it is). c is the y-intercept (where it crosses the y-axis).',
    'Gradient = change in y ÷ change in x. A positive gradient goes uphill left to right; a negative one goes downhill.',
    'Parallel lines have the same gradient. Perpendicular lines have gradients that multiply to −1 — flip the fraction and change the sign: 2 becomes −½.'
  ], { q: 'Find the equation of the line through (1, 5) and (3, 11).', steps: ['m = (11 − 5) ÷ (3 − 1) = 6 ÷ 2 = 3', 'Put (1, 5) into y = 3x + c: 5 = 3 + c, so c = 2'], a: 'y = 3x + 2' },
  'Subtract the coordinates in the same order on top and bottom.');

  add('graphs', [
    'Recognise the shapes. y = mx + c is a straight line. y = x² is a U-shaped curve (∩-shaped if the x² is negative). y = x³ is an S-shaped curve. y = 1/x is two separate curves that never touch the axes.',
    'To plot a curve, make a table of values, plot the points and join them with a SMOOTH curve.',
    'Real-life graphs: on a distance–time graph the gradient is the speed, and a flat line means stopped.'
  ], { q: 'For y = x² − 3, find y when x = −2.', steps: ['(−2)² = 4', '4 − 3'], a: '1' },
  'Squaring a negative gives a positive: (−2)² = 4, not −4.');

  add('ineq', [
    '< less than, > greater than, ≤ less than or equal to, ≥ greater than or equal to.',
    'On a number line: an open circle means the number is not included (< or >); a filled circle means it is included (≤ or ≥).',
    'Solve inequalities just like equations, with one extra rule: if you multiply or divide by a NEGATIVE number, flip the sign.'
  ], { q: 'Solve 4 − 3x > 19', steps: ['Subtract 4: −3x > 15', 'Divide by −3 and FLIP the sign: x < −5'], a: 'x < −5' },
  'Integers satisfying −2 < n ≤ 3 are −1, 0, 1, 2, 3 — check whether each end is included.');

  add('simul', [
    'Simultaneous equations are two equations with two unknowns. You need the values that work in BOTH.',
    'Elimination: make the number in front of one letter the same in both equations, then add or subtract to get rid of it. Same signs → subtract. Different signs → add.',
    'Solve for one letter, substitute it back into either equation to find the other, then check in the second one.'
  ], { q: 'Solve 3x + 2y = 16 and x + 2y = 8.', steps: ['The y\'s match with the same sign → subtract: 2x = 8, so x = 4', 'Substitute: 4 + 2y = 8, so y = 2', 'Check: 3(4) + 2(2) = 16 ✓'], a: 'x = 4, y = 2' },
  'On a graph, the solution is where the two lines cross.');

  add('quad', [
    'A quadratic has an x² term. To factorise x² + bx + c, find two numbers that MULTIPLY to c and ADD to b.',
    'x² + 7x + 12: 3 × 4 = 12 and 3 + 4 = 7, so it factorises to (x + 3)(x + 4).',
    'Difference of two squares: x² − a² = (x + a)(x − a).',
    'To solve, rearrange to "= 0", factorise, then set each bracket to zero.'
  ], { q: 'Solve x² − 2x − 15 = 0', steps: ['Need two numbers: multiply to −15, add to −2 → −5 and 3', '(x − 5)(x + 3) = 0', 'x − 5 = 0 or x + 3 = 0'], a: 'x = 5 or x = −3' },
  'The signs of the solutions are the opposite of the signs in the brackets.');

  add('stdform', [
    'Standard form writes a number as A × 10ⁿ, where A is at least 1 and less than 10.',
    'Big numbers have a positive power: 45 000 = 4.5 × 10⁴. Small numbers (less than 1) have a negative power: 0.0072 = 7.2 × 10⁻³.',
    'A negative power means "1 over": 10⁻² = 1/100.',
    'To multiply, multiply the front numbers and ADD the powers. To divide, divide the front numbers and SUBTRACT the powers. Then fix A if it is not between 1 and 10.'
  ], { q: 'Work out (6 × 10⁵) × (4 × 10³) in standard form.', steps: ['6 × 4 = 24 and 10⁵ × 10³ = 10⁸', '24 × 10⁸ — but 24 is not less than 10', '24 = 2.4 × 10¹, so 2.4 × 10⁹'], a: '2.4 × 10⁹' },
  '24 × 10⁸ is the right value but not standard form — you lose a mark for leaving it.');

  add('pyth', [
    'Pythagoras\' theorem works in right-angled triangles only: a² + b² = c², where c is the hypotenuse — the longest side, opposite the right angle.',
    'Finding the long side: square both, ADD, square root. Finding a shorter side: square both, SUBTRACT, square root.',
    'Distance between two points: make a right-angled triangle from the difference in x and the difference in y.'
  ], { q: 'A right-angled triangle has hypotenuse 13 cm and one side 5 cm. Find the other side.', steps: ['Shorter side → subtract: 13² − 5² = 169 − 25 = 144', '√144'], a: '12 cm' },
  'Sanity check: the hypotenuse must be the longest side.');

  add('trig', [
    'Trigonometry finds sides and angles in right-angled triangles. Label the sides from the angle θ: hypotenuse (longest), opposite (across from θ), adjacent (next to θ).',
    'SOH CAH TOA: sin θ = O/H, cos θ = A/H, tan θ = O/A. Pick the one that uses the two sides in the question.',
    'To find an angle, use the inverse: θ = sin⁻¹(O/H). Make sure your calculator is in degrees.',
    'Exact values to learn: sin 30 = ½, cos 60 = ½, tan 45 = 1, sin 60 = cos 30 = √3/2, sin 45 = cos 45 = √2/2.'
  ], { q: 'The hypotenuse is 10 cm and the angle is 30°. Find the opposite side.', steps: ['O and H → SOH', 'O = H × sin θ = 10 × sin 30°', '10 × ½'], a: '5 cm' },
  'Check the calculator says D (degrees), not R or G.');

  add('similar', [
    'Congruent shapes are identical — same shape and same size. Triangles are congruent if they match by SSS, SAS, ASA or RHS.',
    'Similar shapes are the same shape but a different size. Their angles are equal and every length is multiplied by the same scale factor k.',
    'Areas are multiplied by k². Volumes are multiplied by k³.'
  ], { q: 'Two similar cylinders have heights 4 cm and 12 cm. The small one has volume 20 cm³. Find the large one\'s volume.', steps: ['Length scale factor: 12 ÷ 4 = 3', 'Volume scale factor: 3³ = 27', '20 × 27'], a: '540 cm³' },
  'AAA (three equal angles) shows similar, not congruent.');

  add('propn2', [
    'y ∝ x means y is directly proportional to x: y = kx. Double x and y doubles.',
    'y ∝ 1/x means y is inversely proportional to x: y = k/x. Double x and y halves.',
    'Method: write the equation with k, use the pair of values you\'re given to find k, then use the full equation.'
  ], { q: 'y is directly proportional to x². When x = 3, y = 36. Find y when x = 5.', steps: ['y = kx² → 36 = k × 9 → k = 4', 'y = 4 × 5²'], a: '100' },
  'The equation must match the wording: "to the square of x" means x², "the square root" means √x.');

  add('vectors', [
    'A vector has size and direction. Column vector (3 over −2) means 3 right and 2 down.',
    'Add vectors by adding the tops and adding the bottoms. Multiply by a number by multiplying both parts.',
    'Going the opposite way along a vector changes its sign: if AB = a, then BA = −a.'
  ], { q: 'a = (2 over 5), b = (−1 over 3). Find 2a − b.', steps: ['2a = (4 over 10)', '2a − b = (4 − (−1) over 10 − 3)'], a: '(5 over 7)' },
  'Subtracting a negative: 4 − (−1) = 5.');

  add('counting', [
    'The product rule: if there are a choices for one thing and b choices for another, there are a × b ways to choose both.',
    'If repeats are allowed, every position has the same number of choices: a 4-digit PIN has 10 × 10 × 10 × 10 = 10 000 options.',
    'If repeats are not allowed, each choice has one fewer option: arranging 5 different books gives 5 × 4 × 3 × 2 × 1 = 120 orders.'
  ], { q: 'A code is 3 different letters from A to F. How many codes are possible?', steps: ['6 letters for the first, 5 left, then 4', '6 × 5 × 4'], a: '120' },
  'Read whether repeats are allowed — it changes the answer.');
})();
