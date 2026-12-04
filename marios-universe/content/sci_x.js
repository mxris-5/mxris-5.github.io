/* Atomos — Region 14: Core practicals (all 18), working scientifically and physics equations. */
(function () {
  const { V, Q, bank, calc, ids, f, T, register, ri, pick, mc, num, shuffle, round } = window.SCQ;

  /* ============ Biology core practicals ============ */
  const cpbB = bank('cpb', [
    Q(1, 'Core practical 1.10 (enzymes and pH): what is the independent variable?', 'pH', ['Time for the starch to be digested', 'Temperature', 'Volume of amylase'], 'Independent = what you change. Dependent = what you measure.'),
    Q(1, 'Core practical 6.5 (photosynthesis): what is the dependent variable?', 'Number of oxygen bubbles per minute', ['Distance of the lamp', 'Type of pondweed', 'Temperature of the water'], 'Dependent = what you measure.'),
    Q(2, 'Core practical 1.16 (osmosis): which is a control variable?', 'Size (surface area) of the potato pieces', ['Concentration of the sugar solution', 'Change in mass', 'Percentage change in mass'], 'Also: time left in solution, temperature, same potato.'),
    Q(2, 'Core practical 6.5: why might a beaker of water be placed between the lamp and the pondweed?', 'To absorb heat so the temperature stays the same', ['To make the light brighter', 'To add carbon dioxide', 'To count the bubbles'], 'Temperature is a control variable.'),
    Q(2, 'Core practical 8.11 (respiration): why is a control tube set up with glass beads instead of organisms?', 'To show any change is caused by the organisms', ['To add more oxygen', 'To absorb carbon dioxide', 'To make the liquid move faster'], 'The beads have the same volume but don\'t respire.'),
    Q(2, 'Core practical 9.5 (quadrats): how do you place quadrats randomly?', 'Use random number coordinates on a grid laid out with tape measures', ['Throw them over your shoulder only where there are plants', 'Put them where the most daisies are', 'Place them in a straight line'], 'Random placement avoids bias.'),
    Q(3, 'Core practical 1.6 (microscope): a student\'s cells look blurry at high power. What should they do?', 'Use the fine focusing knob to focus', ['Use the coarse knob at high power', 'Remove the cover slip', 'Add more stain'], 'Never use the coarse knob at high power — it can crash the lens into the slide.', { m: 1 }),
    Q(3, 'Core practical 1.10: how could you make the timing more precise?', 'Take samples more often, e.g. every 10 seconds instead of 30', ['Use more iodine', 'Use a bigger beaker', 'Use only one pH'], 'Smaller intervals give a more precise end point.', { m: 1 }),
    Q(3, 'Core practical 8.11: why must the temperature be kept constant (except when it is the variable)?', 'Temperature affects the rate of respiration (enzymes)', ['The soda lime only works when warm', 'The ruler expands', 'The liquid changes colour'], 'Use a water bath.', { m: 1 }),
    Q(3, 'Core practical 1.16: plotting % change in mass against concentration, where the line crosses zero shows…', 'The concentration equal to that inside the potato cells', ['The potato has died', 'The maximum gain in mass', 'The solution is pure water'], 'No net movement of water by osmosis at that point.', { m: 2 })
  ]);
  const cpBio = T({ id: 'sc-cp-bio', pmt: ['b1', 'b6', 'b8', 'b9'], title: 'Biology Core Practicals', grade: '3–8', spec: ['B1.6', 'B1.10', 'B1.16', 'B6.5', 'B8.11', 'B9.5'],
    blurb: 'All six Biology core practicals: methods, variables and how to improve them.',
    videos: [],
    cards: [['1.6 Microscopy', 'Stain, cover slip, low power + coarse focus first.', 'Draw in pencil; magnification = image ÷ real.'],
      ['1.10 Enzymes and pH', 'Amylase + starch at different pHs, water bath.', 'Iodine every 30 s; rate = 1000 ÷ time.'],
      ['1.16 Osmosis', 'Potato in sugar solutions; blot, weigh before/after.', '% change in mass vs concentration.'],
      ['6.5 Photosynthesis', 'Pondweed; lamp at different distances.', 'Count O₂ bubbles; control temperature.'],
      ['8.11 Respiration', 'Respirometer + soda lime; liquid movement.', 'Glass-bead control; water bath.'],
      ['9.5 Quadrats', 'Random quadrats → population.', 'Belt transect → distribution along a gradient.']],
    flash: [['Independent variable', 'What you change'], ['Dependent variable', 'What you measure'], ['Control variable', 'What you keep the same'], ['Why a glass-bead control?', 'Shows organisms cause the change'], ['Why random quadrats?', 'Avoid bias']],
    gens: [...cpbB],
    learn: { read: ['Every core practical question uses the same ideas: the independent variable (what you change), the dependent variable (what you measure), and control variables (what you keep the same). Learn them for each practical.',
      'Six-mark method questions want a clear sequence: equipment, what you change, what you measure and how, what you keep the same, and how you repeat to get a mean.',
      'Improvements usually mean: smaller intervals, repeats, better control of temperature, or a control experiment.'],
      ex: ['In the photosynthesis practical, name the independent and dependent variables.', ['Independent: what is changed — distance of the lamp (light intensity).', 'Dependent: what is measured — bubbles per minute.'], 'Light intensity; bubbles of O₂ per minute'],
      tip: 'In 6-markers, write the steps in order as a numbered list. Examiners can follow it easily.' } });

  /* ============ Chemistry core practicals ============ */
  const cpcB = bank('cpc', [
    Q(1, 'Core practical 2.11: which method separates the solvent from ink?', 'Simple distillation', ['Filtration', 'Crystallisation', 'Electrolysis'], 'Then chromatography separates the dyes.'),
    Q(1, 'Core practical 3.17: which acid reacts with copper oxide to make copper sulfate?', 'Sulfuric acid', ['Hydrochloric acid', 'Nitric acid', 'Citric acid'], 'Sulfuric acid → sulfate salts.'),
    Q(2, 'Core practical 3.6: how is the pH measured after each addition of calcium hydroxide?', 'With a pH meter or universal indicator paper', ['With limewater', 'With a thermometer', 'By weighing'], 'Stir after each addition.'),
    Q(2, 'Core practical 7.1: in the "disappearing cross" method, what is measured?', 'The time taken for the cross to be hidden by the precipitate', ['The volume of gas made', 'The mass of the flask', 'The pH'], 'Sodium thiosulfate + hydrochloric acid.'),
    Q(2, 'Core practical 3.31: copper electrodes are weighed before and after. What is expected?', 'The anode loses mass and the cathode gains mass', ['Both lose mass', 'Both gain mass', 'No change'], 'Copper moves from anode to cathode.'),
    Q(3, 'Core practical 3.17: why is the copper oxide added until some is left over?', 'To make sure all the acid has reacted', ['To make the crystals bigger', 'To make hydrogen', 'To lower the pH'], 'The excess is then filtered off.', { m: 1 }),
    Q(3, 'Core practical 7.1: why is the same person used to judge when the cross disappears?', 'Judging the end point is subjective, so one person keeps it consistent', ['Other people can\'t see crosses', 'It makes the reaction faster', 'It changes the concentration'], 'A light sensor would be more objective.', { m: 1 }),
    Q(3, 'Core practical 2.11: why is the thermometer bulb at the side arm in distillation?', 'To measure the temperature of the vapour leaving, so you know what is distilling', ['To heat the liquid', 'To cool the condenser', 'To stop the flask cracking'], 'Water distils at 100 °C.', { m: 1 }),
    Q(3, 'Core practical 3.31: a current of 0.5 A is used. How could the experiment be extended?', 'Repeat with different currents and plot mass change against current', ['Use a different colour solution', 'Use plastic electrodes', 'Stop weighing the electrodes'], 'Mass change is proportional to current × time.', { m: 2 })
  ]);
  const cpChem = T({ id: 'sc-cp-chem', pmt: ['c2', 'c3', 'c7', 'cx'], title: 'Chemistry Core Practicals', grade: '3–8', spec: ['C2.11', 'C3.6', 'C3.17', 'C3.31', 'C7.1'],
    blurb: 'The five Chemistry core practicals: ink, pH curves, copper sulfate, electrolysis and rates.',
    videos: [],
    cards: [['2.11 Ink', 'Simple distillation collects the solvent.', 'Chromatography separates the dyes (pencil start line).'],
      ['3.6 pH change', 'Add Ca(OH)₂ to HCl bit by bit.', 'Measure pH each time; plot pH against mass added.'],
      ['3.17 Copper sulfate', 'Warm H₂SO₄ + excess CuO.', 'Filter, evaporate some water, crystallise.'],
      ['3.31 Electrolysis', 'CuSO₄ with inert then copper electrodes.', 'Weigh electrodes: anode loses, cathode gains.'],
      ['7.1 Rates', 'Gas syringe or mass loss (marble + acid).', 'Disappearing cross (thiosulfate + acid).']],
    flash: [['Separate solvent from ink', 'Simple distillation'], ['Why excess CuO?', 'React all the acid'], ['Disappearing cross reactants', 'Sodium thiosulfate + hydrochloric acid'], ['Copper anode', 'Loses mass']],
    gens: [...cpcB],
    learn: { read: ['2.11: distil ink to collect the solvent, then use chromatography to separate the dyes. 3.6: add calcium hydroxide or calcium oxide to hydrochloric acid in small amounts, measuring pH each time.',
      '3.17: warm sulfuric acid, add copper oxide until in excess, filter, evaporate some water and leave to crystallise. 3.31: electrolyse copper sulfate solution; with copper electrodes the anode loses mass and the cathode gains it.',
      '7.1: follow rate by collecting gas, measuring mass loss, or timing how long a cross takes to disappear as a precipitate forms.'],
      ex: ['Why is the copper sulfate solution not heated to dryness?', ['Heating to dryness can decompose the crystals and gives a powder.', 'Leaving it to crystallise slowly gives larger, hydrated crystals.'], 'To get proper crystals of hydrated copper sulfate'],
      tip: 'For rates practicals, say what you measure AND how often (e.g. every 10 s).' } });

  /* ============ Physics core practicals ============ */
  const cppB = bank('cpp', [
    Q(1, 'Core practical 14.3: what two measurements are needed to find density?', 'Mass and volume', ['Mass and temperature', 'Length and time', 'Force and area'], 'Density = mass ÷ volume.'),
    Q(1, 'Core practical 15.6: what is measured each time a mass is added to the spring?', 'The new length of the spring (to find the extension)', ['The temperature', 'The time it bounces', 'The current'], 'Extension = new length − original length.'),
    Q(2, 'Core practical 10.17: how is the current through a component changed?', 'With a variable resistor', ['By changing the ammeter', 'By heating the wire', 'With a diode only'], 'Record V and I for each setting.'),
    Q(2, 'Core practical 2.19: what measures the acceleration of the trolley?', 'Light gates (or a ticker timer) connected to a data logger', ['A thermometer', 'A newton meter only', 'A ruler only'], 'Two light gates, or one with a double interrupt card.'),
    Q(2, 'Core practical 14.11: how is the energy supplied to the water measured?', 'With a joulemeter (or power × time)', ['With a thermometer', 'With a balance', 'With a ruler'], 'Temperature is measured with a thermometer.'),
    Q(2, 'Core practical 5.9: what must you draw before measuring angles?', 'The normal, at 90° to the surface where the ray enters', ['A line parallel to the block', 'The wavelength', 'A circle round the block'], 'Angles are measured from the normal.'),
    Q(3, 'Core practical 4.17: why measure the length of several waves in a ripple tank and divide?', 'It reduces the uncertainty in the wavelength', ['It makes the waves faster', 'It changes the frequency', 'It is required by law'], 'Using a strobe or photo can "freeze" the waves.', { m: 1 }),
    Q(3, 'Core practical 15.6: why should you read the ruler at eye level?', 'To avoid parallax error', ['To make the spring stretch more', 'Because the masses are heavy', 'To keep the temperature constant'], 'A pointer on the spring also helps.', { m: 1 }),
    Q(3, 'Core practical 14.11: why does the calculated specific heat capacity often come out too HIGH?', 'Some energy is lost to the surroundings, so not all of it heats the water', ['The water gains mass', 'The thermometer is too accurate', 'Energy is created'], 'Insulate the beaker and use a lid.', { m: 2 }),
    Q(3, 'Core practical 10.17: why should the circuit be switched off between readings?', 'So the resistor or lamp doesn\'t heat up and change its resistance', ['To save the battery only', 'Because ammeters need resetting', 'To stop the voltmeter breaking'], 'Temperature affects resistance.', { m: 1 })
  ]);
  const cpPhys = T({ id: 'sc-cp-phys', pmt: ['px', 'p2', 'p10', 'p14'], title: 'Physics Core Practicals', grade: '3–8', spec: ['P2.19', 'P4.17', 'P5.9', 'P10.17', 'P14.3', 'P14.11', 'P15.6'],
    blurb: 'All seven Physics core practicals: F = ma, waves, refraction, I–V graphs, density, heating and springs.',
    videos: [],
    cards: [['2.19 Force & acceleration', 'Trolley + hanging masses + light gates.', 'Change force or mass; measure a.'],
      ['4.17 Waves', 'Ripple tank: λ from several waves, f by counting per second.', 'Solid: tap a rod, find f; v = f × λ.'],
      ['5.9 Refraction', 'Ray box + glass block; draw the normal.', 'Measure angles of incidence and refraction.'],
      ['10.17 I–V graphs', 'Variable resistor; ammeter in series, voltmeter in parallel.', 'Resistor, lamp; series and parallel circuits.'],
      ['14.3 & 14.11', 'Density: balance + ruler or displacement can.', 'SHC: insulated water, heater, joulemeter, thermometer.', 'Ice: temperature–time graph flat at 0 °C.'],
      ['15.6 Springs', 'Add masses; measure length with a ruler at eye level.', 'Plot force vs extension.']],
    flash: [['Measure acceleration with…', 'Light gates'], ['Change current with…', 'A variable resistor'], ['Refraction angles measured from…', 'The normal'], ['Parallax error avoided by…', 'Reading at eye level'], ['Why SHC result is too high', 'Energy lost to surroundings']],
    gens: [...cppB],
    learn: { read: ['2.19: pull a trolley with hanging masses; light gates measure the acceleration. 4.17: measure wavelength and frequency in a ripple tank, or the frequency of a vibrating rod, then v = f × λ. 5.9: shine a ray through a glass block, draw the normal and measure the angles.',
      '10.17: use a variable resistor to change the current and record V and I for a resistor and a filament lamp, and test series and parallel circuits. 14.3: density from mass and volume. 14.11: heat insulated water with a heater and joulemeter to find specific heat capacity; heat ice to see the flat melting section.',
      '15.6: hang masses on a spring and measure the extension at eye level; plot force against extension.'],
      ex: ['Suggest how to reduce energy losses in the SHC practical.', ['Insulate the beaker.', 'Put a lid on top.'], 'Insulation and a lid'],
      tip: 'Common improvements: repeat and average, insulate, read at eye level, use smaller intervals.' } });

  /* ============ Working scientifically ============ */
  const wsB = bank('ws', [
    Q(1, 'What is an anomalous result?', 'A result that doesn\'t fit the pattern of the others', ['The largest result', 'The first result', 'The mean'], 'Leave it out when calculating a mean.'),
    Q(1, 'Why do scientists repeat measurements?', 'To spot anomalies and calculate a more reliable mean', ['To make the experiment longer', 'To change the variable', 'To use up the equipment'], 'Repeatable results are similar when the same person repeats them.'),
    Q(2, 'What does "precise" mean for a set of repeat results?', 'They are close together (little spread)', ['They are close to the true value', 'They are all different', 'They are very large numbers'], 'Accurate = close to the true value.'),
    Q(2, 'What is the resolution of an instrument?', 'The smallest change it can measure', ['Its largest reading', 'How accurate it is', 'Its price'], 'A ruler marked in mm has a resolution of 1 mm.'),
    Q(2, 'What is a hazard?', 'Something that could cause harm', ['A type of variable', 'A repeat reading', 'An anomaly'], 'Risk assessments say how to reduce the risk.'),
    Q(3, 'What does reproducible mean?', 'Similar results are obtained by a different person or with different equipment', ['The same person gets the same result', 'Results are very precise', 'Results are always accurate'], 'Repeatable: same person, same method.', { m: 1 }),
    Q(3, 'How is uncertainty in a set of repeats usually estimated?', 'Half the range (largest − smallest) ÷ 2', ['The mean ÷ 2', 'The largest value', 'The number of repeats'], 'E.g. readings 12, 14, 13 → range 2 → ± 1.', { m: 1 })
  ]);
  const mean = calc('ws-mean', 2, () => { let a; do { a = Array.from({ length: 4 }, () => ri(10, 40)); } while (Math.max(...a) - Math.min(...a) > 6);
    const base = a, out = Math.max(...a) + ri(15, 30), all = shuffle([...base, out]), m = base.reduce((s, x) => s + x, 0) / 4; if (Math.abs(m * 100 - Math.round(m * 100)) > 1e-9) return mean.make();
    return num(`Repeat readings: ${all.join(', ')}. One is anomalous. Calculate the mean, leaving out the anomaly.`, m, [`Anomaly: ${out} (doesn't fit the others)`, `Mean = (${base.join(' + ')}) ÷ 4 = ${base.reduce((s, x) => s + x, 0)} ÷ 4 = ${f(m)}`], { marks: 2 }); });
  const unc = calc('ws-unc', 3, () => { const a = Array.from({ length: 3 }, () => Number((ri(100, 160) / 10).toFixed(1))); if (Math.max(...a) === Math.min(...a)) return unc.make();
    const u = Number(((Math.max(...a) - Math.min(...a)) / 2).toFixed(4));
    return num(`Three repeat times: ${a.map(f).join(' s, ')} s. Estimate the uncertainty (half the range), in s.`, u, [`Range = ${f(Math.max(...a))} − ${f(Math.min(...a))} = ${f(Math.max(...a) - Math.min(...a))} s`, `Uncertainty = range ÷ 2 = ± ${f(u)} s`], { marks: 2 }); });
  const skills = T({ id: 'sc-skills', pmt: ['px', 'cx'], title: 'Working Scientifically', grade: '2–7', spec: ['P1.4', 'B1.4'],
    blurb: 'Variables, accuracy, precision, anomalies, means and uncertainty.',
    videos: [],
    cards: [['Variables', 'Independent: you change it.', 'Dependent: you measure it.', 'Control: you keep it the same.'],
      ['Good data', 'Accurate: close to the true value.', 'Precise: repeats close together.', 'Repeatable / reproducible.'],
      ['Processing', 'Mean: leave out anomalies.', 'Uncertainty ≈ range ÷ 2.', 'Resolution: smallest change an instrument shows.']],
    flash: [['Accurate', 'Close to the true value'], ['Precise', 'Repeats close together'], ['Anomaly', 'Result that doesn\'t fit the pattern'], ['Uncertainty estimate', 'Half the range'], ['Resolution', 'Smallest change an instrument can detect']],
    gens: [...wsB, mean, unc],
    learn: { read: ['Independent variable: what you change. Dependent variable: what you measure. Control variables: what you keep the same for a fair test.',
      'Accurate results are close to the true value. Precise results are close to each other. Repeat readings let you spot anomalies — leave them out of the mean.',
      'Uncertainty can be estimated as half the range of repeat readings. The resolution of an instrument is the smallest change it can show.'],
      ex: ['Readings: 4.2, 4.4, 4.3 s. Mean and uncertainty?', ['Mean = (4.2 + 4.4 + 4.3) ÷ 3 = 4.3 s', 'Range = 4.4 − 4.2 = 0.2 → ± 0.1 s'], '4.3 ± 0.1 s'],
      tip: 'Don\'t confuse accurate and precise — examiners test this every year.' } });

  /* ============ Physics equations: learn vs given ============ */
  const RECALL = [['speed', 'distance ÷ time'], ['acceleration', 'change in velocity ÷ time taken'], ['force', 'mass × acceleration'], ['weight', 'mass × gravitational field strength'], ['momentum', 'mass × velocity'],
    ['change in GPE', 'mass × g × change in height'], ['kinetic energy', '½ × mass × speed²'], ['efficiency', 'useful energy transferred ÷ total energy supplied'], ['wave speed', 'frequency × wavelength'],
    ['work done', 'force × distance moved in the direction of the force'], ['power', 'work done ÷ time taken'], ['energy transferred (electrical)', 'charge × potential difference'], ['charge', 'current × time'],
    ['potential difference', 'current × resistance'], ['electrical power', 'current × potential difference'], ['density', 'mass ÷ volume'], ['force on a spring', 'spring constant × extension']];
  const SHEET = ['v² − u² = 2 × a × x', 'F = (mv − mu) ÷ t', 'E = I × V × t', 'F = B × I × l', 'Vp × Ip = Vs × Is', 'ΔQ = m × c × Δθ', 'Q = m × L', 'E = ½ × k × x²'];
  const RECALL_SYM = ['speed = d ÷ t', 'a = Δv ÷ t', 'F = m × a', 'W = m × g', 'p = m × v', 'ΔGPE = m × g × Δh', 'KE = ½ × m × v²', 'v = f × λ', 'E = F × d', 'P = E ÷ t', 'E = Q × V', 'Q = I × t', 'V = I × R', 'P = I × V', 'P = I² × R', 'ρ = m ÷ V', 'F = k × x'];
  const eqn = calc('eqn-recall', 2, () => { const i = ri(0, RECALL.length - 1), [q, a] = RECALL[i]; const w = shuffle(RECALL.filter((_, j) => j !== i).map(x => x[1]));
    return mc(`Which equation gives ${q}?`, a, w, [`${q[0].toUpperCase() + q.slice(1)} = ${a}`, 'This one must be learnt — it is NOT on the equation sheet.']); });
  const onSheet = calc('eqn-sheet', 3, () => { const given = pick([true, false]), e = given ? pick(SHEET) : pick(RECALL_SYM), ans = given ? 'Given on the equation sheet' : 'Must be learnt (recall)';
    return mc(`In Combined Science Physics, is "${e}" given on the equation sheet, or must you learn it?`, ans, [given ? 'Must be learnt (recall)' : 'Given on the equation sheet', 'It is not in the specification', 'Only needed for Foundation tier'],
      ['Given: v² − u² = 2ax, F = (mv − mu) ÷ t, E = IVt, F = BIl, VpIp = VsIs, ΔQ = mcΔθ, Q = mL, E = ½kx².', 'Everything else must be learnt.'], { marks: 1 }); });
  const eqB = bank('eqx', [
    Q(1, 'What is the unit of power?', 'Watt (W)', ['Joule (J)', 'Newton (N)', 'Volt (V)'], '1 W = 1 J/s.'),
    Q(1, 'What is the unit of charge?', 'Coulomb (C)', ['Ampere (A)', 'Volt (V)', 'Ohm (Ω)'], 'Q = I × t.'),
    Q(2, 'What is the unit of momentum?', 'kg m/s', ['N', 'J', 'kg/m³'], 'p = m × v.'),
    Q(2, 'What is the unit of the spring constant?', 'N/m', ['N', 'm/N', 'J'], 'k = F ÷ x.'),
    Q(3, 'What is the unit of specific heat capacity?', 'J/kg °C', ['J/kg', 'J/°C', 'kg/m³'], 'ΔQ = m × c × Δθ.', { m: 1 }),
    Q(3, 'What is the unit of magnetic flux density (B)?', 'Tesla (T)', ['Newton (N)', 'Weber per second', 'Henry (H)'], 'F = B × I × l.', { m: 1 })
  ]);
  const equations = T({ id: 'sc-equations', pmt: ['p1', 'px'], title: 'Physics Equations to Learn', grade: '3–9', spec: ['P1.1', 'P1.3'],
    blurb: 'The equations you must recall, the 8 given on the sheet, and their units.',
    videos: [],
    cards: [['Recall (motion & energy)', 'speed = d ÷ t · a = Δv ÷ t', 'F = ma · W = mg · p = mv', 'ΔGPE = mgΔh · KE = ½mv²', 'efficiency = useful ÷ total'],
      ['Recall (waves, work, power)', 'v = fλ · E = F × d · P = E ÷ t'],
      ['Recall (electricity, matter)', 'E = QV · Q = It · V = IR', 'P = IV · P = I²R', 'ρ = m ÷ V · F = kx'],
      ['Given on the sheet', 'v² − u² = 2ax · F = (mv − mu) ÷ t', 'E = IVt · F = BIl · VpIp = VsIs', 'ΔQ = mcΔθ · Q = mL · E = ½kx²']],
    flash: [['Kinetic energy', '½ × m × v²'], ['Change in GPE', 'm × g × Δh'], ['Wave speed', 'f × λ'], ['Charge', 'I × t'], ['Electrical power (two forms)', 'I × V and I² × R'], ['Density', 'm ÷ V'], ['Is ΔQ = mcΔθ given?', 'Yes — on the equation sheet']],
    gens: [...eqB, eqn, onSheet],
    learn: { read: ['Combined Science Physics has a set of equations you must learn by heart, and 8 that are printed on the equation sheet in the exam. Equations that you must learn are worth drilling every day.',
      'Learn: speed = d ÷ t, a = Δv ÷ t, F = ma, W = mg, p = mv, ΔGPE = mgΔh, KE = ½mv², efficiency, v = fλ, E = Fd, P = E ÷ t, E = QV, Q = It, V = IR, P = IV, P = I²R, ρ = m ÷ V, F = kx.',
      'Given: v² − u² = 2ax, F = (mv − mu) ÷ t, E = IVt, F = BIl, VpIp = VsIs, ΔQ = mcΔθ, Q = mL, E = ½kx². You still need to know when to use them.'],
      ex: ['Which equation links power, current and resistance?', ['Power equations: P = IV and P = I²R.', 'Current and resistance → P = I²R.'], 'P = I² × R'],
      tip: 'Write all the recall equations from memory once a day until you can do it in under 3 minutes.' } });

  register('s14', [cpBio, cpChem, cpPhys, skills, equations]);
})();
