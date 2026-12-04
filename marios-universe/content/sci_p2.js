/* Atomos — Physics, Regions 11–13: Light & EM spectrum (5), Radioactivity (6), Energy & forces (8, 9), Electricity (10), Magnetism (12), Induction (13), Particle model (14), Forces & matter (15). g = 10 N/kg. */
(function () {
  const { V, Q, bank, calc, ids, f, T, register, ri, pick, mc, num, shuffle, round } = window.SCQ;

  /* ============ P5.7–5.24 Electromagnetic spectrum ============ */
  const emB = bank('em', [
    Q(1, 'Which EM wave has the longest wavelength?', 'Radio waves', ['Gamma rays', 'X-rays', 'Visible light'], 'Order: radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma.'),
    Q(1, 'Which EM wave is used for cooking and satellite communication?', 'Microwaves', ['Radio waves', 'Ultraviolet', 'Gamma rays'], 'Microwaves are absorbed by water molecules in food.'),
    Q(1, 'Which EM wave is used to see broken bones?', 'X-rays', ['Infrared', 'Radio waves', 'Microwaves'], 'X-rays pass through soft tissue but are absorbed by bone.'),
    Q(1, 'What type of wave are all EM waves?', 'Transverse', ['Longitudinal', 'Sound', 'Seismic'], 'They all travel at the same speed in a vacuum.'),
    Q(2, 'Across the EM spectrum from radio to gamma…', 'Wavelength decreases and frequency increases', ['Wavelength increases and frequency decreases', 'Both increase', 'Speed increases'], 'The spectrum is continuous.'),
    Q(2, 'Which part of the EM spectrum can the human eye detect?', 'Only visible light', ['Infrared and visible', 'All of it', 'Ultraviolet only'], 'Our eyes detect a very limited range of frequencies.'),
    Q(2, 'Which is a use of infrared?', 'Thermal imaging cameras and remote controls', ['Sterilising food', 'Seeing broken bones', 'Security marking'], 'Also cooking, and optical fibres.'),
    Q(2, 'Which is a use of gamma rays?', 'Sterilising food and medical equipment', ['TV broadcasting', 'Remote controls', 'Mobile phones'], 'Also detecting and treating cancer.'),
    Q(2, 'Which harmful effect is caused by ultraviolet?', 'Damage to skin cells and eyes, which can cause skin cancer', ['Internal heating of body cells', 'No harm at all', 'Bone fractures'], 'Microwaves: internal heating. Infrared: skin burns. X-rays and gamma: mutations and cancer.'),
    Q(3, 'Why do EM waves refract when they enter glass?', 'They travel at different speeds in different materials', ['They change frequency', 'They are longitudinal', 'Glass absorbs all of them'], 'Slower in glass → bends towards the normal.', { m: 2 }),
    Q(3, 'Why are X-rays and gamma rays more dangerous than radio waves?', 'They have higher frequency, so more energy, and are ionising', ['They have longer wavelengths', 'They travel faster', 'They are sound waves'], 'Danger increases with frequency.', { m: 2 }),
    Q(3, 'How are radio waves produced?', 'By oscillations (alternating currents) in electrical circuits', ['By nuclear decay', 'By hot objects only', 'By electrons falling between shells only'], 'Radio waves can also induce oscillations in an aerial.', { m: 1 }),
    Q(3, 'In core practical 5.9, what is measured?', 'The angles of incidence and refraction as light passes through a glass block', ['The speed of sound in glass', 'The mass of the glass block', 'The temperature of the light'], 'Trace the rays, draw the normal, use a protractor.', { m: 2 }),
    Q(3, 'Where does gamma radiation come from?', 'Changes in the nucleus of an atom', ['Electrons moving between shells', 'Alternating current in an aerial', 'Hot surfaces only'], 'Changes in atoms and nuclei can produce or absorb radiation across a wide range of frequencies.', { m: 1 })
  ]);
  const ORDER = ['radio waves', 'microwaves', 'infrared', 'visible light', 'ultraviolet', 'X-rays', 'gamma rays'];
  const emOrd = calc('em-ord', 2, () => { let a = ri(0, 6), b = ri(0, 6); while (b === a) b = ri(0, 6); const p = pick(['higher frequency', 'longer wavelength', 'shorter wavelength', 'lower frequency']);
    const hi = p === 'higher frequency' || p === 'shorter wavelength', ans = hi ? ORDER[Math.max(a, b)] : ORDER[Math.min(a, b)], other = ans === ORDER[a] ? ORDER[b] : ORDER[a];
    const cap = (s) => s[0].toUpperCase() + s.slice(1);
    return mc(`Which has the ${p}: ${ORDER[a]} or ${ORDER[b]}?`, cap(ans), [cap(other), 'They are the same', 'It depends on the speed'], ['Order (long wavelength, low frequency → short wavelength, high frequency): radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma.', cap(ans)]); });
  const emSpeed = calc('em-wave', 3, () => { const fq = pick([1, 2, 3, 5, 6, 10, 15, 20, 30]), l = 30 / fq;
    return num(`A radio wave has a frequency of ${fq} × 10⁷ Hz. EM waves travel at 3 × 10⁸ m/s. Calculate its wavelength in m.`, l, ['λ = v ÷ f', `(3 × 10⁸) ÷ (${fq} × 10⁷) = 30 ÷ ${fq} = ${f(l)} m`], { marks: 2 }); });
  const em = T({ id: 'sc-em', pmt: ['p5'], title: 'The Electromagnetic Spectrum', grade: '2–8', spec: ['P5.7', 'P5.8', 'P5.9', 'P5.10', 'P5.11', 'P5.12', 'P5.13', 'P5.14', 'P5.20', 'P5.21', 'P5.22', 'P5.23', 'P5.24'],
    blurb: 'The order of EM waves, their uses and dangers, and the glass block core practical.',
    videos: [V('zx0UIMA2-bA', 'Electromagnetic waves', ['em-1', 'em-2', 'em-ord']), V('a272XhMzzCI', 'Radio waves', ['em-1', 'em-3']), V('JUWfr251540', 'Microwaves and infrared', ['em-1', 'em-2']), V('N9yEWOlkDzI', 'Visible and ultraviolet', ['em-2']), V('kp8sBmEqY28', 'X-rays and gamma rays', ['em-1', 'em-3'])],
    cards: [['EM waves', 'Transverse, same speed in a vacuum (3 × 10⁸ m/s).', 'Transfer energy from source to observer.'],
      ['Order', 'Radio → microwaves → infrared → visible → UV → X-rays → gamma.', 'Wavelength ↓, frequency ↑.'],
      ['Uses', 'Radio: broadcasting. Microwaves: cooking, satellites.', 'IR: thermal imaging, remote controls. Visible: fibre optics.', 'UV: security marking, lamps. X-rays: bones. Gamma: sterilising, cancer.'],
      ['Dangers', 'Microwaves: internal heating.', 'IR: skin burns. UV: skin cancer, eye damage.', 'X-rays, gamma: ionising → mutations, cancer.'],
      ['Core practical 5.9', 'Ray through a rectangular glass block.', 'Measure angles of incidence and refraction from the normal.']],
    flash: [['Longest wavelength', 'Radio waves'], ['Highest frequency', 'Gamma rays'], ['Speed of EM waves in a vacuum', '3 × 10⁸ m/s'], ['Use of X-rays', 'Imaging bones'], ['Danger of UV', 'Skin cancer, eye damage'], ['Radio waves produced by', 'Oscillations in electrical circuits']],
    gens: [...emB, emOrd, emSpeed],
    learn: { read: ['EM waves are transverse and all travel at the same speed in a vacuum (3 × 10⁸ m/s). They transfer energy from a source to an observer. The spectrum is continuous: radio, microwaves, infrared, visible, ultraviolet, X-rays, gamma — wavelength gets shorter and frequency higher. Our eyes only detect visible light.',
      'EM waves change speed in different materials, so they refract. Materials can absorb, transmit, refract or reflect them depending on wavelength. Core practical: shine a ray through a glass block and measure the angles of incidence and refraction.',
      'Uses: radio (broadcasting), microwaves (cooking, satellites), infrared (thermal imaging, remote controls), visible (fibre optics), UV (security marking, lamps), X-rays (seeing bones), gamma (sterilising, cancer treatment). The higher the frequency, the more dangerous: UV damages skin and eyes; X-rays and gamma are ionising and can cause cancer.',
      'Radio waves are made by oscillating currents in circuits. Changes inside atoms and nuclei produce radiation too — gamma rays come from the nucleus.'],
      ex: ['Which is more dangerous, infrared or ultraviolet? Why?', ['UV has a higher frequency.', 'Higher frequency → more energy → more damage.'], 'Ultraviolet'],
      tip: 'Mnemonic for the order: "Rich Men In Vegas Use eXpensive Gadgets".' } });

  /* ============ P6.1–6.17 Atoms and radiation ============ */
  const radB = bank('rad', [
    Q(1, 'What is an alpha particle?', '2 protons and 2 neutrons (a helium nucleus)', ['A fast electron', 'An electromagnetic wave', 'A single neutron'], 'Alpha is the most ionising and least penetrating.'),
    Q(1, 'What stops alpha particles?', 'A sheet of paper (or skin, or a few cm of air)', ['A few mm of aluminium', 'Thick lead', 'Nothing can stop them'], 'Beta: a few mm of aluminium. Gamma: thick lead or concrete.'),
    Q(1, 'What is background radiation?', 'Low-level radiation around us all the time', ['Radiation from mobile phones only', 'Radiation only from nuclear power stations', 'Heat from the Sun'], 'Sources: radon gas, rocks, cosmic rays, food, medical uses.'),
    Q(1, 'How can ionising radiation be detected?', 'A Geiger–Müller tube or photographic film', ['A thermometer', 'A voltmeter', 'A newton meter'], 'GM tubes count the radiation.'),
    Q(2, 'What is a beta-minus (β⁻) particle?', 'A fast-moving electron from the nucleus', ['A helium nucleus', 'A positron', 'A gamma ray'], 'Beta-plus (β⁺) is a positron.'),
    Q(2, 'Which radiation is the most penetrating?', 'Gamma', ['Alpha', 'Beta', 'They are all the same'], 'Gamma is an EM wave and the least ionising.'),
    Q(2, 'Why is radioactive decay described as random?', 'You can\'t predict when a particular nucleus will decay', ['It only happens at night', 'It depends on temperature', 'All nuclei decay at the same time'], 'But the half-life of a large sample is predictable.'),
    Q(2, 'How do atoms form positive ions?', 'By losing one or more outer electrons', ['By gaining protons', 'By losing neutrons', 'By gaining electrons'], 'This is ionisation.'),
    Q(2, 'What happens when an electron absorbs EM radiation?', 'It moves to a higher energy level (further orbit)', ['It leaves the nucleus', 'It becomes a proton', 'It moves to a lower orbit'], 'When it falls back, it emits radiation.'),
    Q(3, 'What did Rutherford\'s alpha scattering experiment show?', 'Most of the atom is empty space with a tiny, dense, positive nucleus', ['Atoms are solid spheres', 'Electrons are spread through positive charge', 'Atoms have no charge'], 'Most alphas went straight through; a few bounced back.', { m: 2 }),
    Q(3, 'Which model came straight before Rutherford\'s nuclear model?', 'The plum pudding model (Thomson)', ['The Bohr model', 'Dalton\'s solid sphere', 'The quantum model'], 'Bohr then added electrons in fixed orbits.', { m: 1 }),
    Q(3, 'Rank alpha, beta and gamma from MOST to LEAST ionising.', 'Alpha, beta, gamma', ['Gamma, beta, alpha', 'Beta, alpha, gamma', 'All equal'], 'The most ionising is the least penetrating.', { m: 1 }),
    Q(3, 'What is the typical size of an atom?', 'About 1 × 10⁻¹⁰ m', ['About 1 × 10⁻³ m', 'About 1 × 10⁻²⁰ m', 'About 1 m'], 'The nucleus is far smaller still.', { m: 1 })
  ]);
  const NUC = [['carbon', 'C', 6, 12, 14], ['oxygen', 'O', 8, 16, 18], ['uranium', 'U', 92, 235, 238], ['radium', 'Ra', 88, 226, 226], ['iodine', 'I', 53, 131, 127], ['cobalt', 'Co', 27, 60, 59], ['strontium', 'Sr', 38, 90, 88], ['potassium', 'K', 19, 40, 39]];
  const nucCount = calc('rad-nuc', 2, () => { const [n, s, z, a] = pick(NUC), what = pick(['protons', 'neutrons']);
    return num(`An isotope of ${n} has atomic number ${z} and mass number ${a}. How many ${what} are in its nucleus?`, what === 'protons' ? z : a - z, [what === 'protons' ? `Protons = atomic number = ${z}` : `Neutrons = mass number − atomic number = ${a} − ${z} = ${a - z}`]); });
  const rad = T({ id: 'sc-radiation', pmt: ['p6'], title: 'Atoms & Nuclear Radiation', grade: '2–7', spec: ['P6.1', 'P6.2', 'P6.3', 'P6.4', 'P6.5', 'P6.6', 'P6.7', 'P6.8', 'P6.9', 'P6.10', 'P6.11', 'P6.12', 'P6.13', 'P6.14', 'P6.15', 'P6.16', 'P6.17'],
    blurb: 'Atomic structure, alpha, beta and gamma, background radiation and models of the atom.',
    videos: [V('Q8y4x5EElm8', 'Development of the model of the atom', ['rad-3']), V('GTpo1nAZqFE', 'Atomic structure, isotopes and shells', ['rad-2', 'rad-nuc']), V('1ui5YnYkYpc', 'Alpha, beta and gamma radiation', ['rad-1', 'rad-2'])],
    cards: [['The atom', 'Tiny dense nucleus (protons + neutrons) holds most of the mass.', 'Atom ≈ 10⁻¹⁰ m.', 'Electrons in orbits; absorb radiation → move up; emit → move down.'],
      ['Particles', 'Proton +1 mass 1; neutron 0 mass 1.', 'Electron −1, positron +1 (tiny mass).'],
      ['Alpha, beta, gamma', 'α: 2p + 2n. Stopped by paper. Most ionising.', 'β⁻: electron, β⁺: positron. Stopped by mm of aluminium.', 'γ: EM wave. Thick lead. Least ionising.'],
      ['Background radiation', 'Radon gas, rocks, cosmic rays, food, medical.', 'Detect with GM tube or photographic film.'],
      ['Atomic models', 'Plum pudding → Rutherford (nucleus) → Bohr (orbits).', 'Alpha scattering: most pass through, a few bounce back.']],
    flash: [['Alpha particle', '2 protons + 2 neutrons'], ['Beta-minus particle', 'Fast electron from the nucleus'], ['Stops alpha', 'Paper'], ['Stops beta', 'A few mm of aluminium'], ['Most penetrating', 'Gamma'], ['Detector', 'Geiger–Müller tube']],
    gens: [...radB, nucCount],
    learn: { read: ['An atom has a tiny, dense, positive nucleus (protons and neutrons) with electrons in orbits around it. Atoms are about 10⁻¹⁰ m across. Electrons move to higher orbits when they absorb EM radiation and fall back when they emit it. Atoms lose outer electrons to form positive ions.',
      'Unstable nuclei decay randomly, giving out alpha (2 protons + 2 neutrons), beta-minus (an electron), beta-plus (a positron), gamma (an EM wave) or neutrons. Alpha is the most ionising but is stopped by paper; beta by a few mm of aluminium; gamma needs thick lead.',
      'Background radiation is always around us: radon gas, rocks, cosmic rays, food and medical uses. It is detected with a Geiger–Müller tube or photographic film.',
      'Models of the atom changed with evidence: the plum pudding model was replaced after Rutherford\'s alpha scattering showed a small dense nucleus; Bohr added electrons in fixed orbits.'],
      ex: ['An isotope of carbon has atomic number 6 and mass number 14. How many neutrons?', ['Neutrons = mass number − atomic number', '14 − 6'], '8'],
      tip: 'Ionising and penetrating are opposites: alpha is the most ionising, gamma the most penetrating.' } });

  /* ============ P6.18–6.32 Decay equations, half-life, safety ============ */
  const dcB = bank('dc', [
    Q(1, 'What is the unit of activity?', 'Becquerel (Bq)', ['Hertz (Hz)', 'Joule (J)', 'Sievert only'], '1 Bq = 1 decay per second.'),
    Q(1, 'What is half-life?', 'The time for half the unstable nuclei in a sample to decay', ['Half the time an atom exists', 'The time for all nuclei to decay', 'Half the mass of the sample'], 'It is also the time for the activity to halve.'),
    Q(2, 'What happens to the nucleus in beta-minus decay?', 'A neutron turns into a proton and an electron', ['A proton turns into a neutron and a positron', 'It loses 2 protons and 2 neutrons', 'Nothing changes'], 'Mass number same; atomic number +1.'),
    Q(2, 'What happens in beta-plus decay?', 'A proton turns into a neutron and a positron', ['A neutron turns into a proton', 'An alpha particle is emitted', 'An electron is absorbed'], 'Mass number same; atomic number −1.'),
    Q(2, 'What happens to the mass and atomic numbers when gamma is emitted?', 'Neither changes', ['Both fall', 'Mass number falls by 4', 'Atomic number rises by 1'], 'Gamma is released when the nucleus rearranges to lose energy.'),
    Q(2, 'What is the difference between contamination and irradiation?', 'Contamination: radioactive material gets on or in something. Irradiation: exposed to radiation from outside', ['They mean the same', 'Irradiation makes things radioactive', 'Contamination only uses gamma'], 'Irradiated objects do not become radioactive.'),
    Q(3, 'Which is a precaution when handling radioactive sources?', 'Use tongs, keep exposure time short and store in lead-lined boxes', ['Hold the source close to your eyes', 'Leave it uncovered', 'Use bare hands'], 'Limit time, increase distance, use shielding.', { m: 1 }),
    Q(3, 'Why do workers have dose limits?', 'Ionising radiation can damage cells and cause mutations and cancer', ['Radiation makes them tired', 'Radiation is always safe in small amounts', 'To save money'], 'Patients may accept higher doses when the benefit (e.g. cancer treatment) outweighs the risk.', { m: 1 }),
    Q(3, 'Why can\'t you predict when one nucleus will decay, but can predict the half-life of a sample?', 'Decay is random for each nucleus, but huge numbers average out', ['Half-life depends on temperature', 'Each nucleus decays on a timer', 'Samples are not radioactive'], 'Statistics work for large numbers.', { m: 2 })
  ]);
  const hl = calc('dc-hl', 2, () => { const a0 = pick([400, 800, 1200, 1600, 2000, 3200, 6400]), h = pick([2, 3, 5, 6, 8, 10, 20]), n = pick([1, 2, 3, 4]), u = pick(['hours', 'days', 'minutes']);
    return num(`A sample has an activity of ${f(a0)} Bq and a half-life of ${h} ${u}. What will its activity be after ${n * h} ${u}?`, a0 / 2 ** n,
      [`Number of half-lives = ${n * h} ÷ ${h} = ${n}`, `Halve ${n} time${n > 1 ? 's' : ''}: ${f(a0)} ÷ ${2 ** n}`, `= ${f(a0 / 2 ** n)} Bq`], { marks: 2 }); });
  const hl2 = calc('dc-find', 3, () => { const a0 = pick([640, 800, 960, 1600, 3200]), h = pick([2, 4, 5, 8, 15, 30]), n = pick([2, 3, 4]);
    return num(`The activity of a sample falls from ${f(a0)} Bq to ${f(a0 / 2 ** n)} Bq in ${n * h} minutes. Calculate the half-life in minutes.`, h,
      [`${f(a0)} → ${f(a0 / 2 ** n)} is ${n} halvings (÷ ${2 ** n}).`, `Half-life = ${n * h} ÷ ${n} = ${h} minutes`], { marks: 3 }); });
  // Real decay modes for each nuclide
  const MOTHER = [['uranium-238', 92, 238, 'alpha'], ['radium-226', 88, 226, 'alpha'], ['polonium-210', 84, 210, 'alpha'], ['thorium-232', 90, 232, 'alpha'], ['americium-241', 95, 241, 'alpha'],
    ['carbon-14', 6, 14, 'beta-minus'], ['strontium-90', 38, 90, 'beta-minus'], ['iodine-131', 53, 131, 'beta-minus'], ['cobalt-60', 27, 60, 'beta-minus'], ['sodium-22', 11, 22, 'beta-plus'],
    ['fluorine-18', 9, 18, 'beta-plus'], ['technetium-99m', 43, 99, 'gamma']];
  const decayEq = calc('dc-eq', 3, () => { const [s, z, a, t] = pick(MOTHER), ask = pick(['mass', 'atomic']);
    const na = t === 'alpha' ? a - 4 : a, nz = t === 'alpha' ? z - 2 : t === 'beta-minus' ? z + 1 : t === 'beta-plus' ? z - 1 : z;
    return num(`A nucleus with mass number ${a} and atomic number ${z} (${s}) undergoes ${t} decay. What is the ${ask} number of the new nucleus?`, ask === 'mass' ? na : nz,
      [{ alpha: 'Alpha: mass number −4, atomic number −2.', 'beta-minus': 'β⁻: mass number same, atomic number +1.', 'beta-plus': 'β⁺: mass number same, atomic number −1.', gamma: 'Gamma: no change to either number.' }[t], `New nucleus: mass number ${na}, atomic number ${nz}`], { marks: 2 }); });
  const decay = T({ id: 'sc-decay', pmt: ['p6'], title: 'Decay, Half-Life & Safety', grade: '3–9', spec: ['P6.18', 'P6.19', 'P6.20', 'P6.21', 'P6.22', 'P6.23', 'P6.24', 'P6.25', 'P6.26', 'P6.27', 'P6.29', 'P6.31', 'P6.32'],
    blurb: 'Nuclear equations, activity and half-life, and the dangers of ionising radiation.',
    videos: [V('v7_9DoCLRKk', 'Nuclear decay equations', ['dc-eq', 'dc-1']), V('wvgT52mwM3Y', 'Radioactive decay and half-life', ['dc-hl', 'dc-find', 'dc-1']), V('_5xzIfB_cbM', 'Why radiation is harmful', ['dc-2', 'dc-3'])],
    cards: [['Decay changes', 'α: mass −4, atomic −2.', 'β⁻: neutron → proton + electron; atomic +1.', 'β⁺: proton → neutron + positron; atomic −1.', 'γ: no change. Neutron: mass −1.'],
      ['Activity', 'Decays per second, in becquerels (Bq).', 'Falls over time.'],
      ['Half-life', 'Time for half the nuclei (or the activity) to halve.', 'Random for one nucleus; predictable for many.'],
      ['Safety', 'Ionising radiation → cell damage, mutations, cancer.', 'Time short, distance far, shielding. Dose limits.', 'Contamination (on/in) vs irradiation (exposed).']],
    flash: [['Unit of activity', 'Becquerel (Bq)'], ['Half-life', 'Time for activity to halve'], ['Alpha decay changes', 'Mass −4, atomic −2'], ['β⁻ decay changes', 'Atomic +1, mass same'], ['Irradiation', 'Exposure to radiation from outside'], ['Contamination', 'Radioactive material on or inside an object']],
    gens: [...dcB, hl, hl2, decayEq],
    learn: { read: ['In alpha decay the nucleus loses 2 protons and 2 neutrons: mass number −4, atomic number −2. In β⁻ decay a neutron becomes a proton and an electron: atomic number +1. In β⁺ decay a proton becomes a neutron and a positron: atomic number −1. Gamma emission changes neither number. Both sides of a nuclear equation must balance.',
      'Activity is the number of decays per second, measured in becquerels (Bq). Half-life is the time taken for half the unstable nuclei — or the activity — to halve. One nucleus decays randomly, but a large sample follows the half-life.',
      'Ionising radiation can damage cells, causing mutations and cancer. Keep exposure time short, stay far away and use shielding; workers have dose limits. Contamination means radioactive material gets on or into something; irradiation means being exposed to radiation from outside (the object doesn\'t become radioactive).'],
      ex: ['800 Bq, half-life 3 days. Activity after 9 days?', ['9 ÷ 3 = 3 half-lives', '800 → 400 → 200 → 100'], '100 Bq'],
      tip: 'Count the halvings one at a time on paper — it\'s easy to halve once too many.' } });

  register('s11', [em, rad, decay]);

  /* ============ P8.1–8.15, P9.1–9.5, 9.10 Work, power, forces ============ */
  const wkB = bank('wk', [
    Q(1, 'What is the unit of work done?', 'Joule (J)', ['Watt (W)', 'Newton (N)', 'Pascal (Pa)'], 'Work done = energy transferred.'),
    Q(1, 'What is power?', 'The rate of energy transfer (energy per second)', ['The total energy used', 'The force on an object', 'The speed of an object'], '1 watt = 1 joule per second.'),
    Q(1, 'Which is a non-contact force?', 'Gravitational force', ['Friction', 'Air resistance', 'Tension'], 'Non-contact: gravitational, magnetic, electrostatic.'),
    Q(2, 'Work is done when…', 'A force moves an object through a distance', ['An object stays still', 'A force acts at right angles to motion only', 'Energy is destroyed'], 'Work done = force × distance moved in the direction of the force.'),
    Q(2, 'What is a resultant force?', 'The single force that has the same effect as all the forces acting', ['The biggest force', 'The weight of an object', 'Friction only'], 'If it is zero, the forces are balanced.'),
    Q(2, 'Energy can be transferred by…', 'A force doing work, an electric current, or heating', ['Only heating', 'Only light', 'Only sound'], 'These are the three main ways.'),
    Q(3, 'What does a free body diagram show?', 'All the forces acting on one object, as arrows from the object', ['The path the object takes', 'Energy stores', 'Only the weight'], 'Arrow length shows size; direction shows direction.', { m: 1 }),
    Q(3, 'Forces of 8 N east and 5 N west act on an object. What is the resultant?', '3 N east', ['13 N east', '3 N west', '0 N'], 'Opposite directions: subtract.', { m: 1 }),
    Q(3, 'A box is pushed along a floor. Where does the work done against friction go?', 'It is transferred to thermal energy, warming the box and floor', ['It is destroyed', 'It becomes the box\'s mass', 'It turns into light'], 'Lubrication reduces friction and the energy wasted.', { m: 1 })
  ]);
  const wd = calc('wk-wd', 1, () => { const F = pick([5, 10, 20, 25, 40, 50, 150, 200]), d = pick([2, 3, 5, 8, 10, 12, 1.5]);
    return num(`A force of ${F} N pushes a box ${f(d)} m. Calculate the work done in J.`, F * d, ['Work done = force × distance', `${F} × ${f(d)} = ${f(F * d)} J`]); });
  const pw = calc('wk-p', 2, () => { const P = pick([20, 40, 50, 60, 100, 250, 500, 1200, 2000]), t = pick([2, 5, 10, 20, 30, 60]), E = P * t, ask = pick(['P', 'E']);
    if (ask === 'P') return num(`A motor transfers ${f(E)} J of energy in ${t} s. Calculate its power in W.`, P, ['P = E ÷ t', `${f(E)} ÷ ${t} = ${f(P)} W`]);
    return num(`A ${P} W heater is switched on for ${t} s. How much energy does it transfer, in J?`, E, ['E = P × t', `${P} × ${t} = ${f(E)} J`], { marks: 2 }); });
  const res = calc('wk-res', 2, () => { const a = ri(2, 30), b = ri(2, 30); if (a === b) return res.make(); const d = Math.abs(a - b), dir = a > b ? 'right' : 'left';
    return num(`Two forces act on a trolley: ${a} N to the right and ${b} N to the left. What is the size of the resultant force, in N? (It acts to the ${dir}.)`, d, ['Opposite directions: subtract.', `${Math.max(a, b)} − ${Math.min(a, b)} = ${d} N to the ${dir}`]); });
  const lift = calc('wk-lift', 3, () => { const m = pick([2, 5, 10, 20, 50, 60, 80]), h = pick([2, 3, 4, 5, 10]), t = pick([2, 4, 5, 8, 10, 20]), E = m * 10 * h, P = E / t; if (Math.abs(P * 100 - Math.round(P * 100)) > 1e-9) return lift.make();
    return num(`A motor lifts a ${m} kg load ${h} m in ${t} s. Calculate the power output in W. (g = 10 N/kg)`, P,
      [`Work done = weight × height = ${m} × 10 × ${h} = ${f(E)} J`, `P = E ÷ t = ${f(E)} ÷ ${t} = ${f(P)} W`], { marks: 3 }); });
  const work = T({ id: 'sc-work', pmt: ['p8', 'p9'], title: 'Work, Power & Resultant Forces', grade: '2–8', spec: ['P8.1', 'P8.2', 'P8.3', 'P8.4', 'P8.5', 'P8.6', 'P8.7', 'P8.8', 'P8.9', 'P8.10', 'P8.11', 'P8.12', 'P8.13', 'P8.14', 'P8.15', 'P9.1', 'P9.2', 'P9.3', 'P9.4', 'P9.5', 'P9.10'],
    blurb: 'Work done, power, contact and non-contact forces, vector diagrams and resultant forces.',
    videos: [V('Pf5EHVxc4XI', 'Power and work done', ['wk-wd', 'wk-p', 'wk-1']), V('xdrE0kP8GTM', 'Contact and non-contact forces', ['wk-1']), V('SYU1TKQru1c', 'Free body diagrams and resultant forces', ['wk-res', 'wk-3']), V('D0Hkd5TaaTQ', 'Scalar and vector quantities', ['wk-2'])],
    cards: [['Work done', 'Work = force × distance (E = F × d).', '1 J = 1 N m.', 'Energy transferred = work done.'],
      ['Power', 'P = E ÷ t.', '1 W = 1 J/s.'],
      ['Energy transfers', 'By forces (work), electric current, heating.', 'Some energy always dissipated.'],
      ['Forces', 'Contact: friction, air resistance, tension, normal.', 'Non-contact: gravitational, magnetic, electrostatic.', 'Forces are vectors.'],
      ['Resultant force', 'Same direction: add. Opposite: subtract.', 'Zero resultant = balanced (equilibrium).', 'Free body diagrams; scale drawings to resolve.']],
    flash: [['Work done =', 'Force × distance'], ['Power =', 'Energy ÷ time'], ['1 watt', '1 joule per second'], ['Non-contact forces', 'Gravitational, magnetic, electrostatic'], ['Resultant of 10 N right and 4 N left', '6 N right']],
    gens: [...wkB, wd, pw, res, lift],
    learn: { read: ['Energy can be transferred by a force doing work, by an electric current, or by heating. Work done = force × distance moved in the direction of the force (E = F × d); 1 joule = 1 newton metre. Work against friction is dissipated as heat.',
      'Power is the rate of energy transfer: P = E ÷ t, measured in watts (1 W = 1 J/s).',
      'Forces are vectors. Contact forces include friction, air resistance and tension; non-contact forces are gravitational, magnetic and electrostatic. The resultant force replaces all the forces: add forces in the same direction, subtract opposite ones. Zero resultant means balanced forces. Free body diagrams show all forces on one object.'],
      ex: ['A 50 kg box is lifted 2 m. How much work is done? (g = 10 N/kg)', ['Force = weight = 50 × 10 = 500 N', 'Work = 500 × 2'], '1000 J'],
      tip: 'To lift something, the force needed equals its WEIGHT (m × g), not its mass.' } });

  /* ============ P10.1–10.21 Circuits ============ */
  const ciB = bank('ci', [
    Q(1, 'How is an ammeter connected?', 'In series', ['In parallel', 'Across the battery only', 'It doesn\'t matter'], 'Voltmeters go in parallel.'),
    Q(1, 'What is electric current?', 'The rate of flow of charge', ['The energy per charge', 'The opposition to current', 'The total charge stored'], 'In metals, the charge is carried by electrons.'),
    Q(1, 'What is the unit of resistance?', 'Ohm (Ω)', ['Volt (V)', 'Ampere (A)', 'Coulomb (C)'], 'Current: A. Potential difference: V. Charge: C.'),
    Q(2, 'In a series circuit, the current is…', 'The same everywhere', ['Shared between components', 'Zero', 'Bigger near the battery'], 'Potential difference is shared in series.'),
    Q(2, 'In a parallel circuit, the potential difference across each branch is…', 'The same as the supply', ['Shared equally', 'Zero', 'Different in each branch'], 'Current splits between branches.'),
    Q(2, 'What happens to an LDR\'s resistance as light gets brighter?', 'It decreases', ['It increases', 'It stays the same', 'It becomes infinite'], 'Used in automatic night lights.'),
    Q(2, 'What happens to a thermistor\'s resistance as it gets hotter?', 'It decreases', ['It increases', 'It stays the same', 'It reverses'], 'Used in thermostats.'),
    Q(2, 'What does a diode do?', 'Lets current flow in one direction only', ['Stores charge', 'Changes resistance with light', 'Measures current'], 'It has a very high resistance in the reverse direction.'),
    Q(2, 'What is potential difference?', 'The energy transferred per unit charge', ['The rate of flow of charge', 'The opposition to current', 'The number of electrons'], '1 volt = 1 joule per coulomb.'),
    Q(3, 'Why does a filament lamp\'s I–V graph curve?', 'As it heats up, its resistance increases', ['Its resistance falls as it heats', 'It is a diode', 'It obeys Ohm\'s law'], 'A fixed resistor at constant temperature gives a straight line through the origin.', { m: 2 }),
    Q(3, 'Adding resistors in parallel makes the total resistance…', 'Smaller (less than the smallest resistor)', ['Bigger', 'The same', 'Zero'], 'There are more paths for the current.', { m: 1 }),
    Q(3, 'In core practical 10.17, how do you get several readings for an I–V graph?', 'Use a variable resistor to change the current and record I and V each time', ['Change the voltmeter to an ammeter', 'Remove the battery', 'Use a diode only'], 'Reverse the supply to get negative values too.', { m: 2 })
  ]);
  const vir = calc('ci-vir', 2, () => { const I = pick([0.1, 0.2, 0.25, 0.5, 1.5, 2, 3, 4]), R = pick([2, 4, 5, 6, 10, 12, 20, 40, 100]), V = Number((I * R).toFixed(6)), ask = pick(['V', 'I', 'R']);
    if (ask === 'V') return num(`A current of ${f(I)} A flows through a ${R} Ω resistor. Calculate the potential difference across it, in V.`, V, ['V = I × R', `${f(I)} × ${R} = ${f(V)} V`]);
    if (ask === 'I') return num(`A potential difference of ${f(V)} V is applied across a ${R} Ω resistor. Calculate the current, in A.`, I, ['I = V ÷ R', `${f(V)} ÷ ${R} = ${f(I)} A`], { marks: 2 });
    return num(`A potential difference of ${f(V)} V drives a current of ${f(I)} A through a component. Calculate its resistance, in Ω.`, R, ['R = V ÷ I', `${f(V)} ÷ ${f(I)} = ${R} Ω`], { marks: 2 }); });
  const qit = calc('ci-qit', 2, () => { const I = pick([0.2, 0.5, 1.5, 2, 3, 5]), t = pick([10, 20, 30, 60, 120, 300]);
    return num(`A current of ${f(I)} A flows for ${t} s. Calculate the charge that flows, in C.`, Number((I * t).toFixed(6)), ['Q = I × t', `${f(I)} × ${t} = ${f(I * t)} C`]); });
  const eqv = calc('ci-eqv', 2, () => { const Q2 = pick([5, 10, 20, 50, 100, 300]), V = pick([1.5, 3, 6, 9, 12, 230]);
    return num(`${Q2} C of charge passes through a ${f(V)} V battery. Calculate the energy transferred, in J.`, Number((Q2 * V).toFixed(6)), ['E = Q × V', `${Q2} × ${f(V)} = ${f(Q2 * V)} J`]); });
  const ser = calc('ci-ser', 3, () => { const r1 = pick([2, 4, 5, 10, 20]), r2 = pick([4, 6, 10, 15, 30]), Vs = pick([3, 6, 9, 12, 18, 24]), I = Vs / (r1 + r2); if (Math.abs(I * 1000 - Math.round(I * 1000)) > 1e-9) return ser.make();
    return num(`A ${r1} Ω resistor and a ${r2} Ω resistor are in series with a ${Vs} V battery. Calculate the current in the circuit, in A.`, I,
      [`Total resistance = ${r1} + ${r2} = ${r1 + r2} Ω`, `I = V ÷ R = ${Vs} ÷ ${r1 + r2} = ${f(I)} A`], { marks: 3 }); });
  const circuits = T({ id: 'sc-circuits', pmt: ['p10'], title: 'Circuits, Current & Resistance', grade: '2–8', spec: ['P10.1', 'P10.2', 'P10.3', 'P10.4', 'P10.5', 'P10.6', 'P10.7', 'P10.8', 'P10.9', 'P10.10', 'P10.11', 'P10.12', 'P10.13', 'P10.14', 'P10.15', 'P10.16', 'P10.17', 'P10.18', 'P10.19', 'P10.20', 'P10.21'],
    blurb: 'Series and parallel circuits, Q = It, E = QV, V = IR, and I–V graphs of components.',
    videos: [V('rFd-vzU4_pg', 'Circuits: p.d., current and resistance', ['ci-1', 'ci-2']), V('BbizKa6eywo', 'V = IR and I–V graphs', ['ci-vir', 'ci-3']), V('XMhOKC34tvs', 'Charge, current and time', ['ci-qit', 'ci-eqv']), V('Hk4JEB5DITw', 'Series circuits', ['ci-ser', 'ci-2']), V('GIvE5Zlpea8', 'Parallel circuits', ['ci-2', 'ci-3']), V('wfsvM1Obfu8', 'Components and measurements', ['ci-1', 'ci-2'])],
    cards: [['Measuring', 'Ammeter in series. Voltmeter in parallel.'],
      ['Equations', 'Q = I × t.', 'E = Q × V.', 'V = I × R.'],
      ['Series', 'Same current everywhere.', 'p.d. shared.', 'R total = R₁ + R₂.'],
      ['Parallel', 'Same p.d. across each branch.', 'Current splits (conserved at junctions).', 'Total R less than the smallest.'],
      ['Components', 'Fixed resistor: straight-line I–V.', 'Lamp: curve — R rises as it heats.', 'Diode: one direction only.', 'LDR: R falls in light. Thermistor: R falls when hot.']],
    flash: [['V = ?', 'I × R'], ['Q = ?', 'I × t'], ['E = ?', 'Q × V'], ['Ammeter connected…', 'In series'], ['LDR in bright light', 'Low resistance'], ['Thermistor when hot', 'Low resistance'], ['Series resistance', 'Add them up']],
    gens: [...ciB, vir, qit, eqv, ser],
    learn: { read: ['Current is the rate of flow of charge (Q = I × t); in metals the charge carriers are electrons. Potential difference is energy per unit charge (E = Q × V). Resistance links them: V = I × R. Ammeters go in series, voltmeters in parallel.',
      'Series: the current is the same everywhere, the p.d. is shared, and resistances add up. Parallel: each branch has the full p.d., the current splits, and the total resistance is less than any single branch.',
      'I–V graphs: a fixed resistor gives a straight line; a filament lamp curves because its resistance rises as it heats; a diode only conducts one way. An LDR\'s resistance falls in bright light; a thermistor\'s falls as it gets hotter.'],
      ex: ['6 Ω and 4 Ω in series with a 12 V battery. Current?', ['Total R = 6 + 4 = 10 Ω', 'I = 12 ÷ 10'], '1.2 A'],
      tip: 'Use the formula triangle for V = IR, but always write the rearranged equation in your answer.' } });

  /* ============ P10.22–10.42 Power and mains electricity ============ */
  const mnB = bank('mn', [
    Q(1, 'What is the frequency of UK mains electricity?', '50 Hz', ['230 Hz', '60 Hz', '12 Hz'], 'The voltage is about 230 V a.c.'),
    Q(1, 'Which wire in a plug is a safety wire?', 'Earth wire', ['Live wire', 'Neutral wire', 'Fuse wire'], 'Green and yellow.'),
    Q(1, 'What does a fuse do?', 'Melts and breaks the circuit if the current is too big', ['Increases the current', 'Stores energy', 'Earths the appliance'], 'Fuses and switches go in the live wire.'),
    Q(2, 'What is the difference between a.c. and d.c.?', 'a.c. keeps changing direction; d.c. flows one way', ['a.c. flows one way; d.c. changes direction', 'They are the same', 'd.c. is only used in mains'], 'Cells and batteries supply d.c.'),
    Q(2, 'What is the potential difference of the live wire?', 'About 230 V', ['0 V', '50 V', '12 V'], 'Neutral and earth are at about 0 V.'),
    Q(2, 'Why does current heat a resistor?', 'Electrons collide with ions in the lattice, transferring energy', ['The protons move faster', 'Resistance makes energy', 'The wire absorbs light'], 'This heating effect is useful in kettles but wasteful in cables.'),
    Q(2, 'Why are switches and fuses put in the live wire?', 'So the appliance is disconnected from the high voltage when they open', ['Because the neutral wire is too thin', 'To make the appliance work faster', 'So the earth wire carries current'], 'If they were in the neutral, the appliance would still be live.'),
    Q(3, 'How does the earth wire protect you if the live wire touches a metal case?', 'A large current flows to earth, blowing the fuse and cutting off the supply', ['It stops all current flowing at once', 'It makes the case positive', 'It reduces the voltage to 50 V'], 'Without it, touching the case could give a fatal shock.', { m: 3 }),
    Q(3, 'Why is it dangerous to connect the live wire to earth (e.g. touching it)?', 'A large current can flow through you to earth', ['Nothing happens because earth is 0 V', 'It charges the earth wire', 'It reverses the current'], 'The p.d. between live and earth is about 230 V.', { m: 1 }),
    Q(3, 'How can energy losses in cables be reduced?', 'Use low-resistance wires (or lower currents)', ['Use thinner wires', 'Use higher-resistance wires', 'Use more insulation only'], 'Power lost = I²R.', { m: 1 })
  ]);
  const piv = calc('mn-piv', 2, () => { const V = pick([3, 6, 12, 230]), I = pick([0.5, 2, 3, 4, 5, 10, 0.25]);
    return num(`An appliance on a ${V} V supply draws a current of ${f(I)} A. Calculate its power in W.`, Number((V * I).toFixed(6)), ['P = I × V', `${f(I)} × ${V} = ${f(V * I)} W`]); });
  const pir = calc('mn-pir', 3, () => { const I = pick([0.5, 2, 3, 4, 5, 10]), R = pick([2, 4, 5, 8, 10, 20, 50]);
    return num(`A current of ${f(I)} A flows through a ${R} Ω resistor. Calculate the power transferred, in W.`, Number((I * I * R).toFixed(6)), ['P = I² × R', `${f(I)}² × ${R} = ${f(I * I)} × ${R} = ${f(I * I * R)} W`], { marks: 2 }); });
  const eivt = calc('mn-eivt', 3, () => { const I = pick([0.5, 2, 4, 5, 10]), V = pick([6, 12, 230]), t = pick([10, 30, 60, 120, 300]);
    return num(`A ${V} V device draws ${f(I)} A for ${t} s. Use E = I × V × t to calculate the energy transferred, in J.`, Number((I * V * t).toFixed(6)), ['E = I × V × t', `${f(I)} × ${V} × ${t} = ${f(I * V * t)} J`], { marks: 2 }); });
  const mains = T({ id: 'sc-mains', pmt: ['p10'], title: 'Electrical Power & Mains Safety', grade: '2–8', spec: ['P10.22', 'P10.23', 'P10.24', 'P10.25', 'P10.26', 'P10.27', 'P10.28', 'P10.29', 'P10.30', 'P10.31', 'P10.32', 'P10.33', 'P10.34', 'P10.35', 'P10.36', 'P10.37', 'P10.38', 'P10.39', 'P10.40', 'P10.41', 'P10.42'],
    blurb: 'The heating effect, P = IV and P = I²R, a.c. and d.c., plugs, fuses and earthing.',
    videos: [V('B1XiX3sNV-c', 'a.c. and d.c.', ['mn-1', 'mn-2']), V('tb8mW-FiexA', 'Plugs and wires', ['mn-1', 'mn-2']), V('mcvH4JU2stM', 'Fuses and earthing', ['mn-3', 'mn-piv'])],
    cards: [['Heating effect', 'Electrons collide with lattice ions → wire heats.', 'Useful in heaters; wasteful in cables (use low-resistance wires).'],
      ['Power', 'P = E ÷ t.', 'P = I × V.', 'P = I² × R.', 'E = I × V × t (equation sheet).'],
      ['a.c. and d.c.', 'd.c.: one direction (cells, batteries).', 'a.c.: reverses. UK mains: 230 V, 50 Hz.'],
      ['Plug wires', 'Live (brown): 230 V.', 'Neutral (blue): ≈ 0 V.', 'Earth (green/yellow): 0 V, safety.'],
      ['Safety', 'Fuse and switch in the live wire.', 'Earth wire + fuse: fault → big current → fuse melts.', 'Circuit breakers work like fuses but reset.']],
    flash: [['UK mains', '230 V, 50 Hz a.c.'], ['P = ?', 'I × V (or I²R)'], ['Live wire colour', 'Brown'], ['Earth wire colour', 'Green and yellow'], ['Fuse goes in the…', 'Live wire'], ['Why wires heat up', 'Electrons collide with lattice ions']],
    gens: [...mnB, piv, pir, eivt],
    learn: { read: ['When current flows through a resistor, electrons collide with the ions in the lattice and transfer energy, so it heats up. This is useful in heaters but wastes energy in cables — low-resistance wires reduce it.',
      'Power = energy ÷ time = I × V = I² × R. Energy transferred = I × V × t. Appliances have power ratings in watts.',
      'Direct current flows one way (cells, batteries). Alternating current keeps reversing; UK mains is 230 V a.c. at 50 Hz. Live wire (brown) ≈ 230 V; neutral (blue) ≈ 0 V; earth (green and yellow) is a safety wire at 0 V.',
      'Fuses and switches go in the live wire. If a fault connects the live wire to a metal case, a big current flows to earth and the fuse melts, cutting off the supply. Touching the live wire is dangerous because current can flow through you to earth.'],
      ex: ['A 230 V kettle draws 10 A. What is its power?', ['P = I × V', '10 × 230'], '2300 W'],
      tip: 'Pick the power equation that matches the data you are given: V and I → P = IV; I and R → P = I²R.' } });

  /* ============ P12.1–12.13 Magnetism and the motor effect ============ */
  const mgB = bank('mg', [
    Q(1, 'What happens when two north poles are brought together?', 'They repel', ['They attract', 'Nothing', 'They stick together'], 'Like poles repel, unlike poles attract.'),
    Q(1, 'Which way do magnetic field lines point?', 'From north to south', ['From south to north', 'In circles around the magnet', 'Straight up'], 'Field lines are closest where the field is strongest — at the poles.'),
    Q(1, 'Which is a magnetic material?', 'Iron', ['Copper', 'Aluminium', 'Plastic'], 'Iron, steel, nickel and cobalt are magnetic.'),
    Q(2, 'What is an induced magnet?', 'A material that becomes magnetic only while in a magnetic field', ['A magnet that is always magnetic', 'A magnet made of copper', 'A magnet with only one pole'], 'Induced magnetism is always attractive.'),
    Q(2, 'How can you show the magnetic field of a bar magnet?', 'Use plotting compasses or iron filings', ['Use a thermometer', 'Use an ammeter', 'Use a ruler'], 'Compass needles line up with the field.'),
    Q(2, 'What evidence shows the Earth has a magnetic core?', 'A compass points north wherever you are', ['The Earth is round', 'Iron is heavy', 'The Sun is hot'], 'The Earth behaves like a giant bar magnet.'),
    Q(2, 'What shape is the magnetic field around a straight current-carrying wire?', 'Concentric circles around the wire', ['Straight lines along the wire', 'No field at all', 'A figure of eight'], 'It is stronger with more current and closer to the wire.'),
    Q(3, 'Why is the field inside a solenoid strong and uniform?', 'The fields from each coil add together inside', ['The fields cancel inside', 'The wire is thicker inside', 'There is no current inside'], 'Outside, the fields cancel, so the field is weaker — like a bar magnet.', { m: 2 }),
    Q(3, 'In Fleming\'s left-hand rule, what does the thumb represent?', 'The direction of the force (motion)', ['The direction of the current', 'The direction of the field', 'The size of the voltage'], 'First finger = field, second finger = current, thumb = motion.', { m: 1 }),
    Q(3, 'Why does a current-carrying wire in a magnetic field feel a force?', 'Its magnetic field interacts with the magnet\'s field', ['The wire gets hot', 'The magnet attracts copper', 'Electrons are repelled by north poles'], 'The magnet feels an equal and opposite force.', { m: 2 })
  ]);
  const bil = calc('mg-bil', 3, () => { const B = pick([0.02, 0.05, 0.1, 0.2, 0.4, 0.5]), I = pick([0.5, 1, 2, 2.5, 4, 5]), l = pick([0.05, 0.1, 0.2, 0.25, 0.5]), F = Number((B * I * l).toFixed(8));
    return num(`A wire ${f(l)} m long carries a current of ${f(I)} A at right angles to a ${f(B)} T magnetic field. Use F = B × I × l to calculate the force, in N.`, F, ['F = B × I × l', `${f(B)} × ${f(I)} × ${f(l)} = ${f(F)} N`], { marks: 2 }); });
  const magnets = T({ id: 'sc-magnets', pmt: ['p12'], title: 'Magnetism & the Motor Effect', grade: '2–8', spec: ['P12.1', 'P12.2', 'P12.3', 'P12.4', 'P12.5', 'P12.6', 'P12.7', 'P12.8', 'P12.9', 'P12.10', 'P12.11', 'P12.12', 'P12.13'],
    blurb: 'Magnetic fields, electromagnets and solenoids, Fleming\'s left-hand rule and F = BIl.',
    videos: [V('3elpPfyHV0E', 'Magnets and field lines', ['mg-1', 'mg-2']), V('bHLsHjRMAsU', 'Permanent and induced magnets', ['mg-1', 'mg-2']), V('LTfP8yPAVFw', 'Electromagnetism and solenoids', ['mg-2', 'mg-3']), V('XWL8963-AuQ', 'The motor effect', ['mg-3', 'mg-bil'])],
    cards: [['Magnets', 'Like poles repel; unlike attract.', 'Field lines N → S; closest at the poles.', 'Iron, steel, nickel, cobalt.'],
      ['Permanent vs induced', 'Permanent: own field all the time.', 'Induced: magnetic only in a field; always attracts.'],
      ['Fields', 'Plotting compass or iron filings.', 'Earth\'s compass behaviour → magnetic core.'],
      ['Electromagnetism', 'Straight wire: circles; stronger with more current, closer in.', 'Solenoid: strong uniform field inside.'],
      ['Motor effect', 'Wire with current in a field feels a force.', 'Fleming\'s left hand: Field, Current, Thumb = motion.', 'F = B × I × l (equation sheet).']],
    flash: [['Like poles', 'Repel'], ['Field line direction', 'North to south'], ['Induced magnet', 'Magnetic only while in a field'], ['Field around a wire', 'Concentric circles'], ['Fleming\'s left-hand rule: thumb', 'Force / motion'], ['F = ?', 'B × I × l']],
    gens: [...mgB, bil],
    learn: { read: ['Like poles repel and unlike poles attract. Magnetic field lines go from north to south and are closest together where the field is strongest. Permanent magnets have their own field; induced magnets only become magnetic in a field. A compass always pointing north shows the Earth has a magnetic core.',
      'A current in a straight wire makes circular field lines around it, stronger with more current and closer to the wire. In a solenoid, the fields from each loop add up inside, giving a strong uniform field like a bar magnet.',
      'A current-carrying wire in a magnetic field feels a force (the motor effect) because the two fields interact. Fleming\'s left-hand rule gives the direction: First finger = Field, seCond finger = Current, thuMb = Motion. Size: F = B × I × l, with B in tesla.'],
      ex: ['0.2 m wire, 3 A, in a 0.5 T field. Force?', ['F = B × I × l', '0.5 × 3 × 0.2'], '0.3 N'],
      tip: 'Fleming\'s LEFT hand is for motors. (Think "motors drive on the left".)' } });

  /* ============ P13.2–13.10 Induction and transformers ============ */
  const inB = bank('in', [
    Q(1, 'What does a transformer change?', 'The size of an alternating voltage', ['d.c. into a.c.', 'The frequency of mains', 'Energy into mass'], 'Transformers only work with a.c.'),
    Q(1, 'Where are step-up transformers used in the National Grid?', 'Between the power station and the transmission cables', ['In people\'s homes', 'Inside light bulbs', 'In batteries'], 'Step-down transformers are used near homes.'),
    Q(2, 'Why is electricity transmitted at high voltage?', 'For the same power, the current is lower, so less energy is lost heating the cables', ['High voltage is safer', 'It makes the current bigger', 'It travels faster'], 'Power loss in cables = I²R.'),
    Q(2, 'What happens when a magnet is pushed into a coil connected to a meter?', 'A potential difference is induced', ['Nothing', 'The magnet loses its field', 'The coil becomes a permanent magnet'], 'Moving the magnet out induces a p.d. the other way.'),
    Q(2, 'Which change would induce a BIGGER potential difference?', 'Moving the magnet faster', ['Holding the magnet still', 'Using fewer turns of wire', 'Using a weaker magnet'], 'Also: more turns, stronger magnet.'),
    Q(3, 'How does a transformer work?', 'a.c. in the primary coil makes a changing field in the iron core, which induces a p.d. in the secondary coil', ['d.c. flows straight from one coil to the other', 'The iron core conducts current between the coils', 'It uses a magnet that spins'], 'The changing magnetic field is the key.', { m: 3 }),
    Q(3, 'The induced current always creates a magnetic field that…', 'Opposes the change that made it', ['Helps the change', 'Has no direction', 'Points north'], 'This is why it takes work to push the magnet in.', { m: 1 })
  ]);
  const tr = calc('in-tr', 3, () => { const Vp = pick([230, 400, 2000, 11000, 25000]), Ip = pick([0.5, 1, 2, 4, 10]), Vs = pick([12, 23, 115, 230, 400000]); const Is = Vp * Ip / Vs;
    if (Math.abs(Is * 10000 - Math.round(Is * 10000)) > 1e-6 || Vs === Vp) return tr.make();
    return num(`A 100% efficient transformer has ${f(Vp)} V and ${f(Ip)} A in the primary coil. The secondary voltage is ${f(Vs)} V. Use Vp × Ip = Vs × Is to calculate the secondary current, in A.`, Is,
      ['Is = (Vp × Ip) ÷ Vs', `= (${f(Vp)} × ${f(Ip)}) ÷ ${f(Vs)}`, `= ${f(Vp * Ip)} ÷ ${f(Vs)} = ${f(Is)} A`], { marks: 3 }); });
  const induction = T({ id: 'sc-induction', pmt: ['p13'], title: 'Induction, Transformers & the Grid', grade: '3–9', spec: ['P13.2', 'P13.5', 'P13.6', 'P13.8', 'P13.9', 'P13.10'],
    blurb: 'Inducing a potential difference, how transformers work and why the grid uses high voltage.',
    videos: [V('pkzY7QfTowM', 'Electromagnetic induction', ['in-2', 'in-3']), V('7RtBUEZbKmI', 'How transformers work', ['in-1', 'in-3']), V('u3isbsyDtL0', 'The National Grid', ['in-1', 'in-2']), V('IxqUjM8cOcU', 'Transformer calculations', ['in-tr'])],
    cards: [['Induction', 'Moving a magnet in a coil (or a wire in a field) induces a p.d.', 'Bigger with: faster movement, more turns, stronger field.', 'Induced field opposes the change.'],
      ['Transformers', 'a.c. in primary → changing field in iron core → p.d. in secondary.', 'Step-up: more turns on secondary. Step-down: fewer.', 'Only work with a.c.'],
      ['National Grid', 'Step-up at the power station → high voltage, low current.', 'Less heat lost in cables.', 'Step-down near homes for safety.'],
      ['Equation', 'Vp × Ip = Vs × Is (100% efficient, equation sheet).']],
    flash: [['Transformers need…', 'a.c.'], ['Why high voltage in the grid?', 'Lower current → less energy lost'], ['Step-down transformers are used…', 'Near homes'], ['Increase induced p.d. by…', 'Faster, more turns, stronger magnet'], ['Transformer equation', 'Vp × Ip = Vs × Is']],
    gens: [...inB, tr],
    learn: { read: ['Moving a magnet into a coil, or moving a wire through a magnetic field, induces a potential difference. It is bigger if you move faster, use more turns or a stronger magnet. The induced current makes a field that opposes the change.',
      'A transformer has two coils on an iron core. Alternating current in the primary coil makes a changing magnetic field, which induces an alternating p.d. in the secondary coil. Step-up transformers increase the voltage; step-down transformers decrease it.',
      'The National Grid uses step-up transformers at power stations so electricity travels at high voltage and low current, wasting less energy as heat in the cables. Step-down transformers lower the voltage near homes. For a 100% efficient transformer: Vp × Ip = Vs × Is.'],
      ex: ['230 V, 2 A in the primary. Secondary is 23 V. Find the secondary current.', ['Is = Vp × Ip ÷ Vs', '230 × 2 ÷ 23 = 460 ÷ 23'], '20 A'],
      tip: 'Power in = power out for an ideal transformer: if voltage goes up, current goes down.' } });

  register('s12', [work, circuits, mains, magnets, induction]);

  /* ============ P14.1–14.5 Density and states ============ */
  const dnB = bank('dn', [
    Q(1, 'What is the equation for density?', 'Density = mass ÷ volume', ['Density = volume ÷ mass', 'Density = mass × volume', 'Density = force ÷ area'], 'ρ = m ÷ V, in kg/m³ or g/cm³.'),
    Q(1, 'In which state are particles furthest apart?', 'Gas', ['Solid', 'Liquid', 'They are the same'], 'So gases have the lowest density.'),
    Q(2, 'What happens to mass when ice melts?', 'It stays the same', ['It increases', 'It decreases', 'It becomes zero'], 'Changes of state conserve mass and are reversible.'),
    Q(2, 'Why are solids usually denser than gases?', 'The particles are packed much more closely', ['Solid particles are heavier', 'Gases have no mass', 'Solid particles move faster'], 'Same mass in a much smaller volume.'),
    Q(3, 'How do you find the volume of an irregular stone for core practical 14.3?', 'Put it in a displacement (eureka) can and measure the volume of water pushed out', ['Measure its length × width × height', 'Weigh it twice', 'Heat it until it melts'], 'Then density = mass ÷ volume.', { m: 2 }),
    Q(3, 'How do you find the density of a liquid?', 'Measure the mass of a known volume in a measuring cylinder on a balance (zeroed first)', ['Use a thermometer', 'Drop a stone in and time it', 'Measure the liquid\'s depth only'], 'Subtract the mass of the empty cylinder.', { m: 2 })
  ]);
  const dens = calc('dn-rho', 2, () => { const r = pick([0.8, 1, 1.2, 2.5, 2.7, 7.8, 8.9, 11.3]), V = pick([2, 5, 10, 20, 50, 100]), m = Number((r * V).toFixed(6)), ask = pick(['r', 'm', 'V']);
    if (ask === 'r') return num(`A block has a mass of ${f(m)} g and a volume of ${V} cm³. Calculate its density in g/cm³.`, r, ['ρ = m ÷ V', `${f(m)} ÷ ${V} = ${f(r)} g/cm³`]);
    if (ask === 'm') return num(`A liquid has a density of ${f(r)} g/cm³. Calculate the mass of ${V} cm³ of it, in g.`, m, ['m = ρ × V', `${f(r)} × ${V} = ${f(m)} g`], { marks: 2 });
    return num(`An object has a mass of ${f(m)} g and a density of ${f(r)} g/cm³. Calculate its volume in cm³.`, V, ['V = m ÷ ρ', `${f(m)} ÷ ${f(r)} = ${V} cm³`], { marks: 2 }); });
  const dens2 = calc('dn-kg', 3, () => { const r = pick([500, 800, 1000, 2000, 2500, 7800]), V = pick([0.002, 0.005, 0.01, 0.02, 0.5, 2]), m = Number((r * V).toFixed(6));
    return num(`A ${f(m)} kg block has a volume of ${f(V)} m³. Calculate its density in kg/m³.`, r, ['ρ = m ÷ V', `${f(m)} ÷ ${f(V)} = ${f(r)} kg/m³`]); });
  const density = T({ id: 'sc-density', pmt: ['p14'], title: 'Density & the Particle Model', grade: '2–7', spec: ['P14.1', 'P14.2', 'P14.3', 'P14.4', 'P14.5'],
    blurb: 'Particles in solids, liquids and gases, density and the density core practical.',
    videos: [V('zjkBMk5d3tM', 'Particle theory and states of matter', ['dn-1', 'dn-2']), V('m2P2DdfebiU', 'Density', ['dn-rho', 'dn-kg', 'dn-3'])],
    cards: [['Particle model', 'Solid: close, regular, vibrate.', 'Liquid: close, random, move past each other.', 'Gas: far apart, fast, random.'],
      ['Density', 'ρ = m ÷ V.', 'Units: kg/m³ or g/cm³.', 'Gases least dense — particles far apart.'],
      ['Changes of state', 'Mass is conserved.', 'Physical and reversible.'],
      ['Core practical 14.3', 'Regular solid: measure sides → volume.', 'Irregular solid: displacement can.', 'Liquid: mass of known volume.']],
    flash: [['ρ = ?', 'm ÷ V'], ['Density units', 'kg/m³ or g/cm³'], ['Volume of an irregular solid', 'Displacement (eureka) can'], ['Mass when ice melts', 'Stays the same'], ['Least dense state', 'Gas']],
    gens: [...dnB, dens, dens2],
    learn: { read: ['The particle model: in solids particles are close and vibrate in place; in liquids they are close but move past each other; in gases they are far apart and move quickly. Changes of state conserve mass and can be reversed.',
      'Density = mass ÷ volume (ρ = m ÷ V), in kg/m³ or g/cm³. Solids and liquids are much denser than gases because their particles are packed closely.',
      'Core practical: measure the mass on a balance. For a regular solid, measure its sides; for an irregular solid, use a displacement can; for a liquid, use a measuring cylinder on a zeroed balance.'],
      ex: ['A stone of mass 54 g displaces 20 cm³ of water. Find its density.', ['ρ = m ÷ V', '54 ÷ 20'], '2.7 g/cm³'],
      tip: 'Check your units match: g with cm³, kg with m³.' } });

  /* ============ P14.6–14.15 Heating, latent heat, gas pressure ============ */
  const htB = bank('ht', [
    Q(1, 'What does specific heat capacity mean?', 'The energy needed to raise 1 kg of a substance by 1 °C', ['The energy to melt 1 kg', 'The temperature at which it boils', 'How hot it can get'], 'Water: 4200 J/kg °C.'),
    Q(1, 'What is absolute zero?', '−273 °C (0 K), when particles have the least possible movement', ['0 °C', '−100 °C', '100 K'], 'Nothing can be colder.'),
    Q(2, 'What does specific latent heat mean?', 'The energy needed to change the state of 1 kg without changing its temperature', ['The energy to warm 1 kg by 1 °C', 'The boiling point', 'The energy in a fuel'], 'Fusion: solid ↔ liquid. Vaporisation: liquid ↔ gas.'),
    Q(2, 'What happens to the temperature while ice is melting?', 'It stays constant', ['It rises steadily', 'It falls', 'It rises quickly'], 'The energy breaks bonds instead of raising temperature.'),
    Q(2, 'Why does a gas exert pressure on its container?', 'Its particles collide with the container walls', ['Its particles are stuck to the walls', 'It has no mass', 'It is very hot'], 'Each collision exerts a force.'),
    Q(2, 'What happens to gas pressure when the temperature rises (fixed volume)?', 'It increases', ['It decreases', 'It stays the same', 'It becomes zero'], 'Particles move faster and hit the walls harder and more often.'),
    Q(3, 'Heating a substance increases its internal energy. What two things can this do?', 'Raise its temperature or change its state', ['Change its mass or its colour', 'Change its density only', 'Destroy its particles'], 'Internal energy = total kinetic + potential energy of the particles.', { m: 2 }),
    Q(3, 'In core practical 14.11, why is the beaker of water insulated?', 'To reduce energy lost to the surroundings so the result is more accurate', ['To make it boil faster', 'To keep the thermometer dry', 'To stop the heater working'], 'Energy supplied is measured with a joulemeter (or from P × t).', { m: 1 }),
    Q(3, 'How does thermal insulation reduce energy loss?', 'It slows down the transfer of energy by heating to the surroundings', ['It creates energy', 'It reflects all light', 'It removes all particles'], 'E.g. loft insulation, cavity walls.', { m: 1 })
  ]);
  const shc = calc('ht-shc', 2, () => { const sub = pick([['water', 4200], ['aluminium', 900], ['copper', 385], ['oil', 2000], ['steel', 450]]), m = pick([0.2, 0.5, 1, 2, 5]), dT = pick([5, 10, 20, 25, 40, 50]), Q2 = Number((m * sub[1] * dT).toFixed(6));
    return num(`Calculate the energy needed to heat ${f(m)} kg of ${sub[0]} by ${dT} °C. (Specific heat capacity of ${sub[0]} = ${sub[1]} J/kg °C)`, Q2, ['ΔQ = m × c × Δθ', `${f(m)} × ${sub[1]} × ${dT} = ${f(Q2)} J`], { marks: 2 }); });
  const shc2 = calc('ht-c', 3, () => { const c = pick([400, 450, 900, 2000, 4200]), m = pick([0.5, 1, 2]), dT = pick([10, 20, 25, 50]), Q2 = m * c * dT;
    return num(`${f(Q2)} J of energy raises the temperature of a ${f(m)} kg block by ${dT} °C. Calculate its specific heat capacity, in J/kg °C.`, c, ['c = ΔQ ÷ (m × Δθ)', `${f(Q2)} ÷ (${f(m)} × ${dT}) = ${f(Q2)} ÷ ${f(m * dT)} = ${c} J/kg °C`], { marks: 3 }); });
  const lat = calc('ht-l', 2, () => { const s = pick([['melt ice', 334000], ['boil water', 2260000]]), m = pick([0.1, 0.2, 0.5, 2, 0.05]), Q2 = Number((m * s[1]).toFixed(6));
    return num(`Calculate the energy needed to ${s[0]} with a mass of ${f(m)} kg, at its ${s[0] === 'melt ice' ? 'melting' : 'boiling'} point. (Specific latent heat = ${f(s[1])} J/kg)`, Q2, ['Q = m × L', `${f(m)} × ${f(s[1])} = ${f(Q2)} J`], { marks: 2 }); });
  const kel = calc('ht-k', 1, () => { const toK = pick([true, false]), x = toK ? pick([-273, -200, -73, 0, 27, 100, 127]) : pick([0, 73, 200, 273, 300, 373, 400]);
    return toK ? num(`Convert ${x} °C into kelvin.`, x + 273, ['K = °C + 273', `${x} + 273 = ${x + 273} K`]) : num(`Convert ${x} K into °C.`, x - 273, ['°C = K − 273', `${x} − 273 = ${x - 273} °C`]); });
  const heat = T({ id: 'sc-heat', pmt: ['p14'], title: 'Specific Heat, Latent Heat & Gas Pressure', grade: '3–8', spec: ['P14.6', 'P14.7', 'P14.8', 'P14.9', 'P14.10', 'P14.11', 'P14.12', 'P14.13', 'P14.14', 'P14.15'],
    blurb: 'Internal energy, ΔQ = mcΔθ, Q = mL, the heating core practical, gas pressure and kelvin.',
    videos: [V('LUHGFLR2p8k', 'Specific heat capacity', ['ht-1', 'ht-shc', 'ht-c']), V('VFwf1JldiJA', 'Specific latent heat', ['ht-2', 'ht-l']), V('eHizt31t1rs', 'Gas pressure', ['ht-2', 'ht-3', 'ht-k'])],
    cards: [['Internal energy', 'Heating raises temperature OR changes state.'],
      ['Specific heat capacity', 'Energy to raise 1 kg by 1 °C.', 'ΔQ = m × c × Δθ (equation sheet).'],
      ['Specific latent heat', 'Energy to change state of 1 kg, no temperature change.', 'Q = m × L (equation sheet).'],
      ['Core practical 14.11', 'Heat insulated water with an immersion heater + joulemeter.', 'Heat crushed ice: flat section at 0 °C while melting.'],
      ['Gases', 'Pressure from particles hitting walls.', 'Hotter → faster particles → more pressure.', 'Absolute zero −273 °C = 0 K. K = °C + 273.']],
    flash: [['ΔQ = ?', 'm × c × Δθ'], ['Q = ?', 'm × L'], ['Absolute zero', '−273 °C = 0 K'], ['°C to K', 'Add 273'], ['Temperature while melting', 'Stays constant'], ['Gas pressure caused by', 'Particles colliding with walls']],
    gens: [...htB, shc, shc2, lat, kel],
    learn: { read: ['Heating increases a substance\'s internal energy: it either raises the temperature or changes the state. Specific heat capacity is the energy to raise 1 kg by 1 °C: ΔQ = m × c × Δθ. Specific latent heat is the energy to change the state of 1 kg without changing temperature: Q = m × L.',
      'Core practical: heat an insulated beaker of water with an immersion heater and joulemeter, measuring the temperature rise. Heating crushed ice gives a temperature–time graph with a flat section at 0 °C while it melts.',
      'Gas particles collide with container walls, creating pressure. Heating a gas at fixed volume makes particles move faster, so pressure rises. At absolute zero (−273 °C or 0 K) particles have the least possible movement. Kelvin = °C + 273.'],
      ex: ['How much energy heats 2 kg of water by 10 °C? (c = 4200 J/kg °C)', ['ΔQ = m × c × Δθ', '2 × 4200 × 10'], '84 000 J'],
      tip: 'Δθ is the CHANGE in temperature: subtract start from end first.' } });

  /* ============ P15.1–15.6 Springs ============ */
  const spB = bank('sp', [
    Q(1, 'What is the equation linking force and extension for a spring?', 'F = k × x', ['F = m × a', 'F = x ÷ k', 'F = ½kx²'], 'k is the spring constant in N/m.'),
    Q(1, 'What is elastic deformation?', 'The object returns to its original shape when the force is removed', ['The object stays stretched for good', 'The object breaks', 'The object gets heavier'], 'Inelastic (plastic) deformation is permanent.'),
    Q(2, 'Why do you need more than one force to stretch a spring?', 'If only one force acted, the spring would just move, not stretch', ['Springs are too heavy', 'One force always breaks it', 'Gravity stops it'], 'E.g. a hook pulls up while a mass pulls down.'),
    Q(2, 'What does a straight line through the origin on a force–extension graph show?', 'Extension is directly proportional to force (linear)', ['The spring is broken', 'The spring is non-linear', 'No force is applied'], 'Beyond the limit of proportionality, the graph curves.'),
    Q(3, 'In core practical 15.6, how is extension measured?', 'Measure the new length with a ruler and subtract the original length', ['Weigh the spring', 'Time the spring bouncing', 'Measure the total length only'], 'Use a pointer and read at eye level to reduce error.', { m: 2 }),
    Q(3, 'What does the area under a force–extension graph represent?', 'The work done (energy stored) in stretching', ['The spring constant', 'The mass of the spring', 'The extension'], 'For the linear part, E = ½kx².', { m: 1 })
  ]);
  const fkx = calc('sp-fkx', 2, () => { const k = pick([10, 20, 25, 40, 50, 80, 100, 200]), x = pick([0.02, 0.05, 0.1, 0.15, 0.2, 0.25]), F = Number((k * x).toFixed(6)), ask = pick(['F', 'k', 'x']);
    if (ask === 'F') return num(`A spring has a spring constant of ${k} N/m. It is stretched by ${f(x)} m. Calculate the force, in N.`, F, ['F = k × x', `${k} × ${f(x)} = ${f(F)} N`]);
    if (ask === 'k') return num(`A force of ${f(F)} N stretches a spring by ${f(x)} m. Calculate the spring constant, in N/m.`, k, ['k = F ÷ x', `${f(F)} ÷ ${f(x)} = ${k} N/m`], { marks: 2 });
    return num(`A force of ${f(F)} N stretches a spring with spring constant ${k} N/m. Calculate the extension, in m.`, x, ['x = F ÷ k', `${f(F)} ÷ ${k} = ${f(x)} m`], { marks: 2 }); });
  const ecalc = calc('sp-e', 3, () => { const k = pick([20, 40, 50, 80, 100, 200]), x = pick([0.05, 0.1, 0.2, 0.3, 0.4]), E = Number((0.5 * k * x * x).toFixed(8));
    return num(`A spring with k = ${k} N/m is stretched by ${f(x)} m. Use E = ½ × k × x² to calculate the energy stored, in J.`, E, ['E = ½ × k × x²', `½ × ${k} × ${f(x)}² = ½ × ${k} × ${f(x * x)} = ${f(E)} J`], { marks: 2 }); });
  const springs = T({ id: 'sc-springs', pmt: ['p15'], title: 'Springs & Hooke\'s Law', grade: '3–8', spec: ['P15.1', 'P15.2', 'P15.3', 'P15.4', 'P15.5', 'P15.6'],
    blurb: 'Elastic and inelastic deformation, F = kx, energy stored in a spring and the springs core practical.',
    videos: [V('abWi5y6bJ9k', 'Hooke\'s law and spring constant', ['sp-1', 'sp-2', 'sp-fkx']), V('nbFjz4eiJHQ', 'Elastic potential energy', ['sp-3', 'sp-e'])],
    cards: [['Deforming', 'Needs at least two forces.', 'Elastic: returns to shape. Inelastic: permanent.'],
      ['Hooke\'s law', 'F = k × x (k in N/m, x in m).', 'Linear: straight line through origin.', 'Beyond the limit of proportionality: curves.'],
      ['Energy stored', 'E = ½ × k × x² (equation sheet).', 'Area under the force–extension graph = work done.'],
      ['Core practical 15.6', 'Add masses; measure length with a ruler.', 'Extension = new length − original length.', 'Plot force against extension.']],
    flash: [['F = ?', 'k × x'], ['Unit of spring constant', 'N/m'], ['Energy in a spring', '½kx²'], ['Elastic deformation', 'Returns to original shape'], ['Extension =', 'New length − original length']],
    gens: [...spB, fkx, ecalc],
    learn: { read: ['Stretching, squashing or bending an object needs more than one force. Elastic deformation means it goes back to its original shape; inelastic (plastic) deformation is permanent.',
      'For a spring, force = spring constant × extension (F = k × x), as long as it stays linear. On a force–extension graph this is a straight line through the origin; past the limit of proportionality it curves.',
      'The energy stored in a stretched spring is E = ½ × k × x² — the area under the force–extension graph. Core practical: hang masses on a spring, measure each new length with a ruler and work out the extension.'],
      ex: ['A spring (k = 50 N/m) is stretched 0.2 m. Find the force and the energy stored.', ['F = 50 × 0.2 = 10 N', 'E = ½ × 50 × 0.2² = ½ × 50 × 0.04'], '10 N and 1 J'],
      tip: 'Extension is NOT the total length. Subtract the original length, and convert cm to m.' } });

  register('s13', [density, heat, springs]);
})();
