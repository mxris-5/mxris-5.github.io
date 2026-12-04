/* Mario's Universe — Learn pages (short readings), Maths regions 1–3. Written for this app. */
(function () {
  const L = window.MU_LEARN = window.MU_LEARN || {};
  const add = (id, read, example, watch) => { L[id] = { read, example, watch }; };

  add('pv', [
    'Every digit in a number has a value that depends on where it sits. In 4 372, the 4 is worth 4 thousand, the 3 is worth 3 hundred, the 7 is worth 7 tens (70) and the 2 is worth 2 ones.',
    'Decimals carry on the same pattern to the right of the point: tenths, hundredths, thousandths. In 0.58, the 5 is worth 5 tenths and the 8 is worth 8 hundredths.',
    'Multiplying by 10 moves every digit one place to the left (bigger). Dividing by 10 moves every digit one place to the right (smaller). By 100: two places. By 1000: three places.'
  ], { q: 'Work out 3.7 × 100', steps: ['× 100 means every digit moves 2 places left.', 'The 3 goes from ones to hundreds, the 7 from tenths to tens.', 'Fill the empty ones place with 0.'], a: '370' },
  'The digits move — not the decimal point. Don\'t just "add a zero" with decimals: 3.7 × 10 is 37, not 3.70.');

  add('neg1', [
    'Picture a number line. Adding a positive number moves you right. Subtracting a positive number moves you left.',
    'When two signs sit next to each other, swap them for one sign: + − becomes −, and − − becomes +. So 5 − (−3) is the same as 5 + 3 = 8, and 4 + (−6) is the same as 4 − 6 = −2.',
    'Starting below zero works the same way: −3 + 5 means start at −3 and move 5 right, landing on 2.'
  ], { q: 'Work out −7 − (−4)', steps: ['Two minus signs together make a plus: −7 + 4', 'Start at −7, move 4 to the right.'], a: '−3' },
  'Only signs that touch combine. In −7 − 4 the signs don\'t touch the same number, so it is simply −11.');

  add('neg2', [
    'For × and ÷ with negatives, work out the numbers first, then decide the sign.',
    'Same signs give a positive answer. Different signs give a negative answer. So −4 × −3 = 12, but −4 × 3 = −12. Division follows exactly the same rule: −20 ÷ −5 = 4, and 20 ÷ −5 = −4.',
    'Squaring a negative always gives a positive: (−6)² = −6 × −6 = 36.'
  ], { q: 'Work out −48 ÷ 6', steps: ['Numbers first: 48 ÷ 6 = 8', 'Signs are different (− and +), so the answer is negative.'], a: '−8' },
  'This "same signs = positive" rule is only for × and ÷. For + and −, use the number line.');

  add('bid', [
    'When a calculation has several operations, the order matters. Use BIDMAS: Brackets, Indices (powers and roots), then Division and Multiplication, then Addition and Subtraction.',
    'Division and multiplication have equal rank — do them left to right. Addition and subtraction also have equal rank — left to right.',
    'So 3 + 4 × 2 = 3 + 8 = 11, not 14.'
  ], { q: 'Work out 20 − 3 × (2 + 1)²', steps: ['Brackets: 2 + 1 = 3', 'Indices: 3² = 9', 'Multiply: 3 × 9 = 27', 'Subtract: 20 − 27'], a: '−7' },
  'BIDMAS does not mean addition always comes before subtraction. 10 − 4 + 3 = 9, working left to right.');

  add('fmp', [
    'A factor of a number divides into it exactly. The factors of 12 are 1, 2, 3, 4, 6 and 12. Find them in pairs: 1 × 12, 2 × 6, 3 × 4.',
    'Multiples are the times table of a number: multiples of 7 are 7, 14, 21, 28…',
    'A prime number has exactly two factors: 1 and itself. The primes start 2, 3, 5, 7, 11, 13, 17, 19, 23, 29. 1 is NOT prime. 2 is the only even prime.',
    'Every whole number can be written as a product of primes, using a factor tree. Write the answer with powers.'
  ], { q: 'Write 60 as a product of prime factors.', steps: ['60 = 6 × 10', '6 = 2 × 3 and 10 = 2 × 5', 'Collect them: 2 × 2 × 3 × 5'], a: '2² × 3 × 5' },
  'Check your answer by multiplying back: 4 × 3 × 5 = 60.');

  add('hcf', [
    'The HCF (highest common factor) is the biggest number that divides into both numbers. The LCM (lowest common multiple) is the smallest number that both divide into.',
    'For small numbers, list them. For bigger numbers, use prime factors: the HCF takes the primes they SHARE (lowest powers). The LCM takes EVERY prime that appears (highest powers).',
    'Word problems: "largest equal groups" usually means HCF. "When will they next happen together" usually means LCM.'
  ], { q: 'Find the HCF and LCM of 12 and 18.', steps: ['12 = 2² × 3 and 18 = 2 × 3²', 'HCF: shared primes, lowest powers → 2 × 3 = 6', 'LCM: all primes, highest powers → 2² × 3² = 36'], a: 'HCF 6, LCM 36' },
  'A quick check: HCF × LCM = the two numbers multiplied. 6 × 36 = 216 = 12 × 18.');

  add('pow', [
    'A power (index) tells you how many times to multiply a number by itself. 5³ = 5 × 5 × 5 = 125.',
    'Square numbers: 1, 4, 9, 16, 25, 36, 49, 64, 81, 100, 121, 144, 169, 196, 225. Cube numbers: 1, 8, 27, 64, 125, 1000.',
    'A root goes backwards: √49 = 7 because 7² = 49, and ∛64 = 4 because 4³ = 64.',
    'Index laws: multiplying the same base → add the powers. Dividing → subtract the powers. A power of a power → multiply. Anything to the power 0 is 1.'
  ], { q: 'Simplify 3⁴ × 3⁵ ÷ 3²', steps: ['Multiply → add: 4 + 5 = 9', 'Divide → subtract: 9 − 2 = 7'], a: '3⁷' },
  '5² means 5 × 5 = 25, not 5 × 2 = 10.');

  add('rnd', [
    'To round, find the digit at the place you are rounding to, then look at the next digit along. 5 or more: round up. 4 or less: keep it.',
    'Decimal places count digits after the point. Significant figures start counting from the first non-zero digit. 0.04637 to 2 s.f. is 0.046.',
    'To estimate, round every number to 1 significant figure first, then calculate. That gives a quick check on calculator answers.'
  ], { q: 'Estimate the value of (61.8 × 4.9) ÷ 0.21', steps: ['Round to 1 s.f.: 60 × 5 ÷ 0.2', '60 × 5 = 300', '300 ÷ 0.2 = 1500'], a: 'about 1500' },
  'When rounding big numbers, keep the size: 48 723 to 2 s.f. is 49 000, not 49.');

  add('frac', [
    'To simplify a fraction, divide top and bottom by the same number until nothing else divides both.',
    'Adding or subtracting: make the denominators the same first, then add the tops only. 1/3 + 1/4 = 4/12 + 3/12 = 7/12.',
    'Multiplying: top × top and bottom × bottom. Dividing: keep the first fraction, flip the second, then multiply.',
    'Mixed numbers like 2½ should be turned into improper fractions (5/2) before multiplying or dividing.'
  ], { q: 'Work out 2/3 ÷ 4/9', steps: ['Keep, flip, change: 2/3 × 9/4', 'Multiply: 18/12', 'Simplify: 3/2'], a: '3/2 = 1½' },
  'Never add the bottoms: 1/2 + 1/3 is not 2/5.');

  add('fdp', [
    'Fractions, decimals and percentages are three ways of writing the same amount. Percent means "out of 100".',
    'Decimal → percentage: × 100. Percentage → decimal: ÷ 100. Fraction → decimal: divide the top by the bottom.',
    'Key ones to know: 1/2 = 0.5 = 50%, 1/4 = 0.25 = 25%, 3/4 = 0.75 = 75%, 1/5 = 0.2 = 20%, 1/10 = 0.1 = 10%, 1/3 = 0.333… ≈ 33.3%.',
    'To compare or order a mixture, change them all into decimals.'
  ], { q: 'Put in order, smallest first: 0.6, 3/5, 58%, 2/3', steps: ['Change to decimals: 0.6, 0.6, 0.58, 0.666…', 'Order them.'], a: '58%, 0.6 = 3/5, 2/3' },
  '0.6 is 60%, not 6%. Line up the place values carefully.');

  add('units', [
    'Metric conversions use powers of 10: 10 mm = 1 cm, 100 cm = 1 m, 1000 m = 1 km, 1000 g = 1 kg, 1000 ml = 1 litre.',
    'Going to a smaller unit gives a bigger number (multiply). Going to a bigger unit gives a smaller number (divide).',
    'Time is NOT decimal: 1 hour = 60 minutes. So 2.5 hours is 2 hours 30 minutes, but 2 hours 15 minutes is 2.25 hours.'
  ], { q: 'Convert 3.4 km into metres.', steps: ['1 km = 1000 m', 'Going to a smaller unit → multiply: 3.4 × 1000'], a: '3400 m' },
  'For area and volume the factors are squared or cubed: 1 m² = 10 000 cm², and 1 m³ = 1 000 000 cm³.');

  add('alg', [
    'In algebra, letters stand for numbers. 3x means 3 × x. ab means a × b. x² means x × x.',
    'An expression is a collection of terms, like 4x + 2y − 7. Like terms have exactly the same letters and powers — they can be added together.',
    'To simplify, collect like terms. The sign in front of a term belongs to it: in 5a − 2b + a, the "−" belongs to 2b.'
  ], { q: 'Simplify 5a + 3b − 2a + b', steps: ['a terms: 5a − 2a = 3a', 'b terms: 3b + b = 4b'], a: '3a + 4b' },
  'x and x² are not like terms. 3x + 2x² cannot be simplified.');

  add('subs', [
    'Substitution means replacing each letter with its number, then working it out using BIDMAS.',
    'Always put negative numbers in brackets when you substitute. If x = −3, then x² = (−3)² = 9.',
    'Remember 4x means 4 × x, so if x = 5, 4x = 20 — not 45.'
  ], { q: 'Find the value of 3a² − b when a = −2 and b = 5.', steps: ['a² = (−2)² = 4', '3 × 4 = 12', '12 − 5'], a: '7' },
  'Square first, then multiply: 3a² is 3 × a², not (3a)².');

  add('expand', [
    'Expanding means multiplying out brackets. Multiply everything inside by the term outside: 3(x + 4) = 3x + 12.',
    'Double brackets: every term in the first bracket multiplies every term in the second. (x + 2)(x + 5) = x² + 5x + 2x + 10 = x² + 7x + 10.',
    'Factorising is the reverse: find the highest common factor and take it outside. 6x + 15 = 3(2x + 5).'
  ], { q: 'Expand and simplify (x − 4)(x + 3)', steps: ['x × x = x²', 'x × 3 = 3x and −4 × x = −4x', '−4 × 3 = −12', 'Collect: x² − x − 12'], a: 'x² − x − 12' },
  '"Factorise fully" means take out the biggest common factor. 4x + 8 = 4(x + 2), not 2(2x + 4).');

  add('lineq', [
    'An equation is a balance. Whatever you do to one side, do to the other — the goal is to get x on its own.',
    'Undo things in reverse order. For 3x + 5 = 20: subtract 5 (3x = 15), then divide by 3 (x = 5).',
    'If x is on both sides, move the smaller x term first. If there are brackets, expand them first.'
  ], { q: 'Solve 5x − 4 = 2x + 11', steps: ['Subtract 2x from both sides: 3x − 4 = 11', 'Add 4 to both sides: 3x = 15', 'Divide by 3: x = 5'], a: 'x = 5' },
  'Check by substituting back: 5(5) − 4 = 21 and 2(5) + 11 = 21 ✓.');

  add('formulae', [
    'A formula connects quantities, like A = πr² or v = u + at. You can substitute values into it to find the missing one.',
    'Rearranging (changing the subject) works exactly like solving an equation: undo the operations around the letter you want, in reverse order.',
    'If the subject appears in a square, finish with a square root.'
  ], { q: 'Make u the subject of v = u + at', steps: ['u has "+ at" added to it.', 'Subtract at from both sides.'], a: 'u = v − at' },
  'Do the same to the WHOLE of each side. If you divide, divide every term.');

  add('seq', [
    'A linear (arithmetic) sequence goes up or down by the same amount each time: 5, 8, 11, 14… goes up by 3.',
    'The nth term of a linear sequence is (difference)n + (adjustment). For 5, 8, 11, 14: the difference is 3, so start with 3n (3, 6, 9…). Each term is 2 more, so the nth term is 3n + 2.',
    'Use the nth term to find any term: the 50th term is 3 × 50 + 2 = 152. To check whether a number is in the sequence, set the nth term equal to it and see if n is a whole number.'
  ], { q: 'Find the nth term of 20, 16, 12, 8, …', steps: ['Difference: −4, so start with −4n (−4, −8, −12…)', 'Each term is 24 more: −4 + 24 = 20 ✓'], a: '24 − 4n' },
  'For decreasing sequences the n term is negative.');

  add('coords', [
    'Coordinates are written (x, y): x across first, then y up. "Along the corridor, then up the stairs."',
    'The midpoint of two points: add the x\'s and halve, add the y\'s and halve. Midpoint of (2, 3) and (8, 11) is (5, 7).',
    'Lines like x = 3 are vertical. Lines like y = −2 are horizontal. y = x goes diagonally up through (0, 0).'
  ], { q: 'Find the midpoint of (−4, 6) and (10, 0).', steps: ['x: (−4 + 10) ÷ 2 = 3', 'y: (6 + 0) ÷ 2 = 3'], a: '(3, 3)' },
  'x = 3 is VERTICAL (every point has x-coordinate 3). It catches lots of people out.');
})();
