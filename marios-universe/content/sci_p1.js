/* Atomos — Physics Paper 5, Region 10: Key concepts (Topic 1), Motion and forces (Topic 2), Conservation of energy (Topic 3), Waves (Topic 4). g = 10 N/kg, as in the specification. */
(function () {
  const { V, Q, bank, calc, ids, f, T, register, ri, pick, mc, num, shuffle, round } = window.SCQ;

  /* ============ P1.1–1.4 Units, prefixes, standard form ============ */
  const unB = bank('un', [
    Q(1, 'What is the SI unit of force?', 'Newton (N)', ['Joule (J)', 'Watt (W)', 'Kilogram (kg)'], 'Energy: joule. Power: watt. Mass: kilogram.'),
    Q(1, 'What does the prefix "kilo" (k) mean?', '× 1000', ['× 1 000 000', '÷ 1000', '× 100'], 'E.g. 1 km = 1000 m.'),
    Q(1, 'What does the prefix "milli" (m) mean?', '÷ 1000 (× 10⁻³)', ['× 1000', '÷ 100', '× 10⁻⁶'], 'E.g. 1 mA = 0.001 A.'),
    Q(2, 'What does the prefix "mega" (M) mean?', '× 1 000 000 (× 10⁶)', ['× 1000', '× 10⁹', '× 10⁻⁶'], 'Giga (G) = 10⁹.'),
    Q(2, 'What does the prefix "micro" (µ) mean?', '× 10⁻⁶', ['× 10⁻³', '× 10⁻⁹', '× 10⁶'], 'Nano (n) = 10⁻⁹.'),
    Q(2, 'What is the SI unit of time?', 'Second (s)', ['Minute', 'Hour', 'Hertz (Hz)'], 'Always convert minutes and hours into seconds for calculations.'),
    Q(3, 'Write 4 500 000 J in standard form.', '4.5 × 10⁶ J', ['45 × 10⁵ J', '4.5 × 10⁵ J', '4.5 × 10⁻⁶ J'], 'The first number must be between 1 and 10.', { m: 1 }),
    Q(3, 'Round 0.004 567 to 2 significant figures.', '0.0046', ['0.0045', '0.00', '0.0050'], 'Leading zeros don\'t count; the first significant figure is 4.', { m: 1 })
  ]);
  const PRE = [['k', 1e3], ['M', 1e6], ['m', 1e-3]];
  const conv = calc('un-conv', 1, () => { const [p, v] = pick(PRE), u = pick(['W', 'J', 'V', 'A', 'g']); if ((p === 'M' && u === 'g')) return conv.make();
    const x = pick([1.5, 2, 2.5, 3, 4.2, 5, 7.5, 12, 25, 40, 250]), ans = Number((x * v).toFixed(8));
    return num(`Convert ${f(x)} ${p}${u} into ${u}.`, ans, [`${p} = ${p === 'k' ? '× 1000' : p === 'M' ? '× 1 000 000' : '÷ 1000'}`, `${f(x)} ${p}${u} = ${f(ans)} ${u}`]); });
  const time = calc('un-time', 2, () => { const k = pick(['min', 'h']), x = k === 'min' ? pick([2, 3, 5, 10, 15, 20, 1.5]) : pick([1, 2, 3, 0.5, 1.5, 2.5]), ans = k === 'min' ? x * 60 : x * 3600;
    return num(`Convert ${f(x)} ${k === 'min' ? 'minutes' : 'hours'} into seconds.`, ans, [k === 'min' ? '1 minute = 60 s' : '1 hour = 60 × 60 = 3600 s', `${f(x)} × ${k === 'min' ? 60 : 3600} = ${f(ans)} s`]); });
  const units = T({ id: 'sc-units', pmt: ['p1'], title: 'Units, Prefixes & Standard Form', grade: '1–5', spec: ['P1.1', 'P1.2', 'P1.3', 'P1.4'],
    blurb: 'SI units, prefixes from giga to nano, converting units and significant figures.',
    videos: [],
    cards: [['SI units', 'Length m, mass kg, time s.', 'Force N, energy J, power W.', 'Current A, potential difference V, resistance Ω.'],
      ['Prefixes', 'G = 10⁹, M = 10⁶, k = 10³.', 'c = 10⁻², m = 10⁻³, µ = 10⁻⁶, n = 10⁻⁹.'],
      ['Converting', 'Minutes → seconds: × 60.', 'Hours → seconds: × 3600.', 'g → kg: ÷ 1000.'],
      ['Standard form', 'a × 10ⁿ with 1 ≤ a < 10.', 'Significant figures: start at the first non-zero digit.']],
    flash: [['kilo (k)', '× 1000'], ['milli (m)', '÷ 1000'], ['mega (M)', '× 10⁶'], ['micro (µ)', '× 10⁻⁶'], ['nano (n)', '× 10⁻⁹'], ['1 hour in seconds', '3600 s']],
    gens: [...unB, conv, time],
    learn: { read: ['Physics uses SI units: metres, kilograms, seconds, newtons, joules, watts, amps, volts and ohms. Convert everything into these before using an equation.',
      'Prefixes: giga (G) 10⁹, mega (M) 10⁶, kilo (k) 10³, centi (c) 10⁻², milli (m) 10⁻³, micro (µ) 10⁻⁶, nano (n) 10⁻⁹. So 3 kW = 3000 W and 25 mA = 0.025 A.',
      'Standard form writes big or small numbers as a × 10ⁿ, with a between 1 and 10. Give answers to a sensible number of significant figures — usually the same as the data.'],
      ex: ['Convert 2.5 minutes into seconds.', ['1 minute = 60 s', '2.5 × 60'], '150 s'],
      tip: 'Mass in kg, not g! Divide grams by 1000 before using F = ma or KE = ½mv².' } });

  /* ============ P2.1–2.13 Motion ============ */
  const moB = bank('mo', [
    Q(1, 'Which of these is a VECTOR quantity?', 'Velocity', ['Speed', 'Distance', 'Mass'], 'Vectors have size and direction: displacement, velocity, acceleration, force, momentum.'),
    Q(1, 'What is the equation for speed?', 'Speed = distance ÷ time', ['Speed = time ÷ distance', 'Speed = distance × time', 'Speed = force ÷ mass'], 'Average speed for a whole journey = total distance ÷ total time.'),
    Q(1, 'What does the gradient of a distance–time graph show?', 'Speed', ['Acceleration', 'Distance travelled', 'Force'], 'Steeper = faster. Flat = stationary.'),
    Q(1, 'Roughly how fast does a person walk?', 'About 1.5 m/s', ['About 15 m/s', 'About 0.01 m/s', 'About 330 m/s'], 'Running ≈ 3 m/s, cycling ≈ 6 m/s, sound in air ≈ 330 m/s.'),
    Q(2, 'What is velocity?', 'Speed in a given direction', ['Rate of change of speed', 'Distance travelled', 'Force per mass'], 'Velocity is a vector; speed is a scalar.'),
    Q(2, 'What does the gradient of a velocity–time graph show?', 'Acceleration', ['Speed', 'Distance', 'Momentum'], 'The AREA under it is the distance travelled.'),
    Q(2, 'What is the acceleration of a freely falling object near the Earth?', '10 m/s²', ['1 m/s²', '100 m/s²', '0 m/s²'], 'g ≈ 10 m/s² (ignoring air resistance).'),
    Q(2, 'How can speed be measured in the lab?', 'Light gates connected to a data logger', ['A thermometer', 'A newton meter', 'A voltmeter'], 'Or time a trolley over a measured distance with a stopwatch.'),
    Q(3, 'On a velocity–time graph, what does the area under the line give?', 'The distance travelled', ['The acceleration', 'The speed', 'The force'], 'Split into triangles and rectangles to calculate it.', { m: 1 }),
    Q(3, 'A negative gradient on a velocity–time graph means…', 'The object is decelerating', ['The object is going backwards', 'The object is stationary', 'The object has constant speed'], 'Velocity is decreasing.', { m: 1 })
  ]);
  const spd = calc('mo-speed', 1, () => { const s = pick([2, 4, 5, 8, 12, 15, 20, 25, 30]), t = pick([4, 5, 8, 10, 20, 30, 60]), d = s * t;
    return num(`A cyclist travels ${f(d)} m in ${t} s. Calculate their average speed in m/s.`, s, ['Speed = distance ÷ time', `${f(d)} ÷ ${t} = ${s} m/s`]); });
  const dist = calc('mo-dist', 2, () => { const s = pick([1.5, 3, 6, 13, 20, 25, 30]), t = pick([10, 20, 40, 60, 90, 120]);
    return num(`A car travels at a constant ${f(s)} m/s for ${t} s. How far does it travel, in m?`, s * t, ['Distance = speed × time', `${f(s)} × ${t} = ${f(s * t)} m`]); });
  const acc = calc('mo-acc', 2, () => { const u = pick([0, 0, 2, 4, 5, 10]), a = pick([0.5, 1, 1.5, 2, 2.5, 3, 4, 5]), t = pick([2, 4, 5, 6, 8, 10]), v = u + a * t;
    return num(`A car speeds up from ${f(u)} m/s to ${f(v)} m/s in ${t} s. Calculate its acceleration in m/s².`, a, ['Acceleration = change in velocity ÷ time', `(${f(v)} − ${f(u)}) ÷ ${t} = ${f(v - u)} ÷ ${t} = ${f(a)} m/s²`]); });
  const SQ = [[0, 10, 2, 25], [0, 20, 4, 50], [0, 6, 3, 6], [4, 10, 2, 21], [0, 30, 5, 90], [10, 20, 3, 50], [0, 8, 2, 16], [5, 15, 4, 25], [0, 12, 1.5, 48], [2, 8, 0.5, 60]];
  const suvat = calc('mo-suvat', 3, () => { const [u, v, a, x] = pick(SQ), ask = pick(['v', 'a', 'x']);
    if (ask === 'v') return num(`An object starts at ${u} m/s and accelerates at ${f(a)} m/s² over ${f(x)} m. Use v² − u² = 2 × a × x to calculate its final velocity in m/s.`, v, ['v² = u² + 2ax', `v² = ${u}² + 2 × ${f(a)} × ${f(x)} = ${f(u * u + 2 * a * x)}`, `v = √${f(v * v)} = ${v} m/s`], { marks: 3 });
    if (ask === 'a') return num(`A car goes from ${u} m/s to ${v} m/s over a distance of ${f(x)} m. Use v² − u² = 2 × a × x to calculate its acceleration in m/s².`, a, ['a = (v² − u²) ÷ 2x', `= (${v * v} − ${u * u}) ÷ (2 × ${f(x)})`, `= ${v * v - u * u} ÷ ${f(2 * x)} = ${f(a)} m/s²`], { marks: 3 });
    return num(`An object accelerates from ${u} m/s to ${v} m/s at ${f(a)} m/s². Use v² − u² = 2 × a × x to calculate the distance covered in m.`, x, ['x = (v² − u²) ÷ 2a', `= (${v * v} − ${u * u}) ÷ (2 × ${f(a)})`, `= ${v * v - u * u} ÷ ${f(2 * a)} = ${f(x)} m`], { marks: 3 }); });
  const area = calc('mo-area', 3, () => { const v = pick([4, 6, 8, 10, 12, 20]), t = pick([2, 4, 5, 6, 10]);
    return num(`A velocity–time graph shows a cyclist accelerating steadily from rest to ${v} m/s in ${t} s. Calculate the distance travelled, in m.`, v * t / 2, ['Distance = area under the graph', 'It is a triangle: ½ × base × height', `½ × ${t} × ${v} = ${f(v * t / 2)} m`], { marks: 2 }); });
  const motion = T({ id: 'sc-motion', pmt: ['p2'], title: 'Speed, Velocity & Acceleration', grade: '1–8', spec: ['P2.1', 'P2.2', 'P2.3', 'P2.4', 'P2.5', 'P2.6', 'P2.7', 'P2.8', 'P2.9', 'P2.10', 'P2.11', 'P2.12', 'P2.13'],
    blurb: 'Scalars and vectors, motion graphs, acceleration and v² − u² = 2ax.',
    videos: [V('NZvMXcIztuU', 'Speed, velocity, distance and displacement', ['mo-1', 'mo-speed', 'mo-dist']), V('RM02SnuJ0MY', 'Distance–time graphs', ['mo-1', 'mo-speed']), V('ysda01Y8PgE', 'Acceleration', ['mo-acc', 'mo-suvat']), V('VJefeYJL3uE', 'Velocity–time graphs', ['mo-2', 'mo-3', 'mo-area'])],
    cards: [['Scalars and vectors', 'Scalar: size only (speed, distance, mass, energy, time).', 'Vector: size + direction (displacement, velocity, acceleration, force, momentum, weight).'],
      ['Speed', 'Speed = distance ÷ time.', 'Distance–time graph gradient = speed.'],
      ['Acceleration', 'a = (v − u) ÷ t.', 'v² − u² = 2ax (on the equation sheet).', 'Free fall: g = 10 m/s².'],
      ['Velocity–time graphs', 'Gradient = acceleration.', 'Area = distance travelled.'],
      ['Typical speeds', 'Walking ≈ 1.5 m/s, running ≈ 3 m/s, cycling ≈ 6 m/s.', 'Sound in air ≈ 330 m/s.']],
    flash: [['Speed equation', 'Distance ÷ time'], ['Acceleration equation', 'Change in velocity ÷ time'], ['Gradient of d–t graph', 'Speed'], ['Gradient of v–t graph', 'Acceleration'], ['Area under v–t graph', 'Distance'], ['g near Earth', '10 m/s²']],
    gens: [...moB, spd, dist, acc, suvat, area],
    learn: { read: ['Scalars have size only (speed, distance, mass, energy). Vectors have size and direction (displacement, velocity, acceleration, force, momentum). Velocity is speed in a given direction.',
      'Speed = distance ÷ time. On a distance–time graph, the gradient is the speed. Acceleration = change in velocity ÷ time, in m/s². Objects in free fall accelerate at about 10 m/s².',
      'On a velocity–time graph, the gradient is the acceleration and the area underneath is the distance travelled. For uniform acceleration you can also use v² − u² = 2 × a × x (given on the equation sheet).'],
      ex: ['A car goes from 5 m/s to 25 m/s in 4 s. Find its acceleration.', ['a = (v − u) ÷ t', '(25 − 5) ÷ 4 = 20 ÷ 4'], '5 m/s²'],
      tip: 'Write the equation, substitute, then calculate — and include units. Each step can earn a mark.' } });

  /* ============ P2.14–2.22 Newton's laws, weight, circular motion ============ */
  const nwB = bank('nw', [
    Q(1, 'What is weight?', 'The force of gravity on an object', ['The amount of matter in an object', 'The same as mass', 'The energy an object has'], 'Weight is measured in newtons; mass in kilograms.'),
    Q(1, 'What does Newton\'s first law say?', 'If the resultant force is zero, an object stays at rest or keeps moving at constant velocity', ['Force = mass × acceleration', 'Every action has an equal and opposite reaction', 'Objects always slow down'], 'Balanced forces → no change in motion.'),
    Q(1, 'How is weight measured?', 'With a newton meter (spring balance)', ['With a ruler', 'With a thermometer', 'With a stopwatch'], 'The spring stretches more for a bigger weight.'),
    Q(2, 'What is the gravitational field strength on Earth?', '10 N/kg', ['1 N/kg', '100 N/kg', '9.8 kg'], 'Use g = 10 N/kg in calculations.'),
    Q(2, 'What does Newton\'s second law say?', 'Resultant force = mass × acceleration', ['Force = mass × velocity', 'Force = weight ÷ mass', 'Force always equals zero'], 'F = m × a.'),
    Q(2, 'An object moves in a circle at constant speed. Why is it accelerating?', 'Its direction, and so its velocity, is always changing', ['Its speed is increasing', 'It has no forces on it', 'Its mass changes'], 'Velocity is a vector, so changing direction = changing velocity.'),
    Q(3, 'Which way does the resultant force act on an object moving in a circle?', 'Towards the centre of the circle', ['Outwards from the centre', 'Along the direction of motion', 'Upwards'], 'This is the centripetal force.', { m: 1 }),
    Q(3, 'What is inertial mass?', 'How hard it is to change an object\'s velocity — force ÷ acceleration', ['The weight of an object', 'The mass of the nucleus', 'Mass × gravitational field strength'], 'Inertial mass = F ÷ a.', { m: 1 }),
    Q(3, 'In core practical 2.19, what is changed to test F = ma?', 'The force pulling the trolley (masses on a hanger) or the mass of the trolley', ['The length of the ramp only', 'The temperature of the room', 'The colour of the trolley'], 'Light gates measure the acceleration.', { m: 2 })
  ]);
  const fma = calc('nw-fma', 2, () => { const m = pick([0.5, 2, 5, 10, 50, 800, 1200, 1500]), a = pick([0.5, 1.5, 2, 3, 4, 2.5]), ask = pick(['F', 'a', 'm']), F = Number((m * a).toFixed(6));
    if (ask === 'F') return num(`A ${f(m)} kg object accelerates at ${f(a)} m/s². Calculate the resultant force on it in N.`, F, ['F = m × a', `${f(m)} × ${f(a)} = ${f(F)} N`]);
    if (ask === 'a') return num(`A resultant force of ${f(F)} N acts on a ${f(m)} kg object. Calculate its acceleration in m/s².`, a, ['a = F ÷ m', `${f(F)} ÷ ${f(m)} = ${f(a)} m/s²`], { marks: 2 });
    return num(`A resultant force of ${f(F)} N gives an object an acceleration of ${f(a)} m/s². Calculate its mass in kg.`, m, ['m = F ÷ a', `${f(F)} ÷ ${f(a)} = ${f(m)} kg`], { marks: 2 }); });
  const wgt = calc('nw-w', 1, () => { const m = pick([0.2, 0.5, 1.5, 2, 5, 12, 60, 75]);
    return num(`Calculate the weight of a ${f(m)} kg object on Earth, in N. (g = 10 N/kg)`, m * 10, ['W = m × g', `${f(m)} × 10 = ${f(m * 10)} N`]); });
  const moon = calc('nw-moon', 3, () => { const m = pick([2, 5, 10, 60, 80, 100]), g = pick([1.6, 3.7, 24.8, 8.9]);
    const where = { 1.6: 'the Moon', 3.7: 'Mars', 24.8: 'Jupiter', 8.9: 'Venus' }[g];
    return num(`On ${where}, g = ${f(g)} N/kg. Calculate the weight of a ${m} kg rover there, in N.`, Number((m * g).toFixed(6)), ['W = m × g', `${m} × ${f(g)} = ${f(m * g)} N`, 'The mass is the same everywhere; only the weight changes.']); });
  const newton = T({ id: 'sc-newton', pmt: ['p2'], title: 'Newton\'s Laws & Weight', grade: '2–8', spec: ['P2.14', 'P2.15', 'P2.16', 'P2.17', 'P2.18', 'P2.19', 'P2.20', 'P2.21', 'P2.22'],
    blurb: 'Newton\'s first and second laws, F = ma, weight and circular motion.',
    videos: [V('D8XOm4swxOU', 'Newton\'s 1st and 2nd laws, circular motion, inertia', ['nw-1', 'nw-2', 'nw-3', 'nw-fma']), V('hSzEdvFEVq8', 'Gravity and weight', ['nw-w', 'nw-moon'])],
    cards: [['Newton\'s 1st law', 'Resultant force zero → at rest or constant velocity.'],
      ['Newton\'s 2nd law', 'F = m × a.', 'Inertial mass = F ÷ a.'],
      ['Weight', 'W = m × g. g = 10 N/kg on Earth.', 'Measured with a newton meter.', 'Mass stays the same; weight depends on g.'],
      ['Circular motion', 'Constant speed but changing direction → accelerating.', 'Centripetal force acts towards the centre.'],
      ['Core practical 2.19', 'Trolley pulled by a hanging mass.', 'Light gates measure acceleration.', 'Change the force or the mass.']],
    flash: [['F = ?', 'm × a'], ['W = ?', 'm × g'], ['g on Earth', '10 N/kg'], ['Newton\'s 1st law', 'No resultant force → no change in velocity'], ['Centripetal force direction', 'Towards the centre'], ['Unit of weight', 'Newton (N)']],
    gens: [...nwB, fma, wgt, moon],
    learn: { read: ['Newton\'s first law: if the resultant force on an object is zero, it stays still or keeps moving at a constant velocity. Newton\'s second law: resultant force = mass × acceleration (F = m × a).',
      'Weight is the force of gravity: W = m × g, with g = 10 N/kg on Earth. It is measured in newtons with a newton meter. Mass (kg) is the same everywhere; weight changes with g.',
      'Something moving in a circle at constant speed is accelerating, because its direction (and so velocity) keeps changing. The resultant (centripetal) force points to the centre.',
      'Core practical: pull a trolley with hanging masses and use light gates to measure acceleration for different forces or masses.'],
      ex: ['A 1200 kg car accelerates at 2.5 m/s². What is the resultant force?', ['F = m × a', '1200 × 2.5'], '3000 N'],
      tip: 'F = ma uses the RESULTANT force. If a question gives driving force and friction, subtract first.' } });

  /* ============ P2.23–2.31 Momentum, stopping distances ============ */
  const mmB = bank('mm', [
    Q(1, 'What is the equation for momentum?', 'Momentum = mass × velocity', ['Momentum = force × time', 'Momentum = mass × acceleration', 'Momentum = velocity ÷ mass'], 'p = m × v, unit kg m/s.'),
    Q(1, 'What does Newton\'s third law say?', 'When two objects interact, they exert equal and opposite forces on each other', ['F = ma', 'Objects at rest stay at rest', 'Momentum always increases'], 'The forces act on DIFFERENT objects.'),
    Q(1, 'Stopping distance = …', 'Thinking distance + braking distance', ['Thinking distance × braking distance', 'Braking distance − thinking distance', 'Speed × time'], 'Both increase with speed.'),
    Q(2, 'Which factor increases THINKING distance?', 'Tiredness or alcohol', ['Icy roads', 'Worn brakes', 'Worn tyres'], 'They increase reaction time. Speed increases both distances.'),
    Q(2, 'Which factor increases BRAKING distance?', 'A wet or icy road', ['Being tired', 'Using a phone', 'Drinking alcohol'], 'Also worn tyres or brakes and a heavier vehicle.'),
    Q(2, 'What does conservation of momentum mean?', 'Total momentum before a collision equals total momentum after (if no external forces)', ['Momentum is always zero', 'Kinetic energy is always conserved', 'Faster objects have less momentum'], 'Use it to find velocities after collisions.'),
    Q(2, 'How can reaction time be measured?', 'Ruler drop test — the further it falls, the longer the reaction time', ['Using a thermometer', 'Using a newton meter', 'Weighing the person'], 'Typical reaction times are about 0.2–0.9 s.'),
    Q(3, 'Why do crumple zones and airbags reduce injuries?', 'They increase the time taken to stop, so the force is smaller', ['They increase the change in momentum', 'They make the car heavier', 'They reduce the car\'s speed before a crash'], 'Force = change in momentum ÷ time.', { m: 2 }),
    Q(3, 'Why are large decelerations dangerous?', 'They need large forces, which can injure people', ['They make cars go faster', 'They reduce momentum to zero', 'They increase reaction time'], 'E.g. hitting a wall stops a car in a very short time.', { m: 1 })
  ]);
  const mom = calc('mm-p', 1, () => { const m = pick([0.5, 2, 5, 60, 80, 1000, 1500]), v = pick([2, 3, 4, 5, 10, 15, 20]);
    return num(`Calculate the momentum of a ${f(m)} kg object moving at ${v} m/s, in kg m/s.`, m * v, ['p = m × v', `${f(m)} × ${v} = ${f(m * v)} kg m/s`]); });
  const coll = calc('mm-coll', 3, () => { const m1 = pick([1, 2, 3, 4, 1000, 1500]), m2 = pick([1, 2, 3, 4, 500, 1000, 1500]), u = pick([2, 3, 4, 6, 8, 10, 12, 15]), v = m1 * u / (m1 + m2);
    if (Math.abs(v * 100 - Math.round(v * 100)) > 1e-9 || (m1 < 100) !== (m2 < 100)) return coll.make();
    return num(`A ${m1} kg trolley moving at ${u} m/s hits a stationary ${m2} kg trolley. They stick together. Calculate their velocity after the collision, in m/s.`, v,
      ['Momentum before = momentum after', `${m1} × ${u} + ${m2} × 0 = ${f(m1 * u)} kg m/s`, `v = ${f(m1 * u)} ÷ (${m1} + ${m2}) = ${f(v)} m/s`], { marks: 3 }); });
  const fdp = calc('mm-force', 3, () => { const m = pick([0.06, 0.4, 2, 70, 1000, 1200]), dv = pick([2, 5, 10, 15, 20]), t = pick([0.01, 0.02, 0.05, 0.1, 0.2, 0.5]), F = Number((m * dv / t).toFixed(6));
    return num(`A ${f(m)} kg object moving at ${dv} m/s is brought to rest in ${f(t)} s. Use F = (mv − mu) ÷ t to calculate the size of the force, in N.`, F,
      [`Change in momentum = ${f(m)} × ${dv} − 0 = ${f(m * dv)} kg m/s`, `F = ${f(m * dv)} ÷ ${f(t)} = ${f(F)} N`], { marks: 2 }); });
  const stop = calc('mm-stop', 2, () => { const s = pick([10, 13, 20, 25, 30]), rt = pick([0.5, 0.6, 0.7, 0.8, 1, 1.2]), bd = pick([14, 24, 38, 55, 75]), th = Number((s * rt).toFixed(6));
    return num(`A car travels at ${s} m/s. The driver's reaction time is ${f(rt)} s and the braking distance is ${bd} m. Calculate the stopping distance in m.`, th + bd,
      [`Thinking distance = speed × reaction time = ${s} × ${f(rt)} = ${f(th)} m`, `Stopping distance = ${f(th)} + ${bd} = ${f(th + bd)} m`], { marks: 3 }); });
  const momentum = T({ id: 'sc-momentum', pmt: ['p2'], title: 'Momentum & Stopping Distances', grade: '3–9', spec: ['P2.23', 'P2.24', 'P2.25', 'P2.26', 'P2.27', 'P2.28', 'P2.29', 'P2.30', 'P2.31'],
    blurb: 'Newton\'s third law, momentum, collisions, force from momentum change and stopping distances.',
    videos: [V('mjeOuh0G-gw', 'Momentum and conservation of momentum', ['mm-p', 'mm-coll', 'mm-2']), V('KjFA2Zvdn6I', 'Changes in momentum', ['mm-force', 'mm-3']), V('A_Dh7EstGwU', 'Newton\'s 3rd law', ['mm-1']), V('q0yjYZdTS3I', 'Stopping distances', ['mm-stop', 'mm-2'])],
    cards: [['Newton\'s 3rd law', 'Equal and opposite forces on DIFFERENT objects.'],
      ['Momentum', 'p = m × v (kg m/s).', 'Conserved in collisions: total before = total after.'],
      ['Force and momentum', 'F = (mv − mu) ÷ t (equation sheet).', 'Longer stopping time → smaller force.', 'Crumple zones, airbags, seat belts.'],
      ['Stopping distance', 'Thinking + braking distance.', 'Thinking: speed × reaction time (tiredness, alcohol, drugs, distractions).', 'Braking: speed, wet/icy road, tyres, brakes, mass.']],
    flash: [['p = ?', 'm × v'], ['Unit of momentum', 'kg m/s'], ['Stopping distance', 'Thinking + braking distance'], ['Factor affecting thinking distance', 'Reaction time (tiredness, alcohol)'], ['Why airbags work', 'Increase stopping time → smaller force'], ['Ruler drop test measures…', 'Reaction time']],
    gens: [...mmB, mom, coll, fdp, stop],
    learn: { read: ['Newton\'s third law: when two objects interact, they exert equal and opposite forces on each other.',
      'Momentum = mass × velocity (kg m/s). In a collision with no external forces, total momentum before = total momentum after. Force = change in momentum ÷ time, so making a collision last longer (crumple zones, airbags) means a smaller force.',
      'Stopping distance = thinking distance + braking distance. Thinking distance depends on speed and reaction time (made worse by tiredness, alcohol, drugs, distractions). Braking distance depends on speed, road conditions, tyres, brakes and mass. Reaction time can be measured with a ruler drop test.'],
      ex: ['A 2 kg trolley at 6 m/s hits a stationary 1 kg trolley and they stick. Final velocity?', ['Momentum before = 2 × 6 = 12 kg m/s', 'After: 12 ÷ (2 + 1)'], '4 m/s'],
      tip: 'In stuck-together collisions, divide by the TOTAL mass.' } });

  register('s10', [units, motion, newton, momentum]);

  /* ============ P3.1–3.14 Energy stores and conservation ============ */
  const ecB = bank('ec', [
    Q(1, 'What is the law of conservation of energy?', 'Energy cannot be created or destroyed, only transferred', ['Energy is always lost', 'Energy can be created by machines', 'Energy only exists as heat'], 'Total energy in a closed system stays the same.'),
    Q(1, 'Which store of energy does a moving car have?', 'Kinetic', ['Gravitational', 'Elastic', 'Nuclear'], 'A raised object has a gravitational store; a stretched spring has an elastic store.'),
    Q(1, 'Which is a renewable energy resource?', 'Wind', ['Coal', 'Oil', 'Natural gas'], 'Renewables: wind, solar, hydro, tidal, wave, geothermal, biofuel.'),
    Q(2, 'Where does "wasted" energy usually go?', 'It is dissipated as heat to the surroundings', ['It is destroyed', 'It turns into mass', 'It is stored in the battery'], 'Dissipated energy is spread out and less useful.'),
    Q(2, 'How does lubrication reduce wasted energy?', 'It reduces friction, so less energy is transferred as heat', ['It increases friction', 'It adds energy', 'It stores energy'], 'E.g. oiling a bike chain.'),
    Q(2, 'Which house loses heat MORE slowly?', 'One with thicker walls made of a material with lower thermal conductivity', ['One with thin brick walls', 'One with metal walls', 'One with single glazing'], 'Thicker walls + lower thermal conductivity = slower cooling.'),
    Q(2, 'Which is a disadvantage of solar power?', 'It doesn\'t work at night and is less reliable on cloudy days', ['It produces carbon dioxide', 'It will run out', 'It causes acid rain'], 'Renewables are often less reliable; fossil fuels are reliable but polluting.'),
    Q(3, 'Why is the UK using less coal to generate electricity?', 'Concerns about CO₂ emissions and climate change, and more renewables available', ['Coal has completely run out', 'Coal power stations are illegal everywhere', 'Coal gives too much electricity'], 'Patterns of energy use change with cost, technology and environmental concerns.', { m: 2 }),
    Q(3, 'A ball is thrown upwards. Describe the main energy change as it rises.', 'Kinetic store → gravitational potential store', ['Gravitational store → kinetic store', 'Chemical store → nuclear store', 'Thermal store → kinetic store'], 'At the top, the kinetic store is at its minimum.', { m: 1 }),
    Q(3, 'How can the efficiency of a machine be increased?', 'Reduce wasted energy, e.g. by lubrication or insulation', ['Use more input energy', 'Make it run faster', 'Remove the useful output'], 'Efficiency = useful output ÷ total input.', { m: 1 })
  ]);
  const ke = calc('ec-ke', 2, () => { const m = pick([0.5, 2, 4, 10, 60, 80, 1000]), v = pick([2, 3, 4, 5, 6, 10, 20]);
    return num(`Calculate the kinetic energy of a ${f(m)} kg object moving at ${v} m/s, in J.`, 0.5 * m * v * v, ['KE = ½ × m × v²', `½ × ${f(m)} × ${v}² = ½ × ${f(m)} × ${v * v} = ${f(0.5 * m * v * v)} J`]); });
  const gpe = calc('ec-gpe', 2, () => { const m = pick([0.2, 0.5, 2, 5, 50, 60, 70]), h = pick([1.5, 2, 3, 5, 10, 12, 20]);
    return num(`A ${f(m)} kg object is lifted ${f(h)} m. Calculate the change in gravitational potential energy, in J. (g = 10 N/kg)`, Number((m * 10 * h).toFixed(6)), ['ΔGPE = m × g × Δh', `${f(m)} × 10 × ${f(h)} = ${f(m * 10 * h)} J`]); });
  const eff = calc('ec-eff', 2, () => { const tot = pick([200, 400, 500, 800, 1000, 2000]), e = pick([0.2, 0.25, 0.3, 0.4, 0.5, 0.6, 0.75, 0.8, 0.9]), use = tot * e;
    return num(`A motor is supplied with ${tot} J and transfers ${f(use)} J usefully. Calculate its efficiency as a percentage.`, e * 100, ['Efficiency = useful energy ÷ total energy supplied', `${f(use)} ÷ ${tot} = ${f(e)}`, `× 100 = ${f(e * 100)}%`]); });
  const drop = calc('ec-drop', 3, () => { const v = pick([4, 5, 6, 8, 10, 12, 20]), h = v * v / 20, m = pick([0.5, 1, 2, 5]);
    return num(`A ${f(m)} kg ball is dropped from ${f(h)} m. Ignoring air resistance, calculate its speed just before it hits the ground, in m/s. (g = 10 N/kg)`, v,
      [`GPE lost = m × g × h = ${f(m)} × 10 × ${f(h)} = ${f(m * 10 * h)} J`, `This becomes KE: ½ × ${f(m)} × v² = ${f(m * 10 * h)}`, `v² = ${f(v * v)}, so v = ${v} m/s`], { marks: 4 }); });
  const energyCons = T({ id: 'sc-energycons', pmt: ['p3'], title: 'Energy Stores, Efficiency & Resources', grade: '2–9', spec: ['P3.1', 'P3.2', 'P3.3', 'P3.4', 'P3.5', 'P3.6', 'P3.7', 'P3.8', 'P3.9', 'P3.10', 'P3.11', 'P3.12', 'P3.13', 'P3.14'],
    blurb: 'KE and GPE, conservation and dissipation of energy, efficiency and energy resources.',
    videos: [V('JGwcDCeYRYo', 'Energy stores and transfers', ['ec-1', 'ec-3']), V('244-42IQGYU', 'Kinetic energy', ['ec-ke', 'ec-drop']), V('KbrqbW0um0Y', 'Efficiency', ['ec-eff', 'ec-2']), V('vwZ2u3qn5pM', 'Reducing unwanted energy transfers', ['ec-2']), V('N5mHKqcit9I', 'Energy resources', ['ec-1', 'ec-3'])],
    cards: [['Equations', 'KE = ½ × m × v².', 'ΔGPE = m × g × Δh.', 'Efficiency = useful energy out ÷ total energy in.'],
      ['Conservation', 'Energy can\'t be created or destroyed.', 'Closed system: total stays the same.', 'Wasted energy is dissipated as heat.'],
      ['Reducing waste', 'Lubrication (less friction).', 'Thermal insulation; thicker walls, low conductivity.'],
      ['Resources', 'Non-renewable: coal, oil, gas, nuclear.', 'Renewable: wind, solar, hydro, tides, waves, geothermal, biofuel.', 'Fossil fuels: reliable but CO₂. Renewables: clean but less reliable.']],
    flash: [['KE = ?', '½mv²'], ['ΔGPE = ?', 'm × g × Δh'], ['Efficiency', 'Useful out ÷ total in'], ['Dissipated energy', 'Spread out as heat to surroundings'], ['Renewable resource', 'Wind, solar, hydro, tidal, wave, geothermal, biofuel'], ['Reduce heat loss from a house', 'Thicker walls, low thermal conductivity']],
    gens: [...ecB, ke, gpe, eff, drop],
    learn: { read: ['Energy is stored in kinetic, gravitational, elastic, thermal, chemical, nuclear, magnetic and electrostatic stores. It can be transferred but never created or destroyed. KE = ½ × m × v². ΔGPE = m × g × Δh.',
      'In every transfer some energy is dissipated — usually as heat to the surroundings — so it is less useful. Reduce this with lubrication and thermal insulation. A building cools more slowly with thicker walls of lower thermal conductivity. Efficiency = useful energy transferred ÷ total energy supplied.',
      'Non-renewable resources (coal, oil, gas, nuclear) will run out; fossil fuels release CO₂. Renewable resources (wind, solar, hydroelectric, tidal, wave, geothermal, biofuel) won\'t run out but can be less reliable. UK coal use has fallen as renewables have grown.'],
      ex: ['A 2 kg ball is dropped from 5 m. How fast is it going at the bottom?', ['GPE = 2 × 10 × 5 = 100 J', 'KE = 100 J: ½ × 2 × v² = 100', 'v² = 100'], '10 m/s'],
      tip: 'In KE = ½mv², square ONLY the speed, then multiply.' } });

  /* ============ P4.1–4.17 Waves ============ */
  const wvB = bank('wv', [
    Q(1, 'What do waves transfer?', 'Energy and information, but not matter', ['Matter only', 'Energy and matter', 'Only sound'], 'Particles vibrate but don\'t travel with the wave.'),
    Q(1, 'What is frequency?', 'The number of waves passing a point each second', ['The distance between two crests', 'The height of a wave', 'The speed of a wave'], 'Measured in hertz (Hz).'),
    Q(1, 'Which is a longitudinal wave?', 'Sound', ['Light', 'Water ripples', 'Radio waves'], 'Longitudinal: vibrations parallel to the direction of travel.'),
    Q(2, 'What is the wavelength?', 'The distance from one point on a wave to the same point on the next wave', ['The height from rest position to crest', 'The time for one wave', 'The number of waves per second'], 'E.g. crest to crest.'),
    Q(2, 'What is amplitude?', 'The maximum displacement from the rest position', ['The distance between two crests', 'The number of waves per second', 'The wave speed'], 'Measured from the middle to a crest.'),
    Q(2, 'In a transverse wave, the vibrations are…', 'At right angles to the direction of energy transfer', ['Parallel to the direction of travel', 'Only up and down in water', 'In no direction'], 'E.g. light and water waves.'),
    Q(2, 'What is evidence that only the wave, not the water, moves?', 'A floating cork bobs up and down but doesn\'t travel with the ripples', ['The water level rises', 'The waves get bigger', 'The water gets warmer'], 'The energy moves along; the water stays roughly in place.'),
    Q(3, 'Why do waves refract at a boundary?', 'They change speed, which changes their direction (unless along the normal)', ['They change frequency', 'They are absorbed', 'They gain energy'], 'Slowing down → bends towards the normal.', { m: 2 }),
    Q(3, 'How can you measure the speed of sound in air?', 'Two people far apart: one makes a sound and flash; time the gap and use speed = distance ÷ time', ['Use a thermometer', 'Use a ripple tank', 'Measure the loudness'], 'Or use two microphones and an oscilloscope.', { m: 2 }),
    Q(3, 'In core practical 4.17 with a ripple tank, how can the wavelength be measured?', 'Measure across several waves on the shadow and divide by the number of waves', ['Count waves per second', 'Use a stopwatch on one wave', 'Measure the depth of water'], 'Measuring several waves reduces uncertainty.', { m: 2 })
  ]);
  const wspd = calc('wv-speed', 2, () => { const fq = pick([2, 5, 10, 50, 100, 200, 340, 500, 1000]), l = pick([0.5, 0.68, 1, 1.5, 2, 3, 0.2, 0.25]), ask = pick(['v', 'f', 'l']), v = Number((fq * l).toFixed(6));
    if (ask === 'v') return num(`A wave has a frequency of ${fq} Hz and a wavelength of ${f(l)} m. Calculate its speed in m/s.`, v, ['v = f × λ', `${fq} × ${f(l)} = ${f(v)} m/s`]);
    if (ask === 'f') return num(`A wave travels at ${f(v)} m/s with a wavelength of ${f(l)} m. Calculate its frequency in Hz.`, fq, ['f = v ÷ λ', `${f(v)} ÷ ${f(l)} = ${fq} Hz`], { marks: 2 });
    return num(`A wave travels at ${f(v)} m/s with a frequency of ${fq} Hz. Calculate its wavelength in m.`, l, ['λ = v ÷ f', `${f(v)} ÷ ${fq} = ${f(l)} m`], { marks: 2 }); });
  const echo = calc('wv-echo', 3, () => { const d = pick([66, 99, 165, 330, 495, 660]), t = d * 2 / 330;
    return num(`A girl stands ${d} m from a cliff and claps. She hears the echo ${f(t)} s later. Calculate the speed of sound in m/s.`, 330, ['The sound travels to the cliff AND back.', `Distance = 2 × ${d} = ${2 * d} m`, `Speed = ${2 * d} ÷ ${f(t)} = 330 m/s`], { marks: 3 }); });
  const waves = T({ id: 'sc-waves', pmt: ['p4'], title: 'Waves', grade: '2–8', spec: ['P4.1', 'P4.2', 'P4.3', 'P4.4', 'P4.5', 'P4.6', 'P4.7', 'P4.10', 'P4.11', 'P4.17'],
    blurb: 'Transverse and longitudinal waves, v = fλ, measuring wave speed and refraction.',
    videos: [V('1DFAy8MXkMA', 'Longitudinal and transverse waves', ['wv-1', 'wv-2', 'wv-speed']), V('UUc44Vg5pCI', 'Refraction of waves', ['wv-3'])],
    cards: [['Waves', 'Transfer energy and information, not matter.'],
      ['Key words', 'Frequency (Hz): waves per second.', 'Wavelength (m): crest to crest.', 'Amplitude: max displacement from rest.', 'Period = time for one wave.'],
      ['Types', 'Transverse: vibrations at 90° (light, water, S-waves).', 'Longitudinal: vibrations parallel (sound, P-waves).'],
      ['Equations', 'v = f × λ.', 'v = distance ÷ time.'],
      ['Core practical 4.17', 'Ripple tank: λ from several waves, f by counting.', 'Solid: tap a rod, find f, v = f × λ.'],
      ['Refraction', 'Change of speed at a boundary → change of direction.', 'Waves can be absorbed, transmitted, reflected or refracted depending on wavelength.']],
    flash: [['v = ?', 'f × λ'], ['Frequency unit', 'Hertz (Hz)'], ['Longitudinal example', 'Sound'], ['Transverse example', 'Light / water ripples'], ['Amplitude', 'Max displacement from rest'], ['Refraction caused by', 'Change in speed']],
    gens: [...wvB, wspd, echo],
    learn: { read: ['Waves transfer energy and information without transferring matter — a cork on a pond just bobs up and down.',
      'Frequency is waves per second (Hz). Wavelength is the distance from one point on a wave to the same point on the next. Amplitude is the maximum displacement from rest. Wave speed = frequency × wavelength, or distance ÷ time.',
      'Transverse waves vibrate at right angles to the direction of travel (light, water). Longitudinal waves vibrate parallel to it (sound).',
      'When a wave crosses a boundary and changes speed, it changes direction — refraction. Core practical: use a ripple tank, or tap a metal rod and find the frequency, to work out wave speed.'],
      ex: ['A sound wave has frequency 170 Hz and wavelength 2 m. Find its speed.', ['v = f × λ', '170 × 2'], '340 m/s'],
      tip: 'For echoes, the sound goes there AND back — double the distance.' } });

  register('s10', [energyCons, waves]);
})();
