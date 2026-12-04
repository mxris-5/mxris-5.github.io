/* Atomos — Chemistry, Regions 8–9: Extracting metals & equilibria (Topic 4), Groups (Topic 6), Rates & energy (Topic 7), Fuels & Earth (Topic 8). */
(function () {
  const { V, Q, bank, calc, ids, f, T, register, ri, pick, mc, num, shuffle, round } = window.SCQ;

  /* ============ C4.1–4.12 Reactivity, extraction, recycling ============ */
  const metB = bank('met', [
    Q(1, 'Which metal is found uncombined (native) in the Earth\'s crust?', 'Gold', ['Sodium', 'Iron', 'Aluminium'], 'Very unreactive metals don\'t form compounds easily.'),
    Q(1, 'What is an ore?', 'A rock containing enough metal or metal compound to extract it profitably', ['A pure metal', 'Any rock', 'A type of alloy'], 'Most metals are found in ores as compounds such as oxides.'),
    Q(1, 'Oxidation can be defined as…', 'Gain of oxygen', ['Loss of oxygen', 'Gain of electrons', 'Gain of hydrogen'], 'Reduction is loss of oxygen.'),
    Q(2, 'How is iron extracted from iron oxide?', 'Reduction by heating with carbon', ['Electrolysis of the molten oxide', 'Dissolving it in water', 'Heating it with gold'], 'Iron is less reactive than carbon.'),
    Q(2, 'Why is aluminium extracted by electrolysis rather than with carbon?', 'Aluminium is more reactive than carbon', ['Aluminium is less reactive than carbon', 'Carbon is too expensive', 'Aluminium oxide is a gas'], 'Electrolysis uses a lot of electricity, so it is expensive.'),
    Q(2, 'What is a displacement reaction?', 'A more reactive metal pushes a less reactive metal out of its compound', ['A metal reacting with water', 'A metal being extracted by electrolysis', 'Two metals forming an alloy'], 'E.g. Zn + CuSO₄ → ZnSO₄ + Cu.'),
    Q(2, 'Which is a benefit of recycling metals?', 'Saves ores and energy, and reduces waste in landfill', ['It always costs nothing', 'It produces new elements', 'It needs more mining'], 'But collecting and sorting costs money and energy.'),
    Q(3, 'What are bioleaching and phytoextraction used for?', 'Extracting metals from low-grade ores', ['Purifying drinking water', 'Making plastics', 'Testing for metals'], 'Bacteria or plants concentrate the metal. Slow, but less damage to the environment.', { m: 1 }),
    Q(3, 'Why is a displacement reaction a redox reaction?', 'The more reactive metal loses electrons (oxidised) and the metal ion gains electrons (reduced)', ['Oxygen is gained by both metals', 'Hydrogen is released', 'No electrons are transferred'], 'E.g. Zn → Zn²⁺ + 2e⁻ and Cu²⁺ + 2e⁻ → Cu.', { m: 2 }),
    Q(3, 'Which is a stage of a life-cycle assessment?', 'Obtaining the raw materials', ['Choosing the product\'s colour', 'Advertising the product', 'Setting the price'], 'Stages: raw materials, manufacture, use, disposal.', { m: 1 }),
    Q(3, 'Why do less reactive metals like gold resist corrosion?', 'They have little tendency to lose electrons and form oxides', ['They are covered in paint', 'They are always alloys', 'They contain no electrons'], 'Resistance to oxidation is linked to position in the reactivity series.', { m: 1 })
  ]);
  const SERIES = ['potassium', 'sodium', 'calcium', 'magnesium', 'aluminium', 'zinc', 'iron', 'copper', 'silver', 'gold'];
  const disp = calc('met-disp', 2, () => { const pairs = [['magnesium', 'copper', 'sulfate'], ['zinc', 'copper', 'sulfate'], ['iron', 'copper', 'sulfate'], ['copper', 'silver', 'nitrate'], ['copper', 'zinc', 'sulfate'], ['iron', 'zinc', 'sulfate'], ['zinc', 'magnesium', 'sulfate'], ['silver', 'copper', 'nitrate'], ['magnesium', 'zinc', 'sulfate'], ['zinc', 'iron', 'sulfate'], ['copper', 'iron', 'sulfate'], ['aluminium', 'iron', 'sulfate'], ['iron', 'magnesium', 'sulfate']];
    const [a, b, s] = pick(pairs), yes = SERIES.indexOf(a) < SERIES.indexOf(b), ans = yes ? `Yes — ${a} is more reactive than ${b}` : `No — ${a} is less reactive than ${b}`;
    return mc(`A piece of ${a} is placed in ${b} ${s} solution. Will a displacement reaction happen?`, ans,
      [yes ? `No — ${a} is less reactive than ${b}` : `Yes — ${a} is more reactive than ${b}`, 'Yes — all metals displace each other', 'No — metals never react with salt solutions'],
      ['Reactivity series: K, Na, Ca, Mg, Al, (C), Zn, Fe, (H), Cu, Ag, Au.', ans], { marks: 1 }); });
  const extr = calc('met-ext', 3, () => { const m = pick(['potassium', 'sodium', 'calcium', 'magnesium', 'aluminium', 'zinc', 'iron', 'copper', 'lead', 'tin']), elec = ['potassium', 'sodium', 'calcium', 'magnesium', 'aluminium'].includes(m);
    const ans = elec ? 'Electrolysis' : 'Heating with carbon (reduction)';
    return mc(`Which method is used to extract ${m} from its ore?`, ans, [elec ? 'Heating with carbon (reduction)' : 'Electrolysis', 'Dissolving in water and filtering', 'Fractional distillation'],
      ['Metals more reactive than carbon → electrolysis.', 'Metals less reactive than carbon → reduction with carbon.', `${m}: ${elec ? 'more' : 'less'} reactive than carbon`], { marks: 1 }); });
  const metals = T({ id: 'sc-metals', pmt: ['c4'], title: 'Reactivity, Extraction & Recycling', grade: '2–7', spec: ['C4.1', 'C4.2', 'C4.3', 'C4.4', 'C4.5', 'C4.6', 'C4.7', 'C4.8', 'C4.9', 'C4.10', 'C4.11', 'C4.12'],
    blurb: 'The reactivity series, displacement, extracting metals, recycling and life-cycle assessments.',
    videos: [V('NBw5s7cuwMc', 'The reactivity series', ['met-1', 'met-disp']), V('lvEJiiUkrWg', 'Extracting metals', ['met-2', 'met-ext']), V('QlG9Kt-9yTI', 'Redox and displacement', ['met-3']), V('-i_Eug83uzo', 'Life-cycle assessments', ['met-3']), V('pKOf6WvYgMQ', 'Reuse and recycling', ['met-2'])],
    cards: [['Reactivity series', 'K, Na, Ca, Mg, Al, (C), Zn, Fe, (H), Cu, Ag, Au.', 'Judge by reactions with water, acids and salt solutions.'],
      ['Displacement', 'More reactive metal displaces a less reactive one.', 'Redox: metal oxidised, metal ion reduced.'],
      ['Extraction', 'Above carbon: electrolysis (expensive).', 'Below carbon: heat with carbon (reduction).', 'Gold: found native.'],
      ['Biological methods', 'Bioleaching (bacteria), phytoextraction (plants).', 'For low-grade ores. Slow.'],
      ['Recycling & LCA', 'Recycling saves ores, energy, landfill.', 'LCA: raw materials → manufacture → use → disposal.']],
    flash: [['Oxidation (oxygen definition)', 'Gain of oxygen'], ['Reduction (oxygen definition)', 'Loss of oxygen'], ['Aluminium extracted by', 'Electrolysis'], ['Iron extracted by', 'Reduction with carbon'], ['LCA stages', 'Raw materials, manufacture, use, disposal'], ['Phytoextraction', 'Plants absorb metal compounds from soil']],
    gens: [...metB, disp, extr],
    learn: { read: ['The reactivity series (most to least reactive): potassium, sodium, calcium, magnesium, aluminium, (carbon), zinc, iron, (hydrogen), copper, silver, gold. It is worked out from reactions with water, dilute acids and salt solutions. A more reactive metal displaces a less reactive one from its compound — a redox reaction.',
      'Most metals are found as compounds in ores; unreactive ones like gold are found native. Extraction means reducing the ore. Metals below carbon are extracted by heating with carbon; metals above carbon need electrolysis, which costs more because of the electricity.',
      'Bioleaching (bacteria) and phytoextraction (plants) get metals from low-grade ores — slow but less environmental damage. Recycling saves ores and energy and cuts landfill. Life-cycle assessments look at raw materials, manufacture, use and disposal.'],
      ex: ['Will zinc displace copper from copper sulfate solution?', ['Zinc is above copper in the reactivity series.', 'So zinc is more reactive.'], 'Yes — zinc sulfate and copper form'],
      tip: 'Learn the series with a mnemonic, and remember where carbon and hydrogen fit in.' } });

  /* ============ C4.13–4.17 Equilibria ============ */
  const eqB = bank('eq', [
    Q(1, 'What does the symbol ⇌ mean?', 'The reaction is reversible', ['The reaction is fast', 'The reaction gives off heat', 'The reaction cannot happen'], 'Products can react to re-form the reactants.'),
    Q(1, 'What is made in the Haber process?', 'Ammonia', ['Sulfuric acid', 'Hydrogen', 'Nitric acid'], 'N₂ + 3H₂ ⇌ 2NH₃.'),
    Q(2, 'What are the conditions for the Haber process?', '450 °C, 200 atmospheres, iron catalyst', ['25 °C, 1 atmosphere, no catalyst', '1000 °C, 1 atmosphere, platinum catalyst', '450 °C, 1 atmosphere, nickel catalyst'], 'A compromise between rate, yield and cost.'),
    Q(2, 'What is dynamic equilibrium?', 'Forward and backward reactions happen at the same rate, so amounts stay constant', ['Both reactions have stopped', 'Only the forward reaction happens', 'All the reactants have turned into products'], 'It only happens in a closed system.'),
    Q(2, 'Where do the nitrogen and hydrogen for the Haber process come from?', 'Nitrogen from the air; hydrogen from natural gas', ['Both from the air', 'Nitrogen from the sea; hydrogen from coal', 'Both from crude oil'], 'Hydrogen is made from methane.'),
    Q(3, 'If a reaction is exothermic in the forward direction, what does increasing the temperature do to the equilibrium?', 'Shifts it to the left (towards the reactants)', ['Shifts it to the right', 'No change', 'Stops the reaction'], 'The equilibrium shifts in the endothermic direction to oppose the change.', { m: 2 }),
    Q(3, 'Why does a higher pressure increase the yield of ammonia?', 'The forward reaction makes fewer gas molecules (4 → 2)', ['Ammonia is a liquid', 'High pressure lowers the temperature', 'The catalyst works better'], 'Equilibrium shifts to the side with fewer molecules of gas.', { m: 2 })
  ]);
  const EQS = [['N₂(g) + 3H₂(g) ⇌ 2NH₃(g)', 4, 2, 'exothermic'], ['2SO₂(g) + O₂(g) ⇌ 2SO₃(g)', 3, 2, 'exothermic'], ['N₂O₄(g) ⇌ 2NO₂(g)', 1, 2, 'endothermic'], ['CH₄(g) + H₂O(g) ⇌ CO(g) + 3H₂(g)', 2, 4, 'endothermic']];
  const shift = calc('eq-shift', 3, () => { const [eq, l, r, h] = pick(EQS), ch = pick(['increase pressure', 'decrease pressure', 'increase temperature', 'decrease temperature']);
    let ans; if (ch.includes('pressure')) { const fewer = l < r ? 'left' : 'right'; ans = ch.startsWith('increase') ? fewer : (fewer === 'left' ? 'right' : 'left'); }
    else { const endo = h === 'endothermic' ? 'right' : 'left'; ans = ch.startsWith('increase') ? endo : (endo === 'left' ? 'right' : 'left'); }
    const A = ans === 'right' ? 'To the right (more products)' : 'To the left (more reactants)';
    return mc(`${eq}. The forward reaction is ${h}. Which way does the equilibrium shift if you ${ch}?`, A, [ans === 'right' ? 'To the left (more reactants)' : 'To the right (more products)', 'No change', 'The reaction stops'],
      [ch.includes('pressure') ? `Gas molecules: ${l} on the left, ${r} on the right. Higher pressure favours the side with fewer molecules.` : `Higher temperature favours the endothermic direction; lower temperature favours the exothermic direction.`, A], { marks: 2 }); });
  const equil = T({ id: 'sc-equil', pmt: ['c4'], title: 'Reversible Reactions & Equilibrium', grade: '4–9', spec: ['C4.13', 'C4.14', 'C4.15', 'C4.16', 'C4.17'],
    blurb: 'Dynamic equilibrium, the Haber process and predicting how equilibria shift.',
    videos: [V('5rC6f_P_A48', 'Reversible reactions and dynamic equilibrium', ['eq-1', 'eq-2']), V('KZPO23kia_o', 'Le Chatelier\'s principle', ['eq-3', 'eq-shift']), V('1_HoWz5Kxfk', 'The Haber process', ['eq-1', 'eq-2'])],
    cards: [['Reversible reactions', '⇌ means both directions.', 'Conditions can change the direction.'],
      ['Dynamic equilibrium', 'Forward rate = backward rate.', 'Amounts stay constant. Closed system only.'],
      ['Haber process', 'N₂ + 3H₂ ⇌ 2NH₃ (exothermic).', '450 °C, 200 atm, iron catalyst.', 'N₂ from air, H₂ from natural gas.'],
      ['Shifting equilibrium', 'Equilibrium opposes any change.', 'Temp up → endothermic way.', 'Pressure up → fewer gas molecules.', 'Add reactant → shifts right.']],
    flash: [['⇌', 'Reversible reaction'], ['Haber conditions', '450 °C, 200 atm, iron catalyst'], ['Dynamic equilibrium', 'Forward and backward rates equal'], ['Higher pressure favours…', 'Side with fewer gas molecules'], ['Higher temperature favours…', 'Endothermic direction']],
    gens: [...eqB, shift],
    learn: { read: ['Some reactions are reversible (⇌): the products can react to form the reactants again. In a closed system they reach dynamic equilibrium — the forward and backward reactions go at the same rate, so the amounts stop changing.',
      'The Haber process makes ammonia: N₂ + 3H₂ ⇌ 2NH₃. Nitrogen comes from the air and hydrogen from natural gas. Conditions: 450 °C, 200 atmospheres, iron catalyst.',
      'If conditions change, the equilibrium shifts to oppose the change. Raising temperature favours the endothermic direction. Raising pressure favours the side with fewer gas molecules. Adding a reactant shifts it towards the products.'],
      ex: ['N₂ + 3H₂ ⇌ 2NH₃ is exothermic. What happens to the yield of ammonia if the temperature is lowered?', ['Lower temperature favours the exothermic direction.', 'The forward reaction is exothermic.'], 'Yield increases (shifts right)'],
      tip: 'Count gas molecules using the big numbers in front of each formula.' } });

  /* ============ C6.1–6.16 Groups 1, 7 and 0 ============ */
  const grB = bank('gr', [
    Q(1, 'What are the Group 1 elements called?', 'Alkali metals', ['Halogens', 'Noble gases', 'Transition metals'], 'Group 7 = halogens, Group 0 = noble gases.'),
    Q(1, 'What forms when sodium reacts with water?', 'Sodium hydroxide and hydrogen', ['Sodium oxide and oxygen', 'Sodium chloride and water', 'Sodium carbonate'], 'Metal + water → metal hydroxide + hydrogen.'),
    Q(1, 'Why are noble gases unreactive?', 'They have full outer shells', ['They have no electrons', 'They are metals', 'They have one outer electron'], 'They don\'t need to lose or gain electrons.'),
    Q(1, 'What colour and state is bromine at room temperature?', 'Red-brown liquid', ['Yellow-green gas', 'Dark grey solid', 'Colourless gas'], 'Chlorine: yellow-green gas. Iodine: dark grey solid.'),
    Q(2, 'How does reactivity change going DOWN Group 1?', 'It increases', ['It decreases', 'It stays the same', 'It increases then decreases'], 'Potassium reacts more violently than sodium, which reacts more than lithium.'),
    Q(2, 'How does reactivity change going DOWN Group 7?', 'It decreases', ['It increases', 'It stays the same', 'It increases then decreases'], 'Fluorine is the most reactive halogen.'),
    Q(2, 'What is the test for chlorine?', 'Damp blue litmus paper turns red then is bleached white', ['Limewater turns milky', 'A lit splint pops', 'A glowing splint relights'], 'Chlorine is acidic and a bleach.'),
    Q(2, 'Why is argon used in filament light bulbs?', 'It is inert, so the hot filament doesn\'t react', ['It glows bright red', 'It is very dense', 'It conducts electricity'], 'Helium is used in balloons because it has a low density and is non-flammable.'),
    Q(2, 'How do the boiling points of the noble gases change down the group?', 'They increase', ['They decrease', 'They stay the same', 'They are all 0 °C'], 'Halogen melting and boiling points also increase down the group.'),
    Q(3, 'Explain why potassium is more reactive than sodium.', 'Its outer electron is further from the nucleus, so it is lost more easily', ['It has more outer electrons', 'Its outer electron is closer to the nucleus', 'It has fewer shells'], 'More shielding, weaker attraction to the nucleus.', { m: 3 }),
    Q(3, 'Explain why chlorine is more reactive than bromine.', 'Its outer shell is closer to the nucleus, so it gains an electron more easily', ['It has more shells', 'It loses electrons more easily', 'It has fewer outer electrons'], 'Stronger attraction for the incoming electron.', { m: 3 }),
    Q(3, 'Hydrogen chloride gas dissolves in water. What forms?', 'An acidic solution (hydrochloric acid)', ['An alkaline solution', 'A neutral solution', 'A precipitate'], 'Halogens react with hydrogen to form hydrogen halides, which are acidic in water.', { m: 1 }),
    Q(3, 'Chlorine is added to potassium bromide solution. What is oxidised?', 'Bromide ions (they lose electrons to form bromine)', ['Chlorine (it gains electrons)', 'Potassium ions', 'Nothing — it is not redox'], 'Cl₂ + 2Br⁻ → 2Cl⁻ + Br₂. Chlorine is reduced.', { m: 2 })
  ]);
  const HAL = ['fluorine', 'chlorine', 'bromine', 'iodine'], HAL_I = { chlorine: 'chloride', bromine: 'bromide', iodine: 'iodide', fluorine: 'fluoride' };
  const hdisp = calc('gr-disp', 2, () => { const a = pick(HAL.slice(1)), b = pick(HAL.slice(1).filter(x => x !== a)), yes = HAL.indexOf(a) < HAL.indexOf(b);
    const ans = yes ? `Yes — ${b} is displaced` : 'No reaction';
    return mc(`${a[0].toUpperCase() + a.slice(1)} water is added to potassium ${HAL_I[b]} solution. Will a displacement reaction happen?`, ans, [yes ? 'No reaction' : `Yes — ${b} is displaced`, `Yes — ${a} is displaced`, 'Yes — potassium is displaced'],
      ['A more reactive halogen displaces a less reactive one from its salt.', 'Reactivity: chlorine > bromine > iodine.', ans]); });
  const alkPredict = { id: 'gr-pred', level: 3, make: () => { const q = pick([['Rubidium is below potassium in Group 1. How will it react with water compared with potassium?', 'More vigorously', 'Reactivity increases down Group 1.'],
    ['Astatine is below iodine in Group 7. Predict its state at room temperature.', 'Solid', 'Melting points increase down Group 7: iodine is already a solid.'],
    ['Astatine is below iodine. Will iodine displace astatine from potassium astatide?', 'Yes, iodine is more reactive', 'Reactivity decreases down Group 7, so iodine is more reactive than astatine.'],
    ['Lithium is above sodium. How will it react with water compared with sodium?', 'Less vigorously', 'Reactivity increases down Group 1, so lithium is less reactive.'],
    ['Krypton is below argon in Group 0. Is its boiling point higher or lower?', 'Higher', 'Boiling points increase down Group 0.']]);
    const W = { 'More vigorously': ['Less vigorously', 'Exactly the same', 'It does not react'], 'Solid': ['Gas', 'Liquid', 'Aqueous'], 'Yes, iodine is more reactive': ['No, astatine is more reactive', 'No, halogens never displace each other', 'Only when heated to 1000 °C'], 'Less vigorously': ['More vigorously', 'Exactly the same', 'Explosively — more than sodium'], 'Higher': ['Lower', 'The same', 'It has no boiling point'] };
    return mc(q[0], q[1], W[q[1]], [q[2]], { marks: 1 }); } };
  const groups = T({ id: 'sc-groups', pmt: ['c6'], title: 'Groups 1, 7 & 0', grade: '2–8', spec: ['C6.1', 'C6.2', 'C6.3', 'C6.4', 'C6.5', 'C6.6', 'C6.7', 'C6.8', 'C6.9', 'C6.10', 'C6.11', 'C6.12', 'C6.13', 'C6.14', 'C6.15', 'C6.16'],
    blurb: 'Alkali metals, halogens and noble gases — trends, reactions and explanations.',
    videos: [V('TGZs93DzMDY', 'Group 1: alkali metals', ['gr-1', 'gr-2', 'gr-pred']), V('uYubwlPRdCs', 'Group 7 and Group 0', ['gr-2', 'gr-disp', 'gr-3'])],
    cards: [['Group 1', 'Soft, low melting points.', 'Metal + water → hydroxide + hydrogen.', 'Li fizzes; Na melts into a ball; K lilac flame.', 'More reactive down the group.'],
      ['Why Group 1 gets more reactive', 'Outer electron further from nucleus.', 'More shielding → lost more easily.'],
      ['Group 7', 'Cl₂ yellow-green gas; Br₂ red-brown liquid; I₂ dark grey solid.', 'Melting/boiling points up, reactivity down the group.', 'Test Cl₂: damp blue litmus → red → white.'],
      ['Halogen reactions', 'Metal + halogen → metal halide.', 'H₂ + halogen → hydrogen halide (acidic in water).', 'More reactive halogen displaces less reactive (redox).'],
      ['Group 0', 'Full outer shells → inert.', 'Argon in light bulbs; helium in balloons.', 'Boiling point and density increase down.']],
    flash: [['Group 1 + water', 'Metal hydroxide + hydrogen'], ['Group 1 reactivity trend', 'Increases down'], ['Group 7 reactivity trend', 'Decreases down'], ['Test for chlorine', 'Damp blue litmus → red → bleached'], ['Noble gases are inert because…', 'Full outer shell'], ['Iodine at room temperature', 'Dark grey solid']],
    gens: [...grB, hdisp, alkPredict],
    learn: { read: ['Group 1 (alkali metals) are soft with low melting points. They react with water to form a metal hydroxide and hydrogen: lithium fizzes, sodium melts into a ball, potassium burns with a lilac flame. Reactivity increases down the group because the outer electron is further from the nucleus and more shielded, so it is lost more easily.',
      'Group 7 (halogens): chlorine is a yellow-green gas, bromine a red-brown liquid, iodine a dark grey solid. Melting points rise and reactivity falls down the group, because it gets harder to gain an electron. Halogens react with metals to make metal halides, and with hydrogen to make hydrogen halides, which are acidic in water. A more reactive halogen displaces a less reactive one — a redox reaction. Test for chlorine: damp blue litmus turns red then bleaches.',
      'Group 0 (noble gases) have full outer shells so they are inert. Argon fills light bulbs; helium fills balloons (low density, non-flammable). Boiling points increase down the group.'],
      ex: ['Will bromine water react with potassium iodide solution?', ['Bromine is above iodine, so it is more reactive.', 'It displaces iodine.'], 'Yes — iodine forms (brown solution)'],
      tip: 'Group 1 trend is explained by LOSING electrons; Group 7 by GAINING them. Both get harder or easier with distance from the nucleus.' } });

  register('s8', [metals, equil, groups]);

  /* ============ C7.1–7.8 Rates of reaction ============ */
  const rtB = bank('rt', [
    Q(1, 'What is a catalyst?', 'A substance that speeds up a reaction without being used up', ['A reactant that is used up first', 'A product of the reaction', 'A substance that slows down a reaction'], 'Catalysts are not chemically changed.'),
    Q(1, 'Which change would speed up a reaction?', 'Increasing the temperature', ['Using bigger lumps', 'Diluting the acid', 'Cooling the mixture'], 'Also: higher concentration, higher pressure (gases), larger surface area, a catalyst.'),
    Q(1, 'What must happen for particles to react?', 'They must collide with enough energy', ['They must stay still', 'They must dissolve', 'They must be heated to 100 °C'], 'The minimum energy is the activation energy.'),
    Q(2, 'Why does powder react faster than lumps?', 'Larger surface area, so more frequent collisions', ['Powder is hotter', 'Powder has more energy per particle', 'Powder is a catalyst'], 'More particles are exposed to the other reactant.'),
    Q(2, 'Why does increasing concentration speed up a reaction?', 'More particles in the same volume, so more frequent collisions', ['The particles move faster', 'The activation energy is lower', 'The particles get bigger'], 'Pressure does the same thing for gases.'),
    Q(2, 'How does a catalyst increase the rate?', 'It provides a route with a lower activation energy', ['It gives particles more energy', 'It increases the concentration', 'It increases the temperature'], 'More collisions have enough energy to react.'),
    Q(2, 'What are enzymes?', 'Biological catalysts', ['Fuels', 'Products of combustion', 'Types of salt'], 'Yeast enzymes are used in fermentation to make alcohol.'),
    Q(3, 'Why does increasing the temperature speed up a reaction? Give BOTH reasons.', 'Particles collide more often AND more collisions have at least the activation energy', ['Particles get bigger and heavier', 'The concentration goes up and the volume goes down', 'The catalyst is used up faster'], 'The energy reason has the bigger effect.', { m: 2 }),
    Q(3, 'Which method measures the rate of marble chips reacting with acid?', 'Collect the CO₂ in a gas syringe and record the volume every 10 s', ['Time how long a cross takes to disappear', 'Measure the pH once at the end', 'Count the bubbles of hydrogen'], 'Or measure the loss in mass on a balance as CO₂ escapes.', { m: 1 }),
    Q(3, 'In the sodium thiosulfate and acid core practical, how is the rate followed?', 'Time how long it takes for a cross under the flask to disappear as a precipitate forms', ['Measure the volume of hydrogen made', 'Measure the mass gained', 'Use a pH meter'], 'Rate ∝ 1 ÷ time.', { m: 1 }),
    Q(3, 'On a graph of volume of gas against time, what does a steeper line mean?', 'A faster rate of reaction', ['A slower rate of reaction', 'The reaction has finished', 'Less product is made'], 'When the line goes flat, the reaction has stopped.', { m: 1 })
  ]);
  const mrate = calc('rt-mean', 2, () => { const t = pick([20, 25, 40, 50, 60, 80, 100, 120]), r = pick([0.2, 0.25, 0.4, 0.5, 0.75, 1, 1.5, 2]), v = Number((r * t).toFixed(3));
    return num(`A reaction produced ${f(v)} cm³ of gas in ${t} seconds. Calculate the mean rate of reaction in cm³/s.`, r, ['Mean rate = amount of product ÷ time', `${f(v)} ÷ ${t} = ${f(r)} cm³/s`]); });
  const mloss = calc('rt-mass', 3, () => { const t = pick([30, 40, 50, 60, 100, 120]), r = pick([0.01, 0.02, 0.025, 0.05]), m0 = pick([150, 152.4, 160.8, 180, 205.5]), m1 = Number((m0 - r * t).toFixed(3));
    return num(`Marble chips react with acid in a flask on a balance. The mass falls from ${f(m0)} g to ${f(m1)} g in ${t} seconds. Calculate the mean rate of reaction in g/s.`, r,
      [`Mass lost = ${f(m0)} − ${f(m1)} = ${f(m0 - m1)} g (carbon dioxide escaping)`, `Rate = ${f(m0 - m1)} ÷ ${t} = ${f(r)} g/s`], { marks: 2 }); });
  const rates = T({ id: 'sc-rates', pmt: ['c7'], title: 'Rates of Reaction', grade: '2–8', spec: ['C7.1', 'C7.2', 'C7.3', 'C7.4', 'C7.5', 'C7.6', 'C7.7', 'C7.8'],
    blurb: 'Collision theory, factors affecting rate, catalysts and the rates core practical.',
    videos: [V('HaQm4pNMZug', 'Measuring rates of reaction', ['rt-1', 'rt-mean']), V('JK7yPzO9POU', 'Factors affecting rate and collision theory', ['rt-1', 'rt-2', 'rt-3']), V('aanZzrUPEDw', 'Rates from graphs', ['rt-mean', 'rt-mass'])],
    cards: [['Collision theory', 'Particles must collide with at least the activation energy.', 'More frequent / more energetic collisions → faster.'],
      ['Factors', 'Temperature: more frequent AND more energetic collisions.', 'Concentration / pressure: more crowded → more frequent.', 'Surface area: more exposed → more frequent.'],
      ['Catalysts', 'Speed up, not used up.', 'Lower activation energy (alternative route).', 'Enzymes = biological catalysts (fermentation).'],
      ['Core practical 7.1', 'Marble chips + acid: gas syringe or mass loss.', 'Thiosulfate + acid: time for cross to disappear.'],
      ['Graphs', 'Steeper = faster.', 'Flat = finished.', 'Mean rate = change ÷ time.']],
    flash: [['Activation energy', 'Minimum energy for a collision to react'], ['Catalyst', 'Speeds up a reaction, not used up'], ['Why powder reacts faster', 'Larger surface area'], ['Temperature increases rate because…', 'More frequent and more energetic collisions'], ['Mean rate', 'Amount of product ÷ time']],
    gens: [...rtB, mrate, mloss],
    learn: { read: ['Particles react when they collide with at least the activation energy. Anything that makes collisions more frequent or more energetic speeds the reaction up.',
      'Higher temperature: particles move faster, so collisions are more frequent and more energetic. Higher concentration (or pressure for gases): more particles in the same space. Larger surface area (powder): more particles exposed. A catalyst gives an alternative route with lower activation energy and is not used up; enzymes are biological catalysts used to make alcohol.',
      'Core practical: follow a reaction by collecting gas in a syringe, by measuring mass loss, or by timing a colour change or a cross disappearing. On a graph, a steeper line means faster; flat means finished. Mean rate = amount of product ÷ time.'],
      ex: ['60 cm³ of gas is made in 30 s. Find the mean rate.', ['Rate = volume ÷ time', '60 ÷ 30'], '2 cm³/s'],
      tip: 'Always mention COLLISIONS (and frequency or energy) when explaining rate changes.' } });

  /* ============ C7.9–7.16 Energy changes ============ */
  const enB = bank('en', [
    Q(1, 'In an exothermic reaction, the temperature of the surroundings…', 'Rises', ['Falls', 'Stays the same', 'Drops to 0 °C'], 'Energy is transferred to the surroundings, e.g. combustion, neutralisation.'),
    Q(1, 'Which is an endothermic process?', 'Dissolving ammonium nitrate in water', ['Burning methane', 'Neutralising an acid', 'Respiration'], 'The solution gets colder.'),
    Q(2, 'Breaking bonds is…', 'Endothermic (energy taken in)', ['Exothermic (energy released)', 'Neither', 'Only exothermic in solids'], 'Making bonds is exothermic.'),
    Q(2, 'What is activation energy?', 'The minimum energy needed for a reaction to start', ['The energy released by a reaction', 'The energy stored in the products', 'The energy of a catalyst'], 'Shown as the "hump" on a reaction profile.'),
    Q(2, 'On a reaction profile for an exothermic reaction, the products are…', 'Lower in energy than the reactants', ['Higher in energy than the reactants', 'At the same level as the reactants', 'Above the activation energy'], 'The difference is the energy given out.'),
    Q(3, 'A reaction is exothermic overall. What does this tell you about the bonds?', 'More energy is released making new bonds than is taken in breaking bonds', ['More energy is taken in breaking bonds than released making bonds', 'No bonds are broken', 'Only bonds are broken'], 'Energy change = bonds broken − bonds made (negative = exothermic).', { m: 2 }),
    Q(3, 'How would you measure the temperature change in a neutralisation reaction?', 'Mix in a polystyrene cup with a lid and record the highest temperature with a thermometer', ['Heat the acid with a Bunsen burner', 'Use a gas syringe', 'Measure the pH only'], 'Polystyrene insulates, reducing energy loss.', { m: 2 })
  ]);
  const BE = { 'H–H': 436, 'Cl–Cl': 243, 'H–Cl': 432, 'Br–Br': 193, 'H–Br': 366, 'C–H': 413, 'O=O': 498, 'C=O': 805, 'O–H': 464, 'N≡N': 945, 'N–H': 391, 'I–I': 151, 'H–I': 299 };
  const BRX = [['H₂ + Cl₂ → 2HCl', [['H–H', 1], ['Cl–Cl', 1]], [['H–Cl', 2]]], ['H₂ + Br₂ → 2HBr', [['H–H', 1], ['Br–Br', 1]], [['H–Br', 2]]], ['H₂ + I₂ → 2HI', [['H–H', 1], ['I–I', 1]], [['H–I', 2]]],
    ['CH₄ + 2O₂ → CO₂ + 2H₂O', [['C–H', 4], ['O=O', 2]], [['C=O', 2], ['O–H', 4]]], ['N₂ + 3H₂ → 2NH₃', [['N≡N', 1], ['H–H', 3]], [['N–H', 6]]], ['2H₂ + O₂ → 2H₂O', [['H–H', 2], ['O=O', 1]], [['O–H', 4]]],
    ['2HCl → H₂ + Cl₂', [['H–Cl', 2]], [['H–H', 1], ['Cl–Cl', 1]]], ['2NH₃ → N₂ + 3H₂', [['N–H', 6]], [['N≡N', 1], ['H–H', 3]]]];
  const bond = calc('en-bond', 3, () => { const [eq, br, mk] = pick(BRX), names = [...new Set([...br, ...mk].map(x => x[0]))];
    const brk = br.reduce((s, [b, n]) => s + BE[b] * n, 0), mad = mk.reduce((s, [b, n]) => s + BE[b] * n, 0), dh = brk - mad;
    return num(`${eq}. Use the bond energies to calculate the energy change in kJ/mol. (Bond energies in kJ/mol: ${names.map(b => `${b} = ${BE[b]}`).join(', ')}) Use a minus sign if exothermic.`, dh,
      [`Bonds broken: ${br.map(([b, n]) => `${n} × ${b}`).join(' + ')} = ${f(brk)} kJ`, `Bonds made: ${mk.map(([b, n]) => `${n} × ${b}`).join(' + ')} = ${f(mad)} kJ`, `Energy change = broken − made = ${f(brk)} − ${f(mad)} = ${f(dh)} kJ/mol`, dh < 0 ? 'Negative → exothermic' : 'Positive → endothermic'], { marks: 3 }); });
  const exoq = calc('en-dt', 2, () => { const t1 = pick([18, 19, 20, 21, 22]), d = pick([-8, -6, -4.5, -3, 3.5, 5, 7, 9.5, 12]), t2 = Number((t1 + d).toFixed(1)), ans = d > 0 ? 'Exothermic' : 'Endothermic';
    return mc(`The temperature of a solution changes from ${t1} °C to ${f(t2)} °C during a reaction. Is the reaction exothermic or endothermic?`, ans, [d > 0 ? 'Endothermic' : 'Exothermic', 'Neither — no energy change', 'Both at the same time'],
      [d > 0 ? 'Temperature rose → energy released to the surroundings.' : 'Temperature fell → energy taken in from the surroundings.', ans]); });
  const energy = T({ id: 'sc-energy', pmt: ['c7'], title: 'Energy Changes & Bond Energies', grade: '3–9', spec: ['C7.9', 'C7.10', 'C7.11', 'C7.12', 'C7.13', 'C7.14', 'C7.15', 'C7.16'],
    blurb: 'Exothermic and endothermic reactions, reaction profiles and bond energy calculations.',
    videos: [V('hNNvIsQLSV8', 'Exothermic and endothermic reactions', ['en-1', 'en-2', 'en-dt']), V('CegXaqWMyr4', 'Bond energies', ['en-2', 'en-bond'])],
    cards: [['Exothermic', 'Energy given out — surroundings get hotter.', 'Combustion, neutralisation, many displacements.'],
      ['Endothermic', 'Energy taken in — surroundings get colder.', 'E.g. some salts dissolving, thermal decomposition.'],
      ['Bonds', 'Breaking bonds: endothermic.', 'Making bonds: exothermic.', 'Energy change = broken − made.'],
      ['Reaction profiles', 'Activation energy = hump from reactants.', 'Exothermic: products lower. Endothermic: products higher.'],
      ['Measuring', 'Polystyrene cup + lid + thermometer.', 'Record start and highest/lowest temperature.']],
    flash: [['Exothermic', 'Gives out energy; temperature rises'], ['Endothermic', 'Takes in energy; temperature falls'], ['Bond breaking is…', 'Endothermic'], ['Energy change formula', 'Bonds broken − bonds made'], ['Negative energy change', 'Exothermic']],
    gens: [...enB, bond, exoq],
    learn: { read: ['Exothermic reactions transfer energy to the surroundings (temperature rises): combustion, neutralisation. Endothermic reactions take energy in (temperature falls): e.g. dissolving ammonium nitrate. Measure the change in a polystyrene cup with a lid and a thermometer.',
      'Breaking bonds takes in energy (endothermic); making bonds releases energy (exothermic). Energy change = energy to break bonds − energy released making bonds. Negative = exothermic, positive = endothermic.',
      'A reaction profile shows reactants, products and the activation energy — the minimum energy needed to start the reaction. For exothermic reactions the products are lower than the reactants.'],
      ex: ['H₂ + Cl₂ → 2HCl. H–H 436, Cl–Cl 243, H–Cl 432. Energy change?', ['Broken: 436 + 243 = 679', 'Made: 2 × 432 = 864', '679 − 864'], '−185 kJ/mol (exothermic)'],
      tip: 'Count every bond: CH₄ has FOUR C–H bonds, and 2O₂ means TWO O=O bonds.' } });

  register('s9', [rates, energy]);

  /* ============ C8.1–8.17 Fuels ============ */
  const fuB = bank('fu', [
    Q(1, 'What is a hydrocarbon?', 'A compound of hydrogen and carbon only', ['Any compound containing carbon', 'A mixture of hydrogen and oxygen', 'A compound of carbon and oxygen'], 'E.g. methane, CH₄.'),
    Q(1, 'Why is crude oil called non-renewable?', 'It is being used up much faster than it forms (it is finite)', ['It can be made quickly in a lab', 'It is a pure substance', 'It comes from plants growing now'], 'It formed over millions of years from ancient biomass.'),
    Q(1, 'What are the products of complete combustion of a hydrocarbon?', 'Carbon dioxide and water', ['Carbon monoxide and water', 'Carbon and hydrogen', 'Methane and oxygen'], 'Complete combustion needs plenty of oxygen.'),
    Q(2, 'How is crude oil separated?', 'Fractional distillation', ['Filtration', 'Electrolysis', 'Crystallisation'], 'The column is hottest at the bottom.'),
    Q(2, 'Which fraction is used as aircraft fuel?', 'Kerosene', ['Bitumen', 'Fuel oil', 'Gases'], 'From the top: gases, petrol, kerosene, diesel, fuel oil, bitumen.'),
    Q(2, 'Compared with short hydrocarbon chains, long chains…', 'Have higher boiling points, are more viscous and harder to ignite', ['Have lower boiling points and ignite easily', 'Are runnier', 'Are always gases'], 'Stronger forces between bigger molecules.'),
    Q(2, 'Why is carbon monoxide dangerous?', 'It binds to haemoglobin, so blood carries less oxygen', ['It causes acid rain', 'It is a greenhouse gas only', 'It is very smelly'], 'It is colourless and odourless — use CO alarms.'),
    Q(2, 'How does sulfur dioxide cause acid rain?', 'It dissolves in rain water to form an acid', ['It blocks sunlight', 'It reacts with nitrogen', 'It absorbs infrared'], 'Sulfur impurities in fuels burn to SO₂. Acid rain damages buildings and kills trees and fish.'),
    Q(3, 'What is cracking?', 'Breaking long alkanes into shorter, more useful alkanes and alkenes', ['Separating crude oil by boiling point', 'Burning fuel in plenty of oxygen', 'Joining alkenes into polymers'], 'Uses heat and a catalyst.', { m: 1 }),
    Q(3, 'Why is cracking necessary?', 'There is more demand for short-chain fractions like petrol than crude oil supplies', ['Long chains are more useful', 'Crude oil contains no short chains', 'It removes sulfur'], 'It also makes alkenes for polymers.', { m: 2 }),
    Q(3, 'How do oxides of nitrogen form in car engines?', 'Nitrogen and oxygen from the air react at the high temperature', ['Nitrogen in petrol burns', 'Oxygen reacts with carbon', 'Sulfur reacts with nitrogen'], 'They are pollutants that cause acid rain and breathing problems.', { m: 1 }),
    Q(3, 'Which is a disadvantage of hydrogen as a car fuel?', 'It is hard to store and is often made using fossil fuels', ['It produces carbon dioxide', 'It produces soot', 'It is not flammable'], 'Advantage: the only product of burning is water.', { m: 2 }),
    Q(3, 'What is a homologous series?', 'A family of compounds with the same general formula, differing by CH₂', ['A mixture of hydrocarbons', 'Compounds with identical boiling points', 'Elements in the same group'], 'Similar chemical properties and a gradual trend in physical properties, e.g. alkanes.', { m: 1 })
  ]);
  const FR = ['gases', 'petrol', 'kerosene', 'diesel oil', 'fuel oil', 'bitumen'];
  const frac = calc('fu-frac', 2, () => { let a = ri(0, 5), b = ri(0, 5); while (b === a) b = ri(0, 5); const p = pick(['higher boiling point', 'lower boiling point', 'longer molecules', 'is more viscous']);
    const first = (p === 'lower boiling point') ? (a < b ? FR[a] : FR[b]) : (a > b ? FR[a] : FR[b]);
    return mc(`Which fraction has the ${p === 'is more viscous' ? 'higher viscosity' : p}: ${FR[a]} or ${FR[b]}?`, first[0].toUpperCase() + first.slice(1), [(first === FR[a] ? FR[b] : FR[a]).replace(/^./, c => c.toUpperCase()), 'They are the same', 'It depends on the weather'],
      ['Order from the top of the column: gases, petrol, kerosene, diesel oil, fuel oil, bitumen.', 'Lower down = longer molecules, higher boiling point, more viscous, harder to ignite.']); });
  const fuels = T({ id: 'sc-fuels', pmt: ['c8'], title: 'Crude Oil, Fuels & Pollution', grade: '2–8', spec: ['C8.1', 'C8.2', 'C8.3', 'C8.4', 'C8.5', 'C8.6', 'C8.7', 'C8.8', 'C8.9', 'C8.10', 'C8.11', 'C8.12', 'C8.13', 'C8.14', 'C8.15', 'C8.16', 'C8.17'],
    blurb: 'Hydrocarbons, fractional distillation, combustion, pollutants, hydrogen fuel and cracking.',
    videos: [V('2ATXC_weN7s', 'Hydrocarbons and alkanes', ['fu-1', 'fu-3']), V('CjmriZq5xRo', 'Crude oil and fractional distillation', ['fu-2', 'fu-frac']), V('H0Z_R6GLo9A', 'Air pollution', ['fu-2']), V('bOiYLKX9ZRY', 'Cracking crude oil', ['fu-3'])],
    cards: [['Crude oil', 'Mixture of hydrocarbons (mostly alkanes), chains and rings.', 'Finite — non-renewable.', 'Petrol, kerosene, diesel, methane: fossil fuels.'],
      ['Fractions (top → bottom)', 'Gases → petrol → kerosene → diesel → fuel oil → bitumen.', 'Lower = longer chains, higher boiling point, more viscous.'],
      ['Combustion', 'Complete: CO₂ + water.', 'Incomplete: CO (toxic) and C (soot).'],
      ['Pollutants', 'SO₂ (sulfur impurities) → acid rain.', 'NOₓ (N₂ + O₂ in hot engines) → acid rain.', 'CO → less O₂ carried by blood.'],
      ['Hydrogen fuel', '+ Only product is water.', '− Hard to store; often made from fossil fuels.'],
      ['Cracking', 'Long alkanes → short alkanes + alkenes.', 'Heat + catalyst. Meets demand for petrol.']],
    flash: [['Hydrocarbon', 'Hydrogen and carbon only'], ['Aircraft fuel fraction', 'Kerosene'], ['Incomplete combustion products', 'Carbon monoxide, soot (and water)'], ['Cause of acid rain', 'SO₂ and nitrogen oxides'], ['Cracking makes', 'Shorter alkanes and alkenes'], ['Homologous series', 'Same general formula, differ by CH₂']],
    gens: [...fuB, frac],
    learn: { read: ['Crude oil is a finite mixture of hydrocarbons (compounds of hydrogen and carbon only), mostly alkanes. It is separated by fractional distillation: the column is hottest at the bottom, so long-chain fractions (fuel oil, bitumen) condense low down and short ones (gases, petrol) near the top. Longer chains have higher boiling points, are more viscous and harder to ignite. Alkanes form a homologous series.',
      'Complete combustion gives carbon dioxide and water. In limited oxygen, incomplete combustion gives toxic carbon monoxide and soot. Sulfur impurities burn to sulfur dioxide, and hot engines make nitrogen oxides — both cause acid rain.',
      'Hydrogen is a clean fuel (only water is produced) but is hard to store and is usually made using fossil fuels. Cracking breaks long alkanes into shorter alkanes and alkenes, because demand for petrol is bigger than the supply from crude oil.'],
      ex: ['Explain why incomplete combustion in a gas boiler is dangerous.', ['Not enough oxygen → carbon monoxide forms.', 'CO binds to haemoglobin, reducing oxygen in the blood. It is colourless and odourless.'], 'Carbon monoxide poisoning'],
      tip: 'Fractions order: "Get Paid Kind Doctors For Bitumen" — gases, petrol, kerosene, diesel, fuel oil, bitumen.' } });

  /* ============ C8.18–8.26 The atmosphere ============ */
  const atmB = bank('atm', [
    Q(1, 'What is the test for oxygen?', 'A glowing splint relights', ['A lit splint pops', 'Limewater turns milky', 'Damp litmus bleaches'], 'Oxygen supports combustion.'),
    Q(1, 'About what percentage of today\'s atmosphere is nitrogen?', '78%', ['21%', '1%', '0.04%'], 'Oxygen about 21%, argon about 1%, CO₂ about 0.04%.'),
    Q(1, 'Where did the gases of Earth\'s early atmosphere come from?', 'Volcanoes', ['Plants', 'The oceans', 'The Sun'], 'Volcanic activity released CO₂ and water vapour.'),
    Q(2, 'What was the early atmosphere mainly made of?', 'Carbon dioxide and water vapour, with little or no oxygen', ['Mostly oxygen and nitrogen', 'Mostly argon', 'Mostly methane only'], 'Small amounts of other gases too.'),
    Q(2, 'How did the oceans form?', 'Water vapour condensed as the Earth cooled', ['Ice arrived from space only', 'Rain from photosynthesis', 'Volcanoes released liquid water'], 'Then CO₂ dissolved in the oceans.'),
    Q(2, 'What increased the amount of oxygen in the atmosphere?', 'Photosynthesis by early plants and algae', ['Volcanic eruptions', 'Respiration', 'Burning fossil fuels'], 'CO₂ + water → glucose + oxygen.'),
    Q(2, 'Which gases are greenhouse gases?', 'Carbon dioxide, methane and water vapour', ['Nitrogen and oxygen', 'Argon and helium', 'Hydrogen and nitrogen'], 'They absorb heat radiation.'),
    Q(3, 'How does the greenhouse effect work?', 'Greenhouse gases absorb infrared radiation from the Earth and re-emit it, warming the atmosphere', ['They block sunlight from reaching the Earth', 'They create holes in the ozone layer', 'They reflect all radiation back to space'], 'More greenhouse gas → more warming.', { m: 3 }),
    Q(3, 'Which is evidence that human activity is causing climate change?', 'Global temperature has risen as CO₂ from burning fossil fuels has risen', ['The weather is different every day', 'Volcanoes still erupt', 'The Sun is getting smaller'], 'Correlation, backed by models — but the system is complex, so there is some uncertainty.', { m: 2 }),
    Q(3, 'Which is a likely effect of more CO₂ and methane in the atmosphere?', 'Rising sea levels as ice melts', ['More oxygen in the air', 'Colder winters everywhere', 'Less acid rain'], 'Also more extreme weather and changes to habitats.', { m: 1 })
  ]);
  const atmos = T({ id: 'sc-atmos', pmt: ['c8'], title: 'The Atmosphere & Climate Change', grade: '2–7', spec: ['C8.18', 'C8.19', 'C8.20', 'C8.21', 'C8.22', 'C8.23', 'C8.24', 'C8.25', 'C8.26'],
    blurb: 'How the atmosphere evolved, the oxygen test, the greenhouse effect and climate change.',
    videos: [V('DnFcyhsSVGg', 'Evolution of the atmosphere', ['atm-1', 'atm-2']), V('5ZzDxYY48HQ', 'Greenhouse gases and climate change', ['atm-2', 'atm-3'])],
    cards: [['Early atmosphere', 'From volcanoes.', 'Mostly CO₂ and water vapour; little or no O₂.'],
      ['How it changed', 'Water vapour condensed → oceans.', 'CO₂ dissolved in oceans.', 'Photosynthesis added O₂.'],
      ['Today', '≈ 78% N₂, 21% O₂, 1% Ar, 0.04% CO₂.', 'Oxygen test: glowing splint relights.'],
      ['Greenhouse effect', 'CO₂, CH₄, H₂O absorb infrared from Earth and re-emit it.'],
      ['Climate change', 'Evidence: CO₂ and temperature rising together.', 'Effects: sea level rise, extreme weather.']],
    flash: [['Oxygen test', 'Glowing splint relights'], ['% nitrogen now', '≈ 78%'], ['Early atmosphere source', 'Volcanoes'], ['What added oxygen', 'Photosynthesis'], ['Greenhouse gases', 'CO₂, methane, water vapour']],
    gens: [...atmB],
    learn: { read: ['Earth\'s early atmosphere came from volcanoes: mostly carbon dioxide and water vapour, with little or no oxygen. As Earth cooled, water vapour condensed to form oceans, and carbon dioxide dissolved in them. Early plants and algae photosynthesised, adding oxygen.',
      'Today the air is about 78% nitrogen, 21% oxygen, 1% argon and 0.04% carbon dioxide. Test for oxygen: a glowing splint relights.',
      'Greenhouse gases (carbon dioxide, methane, water vapour) absorb infrared radiation given off by the Earth and re-emit it, keeping the Earth warm. Burning fossil fuels and farming have raised CO₂ and methane levels, and global temperatures have risen too. Likely effects: melting ice, rising sea levels, more extreme weather.'],
      ex: ['Give two ways CO₂ was removed from the early atmosphere.', ['It dissolved in the oceans.', 'Plants used it in photosynthesis.'], 'Dissolving in oceans; photosynthesis'],
      tip: 'Greenhouse gases absorb INFRARED radiation given off by the Earth, not sunlight coming in.' } });

  register('s9', [fuels, atmos]);
})();
