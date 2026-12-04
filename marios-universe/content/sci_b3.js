/* Atomos — Biology Paper 2, Regions 4–5: Plants (Topic 6), Hormones (Topic 7), Exchange & transport (Topic 8), Ecosystems (Topic 9). */
(function () {
  const { V, Q, bank, calc, ids, f, T, register, ri, pick, mc, num, shuffle, round } = window.SCQ;

  /* ============ B6.1–6.6 Photosynthesis ============ */
  const phoB = bank('pho', [
    Q(1, 'What is the word equation for photosynthesis?', 'Carbon dioxide + water → glucose + oxygen', ['Glucose + oxygen → carbon dioxide + water', 'Oxygen + water → glucose + carbon dioxide', 'Glucose → lactic acid'], 'Light energy is absorbed by chlorophyll in chloroplasts.'),
    Q(1, 'Where in a plant cell does photosynthesis happen?', 'Chloroplasts', ['Mitochondria', 'Nucleus', 'Vacuole'], 'Chloroplasts contain chlorophyll, which absorbs light.'),
    Q(1, 'Why are photosynthetic organisms so important?', 'They are the main producers of food and biomass for life on Earth', ['They are the main consumers in food chains', 'They release carbon dioxide for animals', 'They break down dead material'], 'Almost all food chains start with a producer.'),
    Q(2, 'Photosynthesis is an endothermic reaction. What does this mean?', 'It takes in energy (light) from the surroundings', ['It releases energy to the surroundings', 'It only happens at night', 'It needs no energy'], 'Light energy is transferred to chemical energy in glucose.'),
    Q(2, 'What is a limiting factor?', 'The factor in short supply that stops the rate going any higher', ['The factor that is always light', 'A factor that kills the plant', 'The product of photosynthesis'], 'The three limiting factors are light intensity, CO₂ concentration and temperature.'),
    Q(2, 'Why does the rate of photosynthesis fall at very high temperatures?', 'The enzymes are denatured', ['There is too much light', 'The plant runs out of water instantly', 'Chlorophyll turns into glucose'], 'Photosynthesis is controlled by enzymes.'),
    Q(3, 'On a graph of rate against light intensity, the line levels off. What does this show?', 'Something else (CO₂ or temperature) is now the limiting factor', ['Light is still the limiting factor', 'The plant has died', 'Photosynthesis has stopped'], 'Increasing light no longer helps, so another factor limits the rate.', { m: 2 }),
    Q(3, 'In the pondweed core practical, how is the rate of photosynthesis measured?', 'By counting bubbles of oxygen (or measuring gas volume) in a set time', ['By measuring the mass of the pondweed', 'By timing how long the lamp stays on', 'By testing the water for starch'], 'Move the lamp to different distances and keep temperature and CO₂ the same.', { m: 1 }),
    Q(3, 'What happens to light intensity if the lamp is moved twice as far away?', 'It falls to a quarter', ['It halves', 'It doubles', 'It stays the same'], 'Inverse square law: intensity ∝ 1 ÷ distance². (½)² = ¼.', { m: 2 })
  ]);
  const inv = calc('pho-inv', 3, () => { const d1 = pick([10, 20, 25, 30, 40, 50]), k = pick([2, 4, 0.5]), d2 = d1 * k, I1 = pick([400, 800, 1200, 1600, 3200]), I2 = I1 * (d1 / d2) ** 2;
    return num(`Light intensity at ${d1} cm from a lamp is ${f(I1)} arbitrary units. Using the inverse square law, calculate the light intensity at ${f(d2)} cm.`, I2,
      ['Light intensity ∝ 1 ÷ distance²', `Distance × ${f(k)}, so intensity × 1 ÷ ${f(k)}² = × ${f((1 / k) ** 2)}`, `${f(I1)} × ${f((1 / k) ** 2)} = ${f(I2)}`], { marks: 3 }); });
  const bub = calc('pho-rate', 2, () => { const t = pick([2, 4, 5]), r = pick([3, 4, 6, 8, 9, 12, 15]), n = r * t;
    return num(`A piece of pondweed gave off ${n} bubbles of oxygen in ${t} minutes. Calculate the rate of photosynthesis in bubbles per minute.`, r, ['Rate = bubbles ÷ time', `${n} ÷ ${t} = ${r} bubbles per minute`]); });
  const photo = T({ id: 'sc-photo', pmt: ['b6'], title: 'Photosynthesis', grade: '2–8', spec: ['B6.1', 'B6.2', 'B6.3', 'B6.4', 'B6.5', 'B6.6'],
    blurb: 'The equation, limiting factors, the light core practical and the inverse square law.',
    videos: [V('cucQtak-jco', 'Photosynthesis', ['pho-1', 'pho-2']), V('6sLrh-SDv_Y', 'Factors affecting the rate of photosynthesis', ['pho-2', 'pho-3', 'pho-rate', 'pho-inv'])],
    cards: [['Photosynthesis', 'Carbon dioxide + water → glucose + oxygen.', 'In chloroplasts, using light.', 'Endothermic.'],
      ['Limiting factors', 'Light intensity, CO₂ concentration, temperature.', 'The one in shortest supply limits the rate.', 'Too hot → enzymes denature.'],
      ['Core practical 6.5', 'Pondweed + lamp at different distances.', 'Count O₂ bubbles per minute.', 'Control temperature and CO₂.'],
      ['Inverse square law', 'Light intensity ∝ 1 ÷ distance².', 'Double the distance → ¼ the intensity.']],
    flash: [['Photosynthesis equation', 'CO₂ + water → glucose + oxygen'], ['Endothermic', 'Takes in energy'], ['Three limiting factors', 'Light, CO₂, temperature'], ['Double the lamp distance', 'Light intensity ÷ 4'],
      ['Why does rate drop when very hot?', 'Enzymes denature']],
    gens: [...phoB, inv, bub],
    learn: { read: ['Photosynthesis: carbon dioxide + water → glucose + oxygen. It happens in chloroplasts and is endothermic — it takes in light energy. Plants and algae are the main producers of food and biomass.',
      'The rate is limited by light intensity, carbon dioxide concentration and temperature. Whichever is in shortest supply is the limiting factor. On a graph, when the line levels off, a different factor has become limiting. Too high a temperature denatures the enzymes.',
      'Core practical: put pondweed in water with a lamp at different distances and count the oxygen bubbles per minute. Light intensity follows the inverse square law: intensity ∝ 1 ÷ distance², so doubling the distance gives a quarter of the light.'],
      ex: ['Intensity is 800 units at 20 cm. What is it at 40 cm?', ['Distance doubled.', 'Intensity × (½)² = × ¼.', '800 ÷ 4'], '200 units'],
      tip: 'In a limiting factor graph, say WHICH factor limits each part: rising part = light; flat part = CO₂ or temperature.' } });

  /* ============ B6.7–6.13 Transport in plants ============ */
  const ptB = bank('pt', [
    Q(1, 'How do root hair cells absorb water?', 'By osmosis', ['By active transport', 'By photosynthesis', 'By translocation'], 'Mineral ions are absorbed by active transport.'),
    Q(1, 'Which tissue carries water up a plant?', 'Xylem', ['Phloem', 'Root hair cells', 'Guard cells'], 'Xylem carries water and mineral ions from roots to leaves.'),
    Q(1, 'Which tissue carries sugars around a plant?', 'Phloem', ['Xylem', 'Stomata', 'Root hairs'], 'Moving sucrose in the phloem is called translocation.'),
    Q(2, 'What is transpiration?', 'The loss of water vapour from the leaves', ['The movement of sugar in the phloem', 'Absorbing minerals into roots', 'Making glucose in leaves'], 'Water evaporates and diffuses out through the stomata.'),
    Q(2, 'What do guard cells do?', 'Open and close the stomata', ['Carry water up the stem', 'Make sucrose', 'Absorb mineral ions'], 'When guard cells are turgid the stoma opens.'),
    Q(2, 'How are root hair cells adapted?', 'A long extension gives a large surface area', ['They have lots of chloroplasts', 'They have thick waxy walls', 'They are dead and hollow'], 'More surface area → faster absorption.'),
    Q(2, 'How is xylem adapted to carry water?', 'Dead cells with no end walls, forming hollow tubes strengthened by lignin', ['Living cells with sieve plates', 'Cells full of chloroplasts', 'Cells with many mitochondria'], 'A continuous tube lets water flow up easily.'),
    Q(3, 'Why do phloem companion cells have many mitochondria?', 'To release energy for translocation (active loading of sucrose)', ['To carry out photosynthesis', 'To store water', 'To make lignin'], 'Translocation needs energy.', { m: 1 }),
    Q(3, 'Which change would INCREASE the rate of transpiration?', 'Higher temperature', ['Lower light intensity', 'Still air', 'Lower temperature'], 'Higher temperature, more light and more air movement all speed up transpiration.', { m: 1 }),
    Q(3, 'Why does wind increase the rate of transpiration?', 'It blows water vapour away, keeping the concentration gradient steep', ['It cools the leaves', 'It closes the stomata', 'It adds water to the leaves'], 'Water vapour diffuses out faster when the air outside stays dry.', { m: 2 })
  ]);
  const pot = calc('pt-rate', 2, () => { const t = pick([2, 4, 5, 10]), r = pick([1.5, 2, 2.5, 3, 4, 6, 7.5]), d = r * t;
    return num(`In a potometer, the air bubble moved ${f(d)} mm in ${t} minutes. Calculate the rate of water uptake in mm per minute.`, r, ['Rate = distance moved ÷ time', `${f(d)} ÷ ${t} = ${f(r)} mm/min`]); });
  const pot2 = calc('pt-vol', 3, () => { const t = pick([5, 10, 20]), v = pick([0.1, 0.2, 0.3, 0.4, 0.5]) * t;
    return num(`A plant took up ${f(v)} cm³ of water in ${t} minutes. Calculate the mean rate of water uptake in cm³ per hour.`, v / t * 60,
      [`Per minute: ${f(v)} ÷ ${t} = ${f(v / t)} cm³/min`, `Per hour: × 60 = ${f(v / t * 60)} cm³/h`], { marks: 2 }); });
  const plantTrans = T({ id: 'sc-planttrans', pmt: ['b6'], title: 'Transport in Plants', grade: '2–7', spec: ['B6.7', 'B6.8', 'B6.9', 'B6.10', 'B6.12', 'B6.13'],
    blurb: 'Root hairs, xylem and phloem, stomata, transpiration and translocation.',
    videos: [V('c9aUWHleZ_k', 'Structure of a leaf', ['pt-1', 'pt-2']), V('s06FvGH3QJo', 'Transpiration and translocation', ['pt-1', 'pt-2', 'pt-3', 'pt-rate'])],
    cards: [['Root hair cells', 'Large surface area.', 'Water in by osmosis.', 'Minerals in by active transport.'],
      ['Xylem', 'Water + minerals, roots → leaves.', 'Dead hollow cells, lignin, no end walls.'],
      ['Phloem', 'Sucrose, both directions (translocation).', 'Living cells, sieve plates, companion cells with mitochondria.'],
      ['Transpiration', 'Water vapour lost through stomata.', 'Guard cells open/close stomata.', 'Faster: more light, higher temperature, more wind.']],
    flash: [['Xylem carries', 'Water and mineral ions'], ['Phloem carries', 'Sucrose (dissolved sugars)'], ['Translocation', 'Movement of sucrose in phloem'], ['Transpiration', 'Loss of water vapour from leaves'],
      ['Guard cells', 'Control the opening of stomata'], ['Minerals enter roots by…', 'Active transport']],
    gens: [...ptB, pot, pot2],
    learn: { read: ['Root hair cells have a large surface area. Water enters by osmosis; mineral ions by active transport.',
      'Xylem is made of dead, hollow cells with no end walls, strengthened with lignin. It carries water and minerals up from the roots. Phloem is living tissue with sieve plates and companion cells. It carries sucrose up and down the plant — translocation — which needs energy.',
      'Transpiration is the loss of water vapour from leaves through stomata, opened and closed by guard cells. It is faster with more light, higher temperature and more air movement. A potometer measures the rate of water uptake: rate = distance moved by the bubble ÷ time.'],
      ex: ['The bubble moved 18 mm in 4 minutes. Find the rate.', ['Rate = distance ÷ time', '18 ÷ 4'], '4.5 mm/min'],
      tip: 'Xylem and phloem: think "xylem = water goes up (x marks the water)". Phloem = food.' } });

  register('s4', [photo, plantTrans]);

  /* ============ B7.1–7.3, 7.9 Hormones ============ */
  const horB = bank('hor', [
    Q(1, 'How do hormones travel to their target organs?', 'In the blood', ['Along neurones', 'Through the air', 'In the lymph only'], 'Hormones are chemical messengers made by endocrine glands.'),
    Q(1, 'Which gland makes insulin?', 'Pancreas', ['Thyroid', 'Adrenal gland', 'Pituitary gland'], 'The pancreas makes insulin and glucagon.'),
    Q(1, 'Which gland makes adrenaline?', 'Adrenal glands', ['Pancreas', 'Ovaries', 'Thyroid'], 'Adrenal glands sit on top of the kidneys.'),
    Q(2, 'What is homeostasis?', 'Keeping the internal environment constant', ['Making new cells by mitosis', 'Responding to light', 'The spread of disease'], 'E.g. body temperature, blood glucose and water levels.'),
    Q(2, 'Which hormone does the thyroid gland make?', 'Thyroxine', ['Insulin', 'Adrenaline', 'Oestrogen'], 'Thyroxine controls the metabolic rate.'),
    Q(2, 'Compared with nerves, hormonal responses are…', 'Slower but longer-lasting', ['Faster and shorter-lasting', 'Faster and longer-lasting', 'Exactly the same'], 'Hormones travel in the blood, so they take longer to arrive.'),
    Q(3, 'Which is an effect of adrenaline?', 'Increased heart rate, sending more oxygen and glucose to muscles', ['Lower heart rate to save energy', 'More glucose stored as glycogen', 'Slower breathing'], 'Adrenaline prepares the body for "fight or flight".', { m: 2 }),
    Q(3, 'How is thyroxine controlled by negative feedback?', 'High thyroxine levels inhibit the release of TSH from the pituitary', ['High thyroxine levels increase TSH release', 'Insulin controls thyroxine', 'Thyroxine is only made at night'], 'Less TSH → less thyroxine, bringing levels back to normal.', { m: 2 }),
    Q(3, 'Which gland releases TSH?', 'Pituitary gland', ['Thyroid gland', 'Pancreas', 'Testes'], 'TSH (thyroid-stimulating hormone) tells the thyroid to release thyroxine.', { m: 1 })
  ]);
  const hormones = T({ id: 'sc-hormones', pmt: ['b7'], title: 'Hormones & Homeostasis', grade: '2–8', spec: ['B7.1', 'B7.2', 'B7.3', 'B7.9'],
    blurb: 'Endocrine glands, adrenaline, thyroxine and negative feedback.',
    videos: [V('2fctpbrN0s8', 'The endocrine system', ['hor-1', 'hor-2']), V('zvDwNd_aKsk', 'Homeostasis and negative feedback', ['hor-2', 'hor-3'])],
    cards: [['Glands and hormones', 'Pituitary: TSH, FSH, LH (and others).', 'Thyroid: thyroxine. Pancreas: insulin, glucagon.', 'Adrenal: adrenaline. Ovaries: oestrogen, progesterone. Testes: testosterone.'],
      ['Adrenaline', 'Fight or flight.', 'Heart rate up, more blood to muscles, more glucose.'],
      ['Thyroxine', 'Controls metabolic rate.', 'Negative feedback: high thyroxine → less TSH.'],
      ['Homeostasis', 'Keeping the internal environment constant.']],
    flash: [['Hormones travel in…', 'The blood'], ['Thyroxine controls', 'Metabolic rate'], ['Adrenaline made by', 'Adrenal glands'], ['Negative feedback', 'A change triggers a response that reverses it'], ['TSH made by', 'Pituitary gland']],
    gens: [...horB],
    learn: { read: ['Hormones are chemical messengers made by endocrine glands and carried in the blood to target organs. They act more slowly than nerves but their effects last longer.',
      'Key glands: pituitary (TSH, FSH, LH), thyroid (thyroxine), pancreas (insulin, glucagon), adrenal glands (adrenaline), ovaries (oestrogen, progesterone), testes (testosterone).',
      'Adrenaline prepares the body for fight or flight: heart rate rises and more oxygen and glucose reach the muscles. Thyroxine controls the metabolic rate by negative feedback — high thyroxine stops the pituitary releasing TSH, so thyroxine falls back to normal. Homeostasis means keeping conditions inside the body constant.'],
      ex: ['Thyroxine levels rise too high. What happens next?', ['High thyroxine inhibits TSH release.', 'Less TSH → thyroid releases less thyroxine.'], 'Levels fall back to normal (negative feedback)'],
      tip: 'For negative feedback, always describe both steps: the detection AND the reversal.' } });

  /* ============ B7.4–7.8 Reproductive hormones ============ */
  const repB = bank('rep', [
    Q(1, 'About how long is the menstrual cycle?', '28 days', ['7 days', '14 days', '1 year'], 'Ovulation happens at about day 14.'),
    Q(1, 'What is ovulation?', 'The release of an egg from an ovary', ['The loss of the uterus lining', 'Fertilisation of the egg', 'Implantation of an embryo'], 'Around day 14 of the cycle.'),
    Q(1, 'Which is a barrier method of contraception?', 'Condom', ['The pill', 'Contraceptive implant', 'Hormone injection'], 'Barrier methods stop sperm reaching the egg; condoms also reduce STI spread.'),
    Q(2, 'What does oestrogen do in the menstrual cycle?', 'Makes the uterus lining thicken', ['Triggers menstruation', 'Makes the egg mature in the ovary', 'Is made by the pituitary'], 'Oestrogen is made by the ovaries.'),
    Q(2, 'What does progesterone do?', 'Maintains the uterus lining', ['Triggers ovulation', 'Makes the egg mature', 'Breaks down the lining'], 'When progesterone falls, the lining breaks down (menstruation).'),
    Q(2, 'How does the combined pill prevent pregnancy?', 'Its hormones inhibit FSH, so no eggs mature', ['It kills sperm', 'It blocks the cervix physically', 'It removes the uterus lining'], 'Contains oestrogen and progesterone.'),
    Q(3, 'Which hormone triggers ovulation?', 'LH', ['FSH', 'Oestrogen', 'Progesterone'], 'A surge of LH from the pituitary releases the egg.', { m: 1 }),
    Q(3, 'What is the role of FSH?', 'Makes an egg mature in the ovary and stimulates oestrogen release', ['Triggers ovulation', 'Maintains the uterus lining', 'Stops eggs maturing'], 'FSH is made by the pituitary gland.', { m: 1 }),
    Q(3, 'How does clomifene therapy help women who don\'t ovulate?', 'It causes more FSH and LH to be released, so eggs mature and are released', ['It kills sperm', 'It thickens the uterus lining only', 'It removes blocked tubes'], 'An assisted reproductive technology (ART).', { m: 2 }),
    Q(3, 'In IVF, why is the woman given FSH and LH?', 'To make several eggs mature so they can be collected', ['To stop her ovulating', 'To fertilise the eggs', 'To prevent multiple births'], 'Eggs are fertilised in the lab and embryos are put into the uterus.', { m: 2 })
  ]);
  const repro = T({ id: 'sc-repro', pmt: ['b7'], title: 'The Menstrual Cycle & Fertility', grade: '3–8', spec: ['B7.4', 'B7.5', 'B7.6', 'B7.7', 'B7.8'],
    blurb: 'Oestrogen, progesterone, FSH and LH, contraception, clomifene and IVF.',
    videos: [V('oGZMIQ8Oa9M', 'The menstrual cycle', ['rep-1', 'rep-2', 'rep-3']), V('dqy7B9pxnNU', 'Contraception', ['rep-1', 'rep-2']), V('ow6GIfvhTbs', 'Fertility treatments and IVF', ['rep-3'])],
    cards: [['The cycle', 'Day 1–4: menstruation.', 'Day 4–14: lining rebuilds.', 'Day 14: ovulation.', 'Day 14–28: lining maintained.'],
      ['Four hormones', 'FSH (pituitary): egg matures, oestrogen made.', 'Oestrogen (ovary): lining thickens; inhibits FSH, stimulates LH.', 'LH (pituitary): ovulation.', 'Progesterone (ovary): maintains lining.'],
      ['Contraception', 'Hormonal (pill, implant): inhibit FSH → no egg.', 'Barrier (condom, diaphragm): block sperm.'],
      ['Assisted reproduction', 'Clomifene: more FSH + LH → ovulation.', 'IVF: FSH + LH, eggs collected, fertilised in the lab.']],
    flash: [['Ovulation is triggered by', 'LH'], ['FSH does', 'Matures an egg'], ['Progesterone does', 'Maintains the uterus lining'], ['Oestrogen does', 'Thickens the lining'], ['Pill works by', 'Inhibiting FSH'], ['Clomifene', 'Increases FSH and LH → ovulation']],
    gens: [...repB],
    learn: { read: ['The menstrual cycle lasts about 28 days. Days 1–4: the lining breaks down (menstruation). Days 4–14: the lining rebuilds. About day 14: ovulation. Then the lining is kept ready for an embryo.',
      'FSH from the pituitary makes an egg mature and the ovary release oestrogen. Oestrogen thickens the lining, inhibits FSH and stimulates LH. LH triggers ovulation. Progesterone maintains the lining; when it falls, menstruation starts.',
      'Hormonal contraceptives inhibit FSH so no egg matures. Barrier methods (condoms, diaphragms) stop sperm reaching the egg. Clomifene makes more FSH and LH be released so a woman ovulates. In IVF, FSH and LH mature several eggs, which are fertilised in a lab.'],
      ex: ['Which hormone falls just before menstruation starts?', ['Progesterone maintains the lining.', 'When it drops, the lining breaks down.'], 'Progesterone'],
      tip: 'FSH and LH come from the pituitary; oestrogen and progesterone come from the ovaries.' } });

  /* ============ B7.13–7.17 Blood glucose and diabetes ============ */
  const gluB = bank('glu', [
    Q(1, 'Which hormone lowers blood glucose?', 'Insulin', ['Glucagon', 'Adrenaline', 'Thyroxine'], 'Insulin is released by the pancreas when glucose is high.'),
    Q(1, 'In type 1 diabetes…', 'The pancreas does not make enough insulin', ['The body cells stop responding to insulin', 'The liver makes too much glucose', 'The kidneys stop working'], 'Treated with insulin injections.'),
    Q(2, 'What does insulin cause the liver and muscles to do?', 'Take in glucose and store it as glycogen', ['Break glycogen down into glucose', 'Release glucose into the blood', 'Make more insulin'], 'This lowers blood glucose.'),
    Q(2, 'In type 2 diabetes…', 'Body cells no longer respond properly to insulin', ['The pancreas makes no insulin at all from birth', 'There is too much glucagon', 'Glucose cannot be absorbed from food'], 'Controlled by diet and exercise, sometimes medication.'),
    Q(2, 'Which is a major risk factor for type 2 diabetes?', 'Obesity', ['Being tall', 'Eating fruit', 'Drinking water'], 'A high BMI or high waist : hip ratio raises the risk.'),
    Q(3, 'What does glucagon do?', 'Makes the liver turn glycogen back into glucose', ['Turns glucose into glycogen', 'Lowers blood glucose', 'Increases heart rate'], 'Glucagon raises blood glucose when it is too low.', { m: 1 }),
    Q(3, 'Blood glucose falls too low. What happens?', 'The pancreas releases glucagon; the liver converts glycogen to glucose', ['The pancreas releases insulin; glucose is stored', 'The thyroid releases thyroxine', 'The kidneys release glucose'], 'Negative feedback brings glucose back up.', { m: 2 }),
    Q(3, 'Why is type 2 diabetes more common as people\'s average BMI rises?', 'Obesity is strongly linked to cells becoming resistant to insulin', ['Fat cells make glucagon', 'Obesity destroys the pancreas immediately', 'Insulin is stored in fat'], 'Data show a strong correlation between body mass and type 2 diabetes.', { m: 2 })
  ]);
  const glucose = T({ id: 'sc-glucose', pmt: ['b7'], title: 'Blood Glucose & Diabetes', grade: '3–8', spec: ['B7.13', 'B7.14', 'B7.15', 'B7.16', 'B7.17'],
    blurb: 'Insulin, glucagon, type 1 and type 2 diabetes.',
    videos: [V('r8zVXKbtbFs', 'Regulating blood glucose', ['glu-1', 'glu-2', 'glu-3']), V('L8_n6_1e-M8', 'Type 1 and type 2 diabetes', ['glu-1', 'glu-2'])],
    cards: [['Glucose too high', 'Pancreas releases insulin.', 'Liver and muscles store glucose as glycogen.'],
      ['Glucose too low', 'Pancreas releases glucagon.', 'Liver turns glycogen → glucose.'],
      ['Type 1', 'Pancreas makes too little insulin.', 'Insulin injections.'],
      ['Type 2', 'Cells resistant to insulin.', 'Diet, exercise, medication. Linked to obesity.']],
    flash: [['Insulin', 'Lowers blood glucose'], ['Glucagon', 'Raises blood glucose'], ['Glycogen stored in', 'Liver and muscles'], ['Type 1 treatment', 'Insulin injections'], ['Type 2 risk factor', 'Obesity']],
    gens: [...gluB],
    learn: { read: ['When blood glucose is too high, the pancreas releases insulin. Liver and muscle cells take in glucose and store it as glycogen.',
      'When blood glucose is too low, the pancreas releases glucagon, which makes the liver turn glycogen back into glucose.',
      'Type 1 diabetes: the pancreas makes too little insulin — treated with insulin injections. Type 2 diabetes: body cells stop responding to insulin — controlled by diet and exercise. Type 2 is strongly linked to obesity (high BMI and waist : hip ratio).'],
      ex: ['After a meal, what does the pancreas release?', ['Glucose rises after a meal.', 'Insulin lowers it.'], 'Insulin'],
      tip: 'Glycogen (stored) vs glucagon (hormone) vs glucose (sugar) — check your spelling, examiners won\'t guess.' } });

  register('s4', [hormones, repro, glucose]);

  /* ============ B8.1–8.3 Exchange surfaces ============ */
  const exB = bank('ex', [
    Q(1, 'Which gas diffuses from the alveoli into the blood?', 'Oxygen', ['Carbon dioxide', 'Nitrogen', 'Water vapour'], 'Carbon dioxide diffuses the other way.'),
    Q(1, 'Which waste product is carried from the liver to the kidneys?', 'Urea', ['Glucose', 'Oxygen', 'Amino acids'], 'Organisms must remove wastes like urea and CO₂.'),
    Q(2, 'Why do large organisms need exchange surfaces and transport systems?', 'Their surface area to volume ratio is too small for diffusion alone', ['They have more cells that need no oxygen', 'Diffusion is faster in large organisms', 'They do not respire'], 'Distances are too long and the surface too small.'),
    Q(2, 'How are alveoli adapted for gas exchange?', 'Large surface area, thin walls and a good blood supply', ['Thick walls and few capillaries', 'Small surface area and no blood supply', 'Covered in cilia and mucus'], 'All of these keep diffusion fast.'),
    Q(2, 'As a cube gets bigger, what happens to its surface area to volume ratio?', 'It gets smaller', ['It gets bigger', 'It stays the same', 'It doubles each time'], 'Volume grows faster than surface area.'),
    Q(3, 'Why does a good blood supply speed up gas exchange in the lungs?', 'It keeps a steep concentration gradient by carrying oxygen away', ['It makes the alveoli bigger', 'It adds oxygen to the air', 'It stops carbon dioxide forming'], 'Blood constantly removes O₂ and brings CO₂.', { m: 2 }),
    Q(3, 'Why do single-celled organisms not need lungs?', 'Their large surface area to volume ratio lets diffusion supply them', ['They don\'t need oxygen', 'They make oxygen inside', 'They are too small to have cells'], 'Short distances and a big SA:V make diffusion enough.', { m: 1 })
  ]);
  const sav = calc('ex-sav', 2, () => { const n = pick([1, 2, 3, 4, 5, 6, 10]), sa = 6 * n * n, v = n ** 3;
    return num(`A cube has sides of ${n} cm. Its surface area is ${sa} cm² and its volume is ${v} cm³. Write the surface area : volume ratio as x : 1. What is x?`, sa / v,
      ['Ratio = surface area ÷ volume', `${sa} ÷ ${v} = ${f(sa / v)}`, `So ${f(sa / v)} : 1`]); });
  const sav2 = calc('ex-sav2', 3, () => { const n = pick([2, 3, 4, 5, 10]), sa = 6 * n * n, v = n ** 3;
    return num(`A cube-shaped cell model has sides of ${n} mm. Calculate its surface area to volume ratio as x : 1, giving x.`, sa / v,
      [`Surface area = 6 × ${n}² = ${sa} mm²`, `Volume = ${n}³ = ${v} mm³`, `${sa} ÷ ${v} = ${f(sa / v)}`], { marks: 3 }); });
  const exchange = T({ id: 'sc-exchange', pmt: ['b8'], title: 'Exchange Surfaces & the Lungs', grade: '2–7', spec: ['B8.1', 'B8.2', 'B8.3'],
    blurb: 'Surface area to volume ratio and how the alveoli are adapted.',
    videos: [V('GC7phTfotpE', 'Surface area to volume ratio', ['ex-sav', 'ex-sav2', 'ex-2']), V('Nn4ke02sW8Q', 'The lungs and gas exchange', ['ex-1', 'ex-2', 'ex-3'])],
    cards: [['What moves', 'In: oxygen, food, water, mineral ions.', 'Out: carbon dioxide, urea.'],
      ['SA : V ratio', 'Big organisms → small SA : V.', 'So they need exchange surfaces + transport systems.'],
      ['Alveoli', 'Huge surface area.', 'Walls one cell thick (short distance).', 'Good blood supply (steep gradient).']],
    flash: [['SA : V of a 1 cm cube', '6 : 1'], ['Bigger organism → SA : V…', 'Smaller'], ['Alveoli adaptations', 'Large SA, thin walls, good blood supply'], ['Urea', 'Waste made in the liver, removed by kidneys']],
    gens: [...exB, sav, sav2],
    learn: { read: ['Organisms must take in oxygen, food, water and mineral ions, and get rid of carbon dioxide and urea.',
      'Small organisms have a large surface area to volume ratio, so diffusion is enough. Large organisms have a small SA : V ratio, so they need exchange surfaces (lungs, gut, gills) and transport systems (blood).',
      'Alveoli are adapted for gas exchange: a huge surface area, walls only one cell thick, and a rich blood supply that keeps the concentration gradient steep.'],
      ex: ['A cube has 3 cm sides. Find SA : V.', ['SA = 6 × 3² = 54 cm²', 'V = 3³ = 27 cm³', '54 ÷ 27 = 2'], '2 : 1'],
      tip: 'Surface area of a cube = 6 faces × side². Don\'t forget the 6.' } });

  /* ============ B8.6–8.8, 8.12 Blood, vessels, heart ============ */
  const bloodB = bank('blood', [
    Q(1, 'What do red blood cells carry?', 'Oxygen', ['Antibodies', 'Platelets', 'Urea only'], 'They contain haemoglobin, which binds oxygen.'),
    Q(1, 'What do platelets do?', 'Help the blood to clot', ['Carry oxygen', 'Make antibodies', 'Carry hormones only'], 'Clots seal wounds and stop pathogens getting in.'),
    Q(1, 'Which blood vessels carry blood AWAY from the heart?', 'Arteries', ['Veins', 'Capillaries', 'Valves'], 'A for arteries, A for away.'),
    Q(2, 'Why do red blood cells have no nucleus?', 'To make more room for haemoglobin', ['So they can divide faster', 'To make antibodies', 'So they can make proteins'], 'More haemoglobin → more oxygen carried. Their biconcave shape also gives a large surface area.'),
    Q(2, 'Why do veins have valves?', 'To stop blood flowing backwards', ['To pump blood', 'To make blood clot', 'To exchange gases'], 'Blood in veins is at low pressure.'),
    Q(2, 'Why do arteries have thick, muscular, elastic walls?', 'To withstand the high pressure of blood from the heart', ['To let substances diffuse out', 'To stop blood flowing backwards', 'To carry blood at low pressure'], 'Elastic walls stretch and recoil with each heartbeat.'),
    Q(2, 'What carries carbon dioxide, glucose, urea and hormones in the blood?', 'Plasma', ['Platelets', 'Red blood cells', 'White blood cells'], 'Plasma is the liquid part of the blood.'),
    Q(3, 'Which chamber of the heart has the thickest wall, and why?', 'Left ventricle — it pumps blood all around the body', ['Right ventricle — it pumps blood to the lungs', 'Left atrium — it receives blood from the lungs', 'Right atrium — it receives blood from the body'], 'More muscle = higher pressure needed for the whole body.', { m: 2 }),
    Q(3, 'Which vessel carries oxygenated blood from the lungs to the heart?', 'Pulmonary vein', ['Pulmonary artery', 'Vena cava', 'Aorta'], 'Pulmonary vein → left atrium. The pulmonary artery takes deoxygenated blood to the lungs.', { m: 1 }),
    Q(3, 'Why are capillary walls only one cell thick?', 'Short diffusion distance for exchange with body cells', ['To withstand high pressure', 'To stop backflow', 'To store blood'], 'Substances diffuse in and out of capillaries quickly.', { m: 1 })
  ]);
  const co = calc('blood-co', 2, () => { const hr = pick([60, 65, 70, 72, 75, 80, 90, 100]), sv = pick([60, 65, 70, 75, 80, 90]);
    return num(`A person's heart rate is ${hr} beats per minute and their stroke volume is ${sv} cm³. Calculate their cardiac output in cm³ per minute.`, hr * sv,
      ['Cardiac output = stroke volume × heart rate', `${sv} × ${hr} = ${f(hr * sv)} cm³/min`]); });
  const sv2 = calc('blood-sv', 3, () => { const hr = pick([60, 70, 75, 80, 100, 120]), sv = pick([60, 65, 70, 75, 80, 90, 100]), out = hr * sv;
    return num(`During exercise, an athlete's cardiac output is ${f(out)} cm³ per minute and their heart rate is ${hr} beats per minute. Calculate their stroke volume in cm³.`, sv,
      ['Stroke volume = cardiac output ÷ heart rate', `${f(out)} ÷ ${hr} = ${sv} cm³`], { marks: 2 }); });
  const blood = T({ id: 'sc-blood', pmt: ['b8'], title: 'Blood, Vessels & the Heart', grade: '2–8', spec: ['B8.6', 'B8.7', 'B8.8', 'B8.12'],
    blurb: 'Blood components, arteries, veins and capillaries, the heart and cardiac output.',
    videos: [V('c-6ZhcHkB4s', 'The blood', ['blood-1', 'blood-2']), V('AlSQEs694qY', 'Blood vessels', ['blood-1', 'blood-2', 'blood-3']), V('31nyaBdC-q8', 'The circulatory system and the heart', ['blood-3', 'blood-co'])],
    cards: [['Blood', 'Red cells: haemoglobin, no nucleus, carry O₂.', 'White cells: fight pathogens.', 'Platelets: clotting.', 'Plasma: carries CO₂, glucose, urea, hormones.'],
      ['Vessels', 'Arteries: away from heart, thick elastic walls, high pressure.', 'Veins: to heart, valves, thin walls.', 'Capillaries: one cell thick, exchange.'],
      ['Heart', 'Right side → lungs (pulmonary artery).', 'Left side → body (aorta).', 'Vena cava → right atrium; pulmonary vein → left atrium.', 'Left ventricle wall thickest.'],
      ['Cardiac output', 'Cardiac output = stroke volume × heart rate.']],
    flash: [['Cardiac output', 'Stroke volume × heart rate'], ['Arteries carry blood…', 'Away from the heart'], ['Valves found in', 'Veins (and the heart)'], ['Aorta', 'Carries blood from left ventricle to body'], ['Haemoglobin', 'Protein in red blood cells that carries oxygen']],
    gens: [...bloodB, co, sv2],
    learn: { read: ['Blood is made of red blood cells (haemoglobin, no nucleus — carry oxygen), white blood cells (fight infection), platelets (clotting) and plasma (carries CO₂, glucose, urea, hormones).',
      'Arteries carry blood away from the heart at high pressure — thick, muscular, elastic walls. Veins carry blood back at low pressure — thinner walls, large lumen and valves. Capillaries have walls one cell thick for exchange.',
      'The heart is a double pump. The right side sends deoxygenated blood to the lungs (pulmonary artery). The left side sends oxygenated blood to the body (aorta), so the left ventricle wall is thickest. Cardiac output = stroke volume × heart rate.'],
      ex: ['Heart rate 70 bpm, stroke volume 80 cm³. Find cardiac output.', ['Cardiac output = SV × HR', '80 × 70'], '5600 cm³/min'],
      tip: 'Pulmonary ARTERY carries DEoxygenated blood — the one exception that catches people out.' } });

  /* ============ B8.9–8.11 Respiration ============ */
  const resB = bank('res', [
    Q(1, 'What is the word equation for aerobic respiration?', 'Glucose + oxygen → carbon dioxide + water', ['Carbon dioxide + water → glucose + oxygen', 'Glucose → lactic acid', 'Glucose → ethanol + carbon dioxide'], 'It releases energy and happens in mitochondria.'),
    Q(1, 'Respiration is exothermic. This means…', 'It releases energy', ['It takes in energy', 'It needs light', 'It only happens in plants'], 'The energy is used for muscle contraction, building molecules and keeping warm.'),
    Q(2, 'What is produced by anaerobic respiration in muscles?', 'Lactic acid', ['Ethanol and carbon dioxide', 'Carbon dioxide and water', 'Oxygen'], 'Glucose → lactic acid.'),
    Q(2, 'What is produced by anaerobic respiration in yeast and plants?', 'Ethanol and carbon dioxide', ['Lactic acid', 'Glucose and oxygen', 'Water only'], 'This is fermentation, used in bread-making and brewing.'),
    Q(2, 'Compared with aerobic respiration, anaerobic respiration…', 'Releases much less energy and needs no oxygen', ['Releases more energy', 'Needs more oxygen', 'Happens only in mitochondria'], 'Glucose is only partly broken down.'),
    Q(3, 'In the respiration core practical, what does soda lime do?', 'Absorbs the carbon dioxide produced', ['Releases oxygen', 'Kills the organisms', 'Keeps the temperature constant'], 'So the liquid moves only because oxygen is being used up.', { m: 1 }),
    Q(3, 'In a respirometer, the coloured liquid moves towards the organisms. Why?', 'They use up oxygen and the CO₂ is absorbed, so the gas volume falls', ['They make oxygen', 'They give out water', 'The soda lime releases gas'], 'Faster movement = faster respiration.', { m: 2 }),
    Q(3, 'Why do you keep breathing hard after exercise?', 'To get oxygen to break down the lactic acid (oxygen debt)', ['To cool down the lungs', 'To remove glucose', 'To make more red blood cells'], 'The lactic acid built up during anaerobic respiration.', { m: 1 })
  ]);
  const resp = calc('res-rate', 2, () => { const t = pick([2, 4, 5, 10]), r = pick([0.5, 1, 1.5, 2, 2.5, 4]), d = r * t;
    return num(`In a respirometer with woodlice, the liquid moved ${f(d)} mm in ${t} minutes. Calculate the rate of respiration in mm per minute.`, r, ['Rate = distance ÷ time', `${f(d)} ÷ ${t} = ${f(r)} mm/min`]); });
  const respiration = T({ id: 'sc-resp', pmt: ['b8'], title: 'Respiration', grade: '2–7', spec: ['B8.9', 'B8.10', 'B8.11'],
    blurb: 'Aerobic and anaerobic respiration and the respirometer core practical.',
    videos: [V('xzDAZUZido0', 'Aerobic and anaerobic respiration', ['res-1', 'res-2']), V('3QIvixsepLI', 'Exercise and oxygen debt', ['res-2', 'res-3'])],
    cards: [['Aerobic', 'Glucose + oxygen → carbon dioxide + water.', 'Lots of energy. Mitochondria.'],
      ['Anaerobic (animals)', 'Glucose → lactic acid.', 'Less energy, no oxygen needed.'],
      ['Anaerobic (plants, yeast)', 'Glucose → ethanol + carbon dioxide.'],
      ['Core practical 8.11', 'Respirometer + soda lime (absorbs CO₂).', 'Liquid moves as O₂ is used.', 'Change the temperature with a water bath.']],
    flash: [['Aerobic respiration', 'Glucose + oxygen → CO₂ + water'], ['Anaerobic in muscles', 'Glucose → lactic acid'], ['Anaerobic in yeast', 'Glucose → ethanol + CO₂'], ['Soda lime', 'Absorbs CO₂'], ['Respiration is…', 'Exothermic']],
    gens: [...resB, resp],
    learn: { read: ['Respiration releases energy from glucose; it is exothermic. Aerobic respiration: glucose + oxygen → carbon dioxide + water. It happens in mitochondria.',
      'Anaerobic respiration happens without oxygen and releases much less energy. In muscles: glucose → lactic acid. In plants and yeast: glucose → ethanol + carbon dioxide.',
      'Core practical: a respirometer holds small organisms over soda lime, which absorbs carbon dioxide. As the organisms use oxygen, the gas volume falls and coloured liquid moves along the tube. Rate = distance moved ÷ time.'],
      ex: ['The liquid moved 12 mm in 4 minutes. Find the rate.', ['Rate = distance ÷ time', '12 ÷ 4'], '3 mm/min'],
      tip: 'Respiration happens in ALL living cells, all the time — not just when breathing.' } });

  register('s5', [exchange, blood, respiration]);

  /* ============ B9.1–9.6 Ecosystems ============ */
  const ecoB = bank('eco', [
    Q(1, 'What is a population?', 'All the organisms of one species in an area', ['All the species in an area', 'A community plus the non-living environment', 'One organism'], 'Organism → population → community → ecosystem.'),
    Q(1, 'Which is an ABIOTIC factor?', 'Temperature', ['Predators', 'Competition', 'Disease'], 'Abiotic = non-living: light, temperature, water, pollutants.'),
    Q(1, 'Which is a BIOTIC factor?', 'Availability of food', ['Light intensity', 'Temperature', 'Amount of water'], 'Biotic = living: food, predators, competition, pathogens.'),
    Q(2, 'What is a community?', 'All the populations of different species in an area', ['One species in an area', 'Non-living parts of an area', 'A single food chain'], 'A community + its abiotic environment = an ecosystem.'),
    Q(2, 'What is mutualism?', 'Both species benefit', ['One benefits, the other is harmed', 'Neither benefits', 'One species eats the other'], 'E.g. oxpeckers eat parasites off buffalo; nitrogen-fixing bacteria in legume roots.'),
    Q(2, 'What is parasitism?', 'One organism lives on or in a host and harms it', ['Both organisms benefit', 'A predator eats prey', 'Plants compete for light'], 'E.g. tapeworms, fleas, head lice, mistletoe.'),
    Q(3, 'Why must quadrats be placed randomly?', 'To avoid bias, so the sample is representative', ['To make the work quicker', 'To count only the biggest plants', 'So the results are always the same'], 'E.g. use random number coordinates.', { m: 1 }),
    Q(3, 'When would you use a belt transect rather than random quadrats?', 'To see how a species\' distribution changes along a gradient, e.g. away from a hedge', ['To count every organism in a field', 'To measure the temperature', 'To find the mass of a plant'], 'Quadrats are placed at regular intervals along a line.', { m: 1 }),
    Q(3, 'What is interdependence?', 'Species in a community depend on each other, so a change in one affects others', ['Each species lives completely alone', 'Only plants depend on animals', 'Species never compete'], 'E.g. food, shelter, pollination.', { m: 1 })
  ]);
  const quad = calc('eco-quad', 2, () => { const qa = pick([1, 0.25]), area = pick([50, 100, 150, 200, 500]), c = Array.from({ length: 5 }, () => ri(2, 15)), sum = c.reduce((a, b) => a + b, 0), mean = sum / 5, est = mean * area / qa;
    return num(`A student placed 5 random quadrats, each ${qa === 1 ? '1 m²' : '0.25 m²'}, in a ${area} m² field. Daisies counted: ${c.join(', ')}. Estimate the total number of daisies in the field.`, est,
      [`Mean per quadrat = ${sum} ÷ 5 = ${f(mean)}`, qa === 1 ? `Field is ${area} quadrats in size` : `Number of quadrats that fit: ${area} ÷ 0.25 = ${f(area / qa)}`, `${f(mean)} × ${f(area / qa)} = ${f(est)}`], { marks: 3 }); });
  const eco = T({ id: 'sc-ecosys', pmt: ['b9'], title: 'Ecosystems & Field Work', grade: '2–7', spec: ['B9.1', 'B9.2', 'B9.3', 'B9.4', 'B9.5', 'B9.6'],
    blurb: 'Levels of organisation, biotic and abiotic factors, parasites, mutualism and quadrats.',
    videos: [V('KtsWPiG_0HM', 'Abiotic and biotic factors', ['eco-1', 'eco-2']), V('IwVdrk_M1hU', 'Competition and interdependence', ['eco-2', 'eco-3'])],
    cards: [['Levels', 'Organism → population → community → ecosystem.'],
      ['Factors', 'Abiotic: light, temperature, water, pollutants.', 'Biotic: food, predators, competition, disease.'],
      ['Relationships', 'Parasitism: tapeworm, flea, mistletoe — host harmed.', 'Mutualism: oxpecker & buffalo, nitrogen-fixing bacteria — both benefit.'],
      ['Core practical 9.5', 'Random quadrats: estimate population.', 'Belt transect: change along a gradient.', 'Estimate = mean per quadrat × number of quadrats that fit.']],
    flash: [['Population', 'One species in an area'], ['Community', 'All species in an area'], ['Abiotic', 'Non-living factor'], ['Mutualism', 'Both benefit'], ['Parasitism', 'One benefits, host harmed'], ['Belt transect', 'Quadrats along a line, to see change']],
    gens: [...ecoB, quad],
    learn: { read: ['Levels of organisation: an individual organism; a population (one species in an area); a community (all the species); an ecosystem (the community plus its non-living environment).',
      'Communities are affected by abiotic factors (light, temperature, water, pollutants) and biotic factors (food, predators, competition, disease). Species depend on each other — interdependence. In parasitism one organism harms its host; in mutualism both benefit.',
      'Core practical: place quadrats randomly to estimate a population, or along a belt transect to see how a species changes across a gradient. Estimate = mean number per quadrat × number of quadrats that would fit in the area.'],
      ex: ['Mean 6 per 1 m² quadrat; field 300 m². Estimate the population.', ['300 quadrats fit in the field.', '6 × 300'], '1800'],
      tip: 'For a 0.25 m² quadrat, four fit in 1 m² — multiply the mean by 4 to get the number per m².' } });

  /* ============ B9.9–9.15 Human impact and material cycles ============ */
  const cycB = bank('cyc', [
    Q(1, 'Which process takes carbon dioxide OUT of the air?', 'Photosynthesis', ['Respiration', 'Combustion', 'Decomposition'], 'Plants take in CO₂ and turn it into glucose.'),
    Q(1, 'What do decomposers do?', 'Break down dead material and return nutrients to the soil', ['Make food by photosynthesis', 'Eat living animals', 'Take carbon out of the air'], 'Decomposers (bacteria and fungi) respire, releasing CO₂.'),
    Q(1, 'What is biodiversity?', 'The variety of different species in an area', ['The number of one species', 'The mass of all plants', 'The amount of rainfall'], 'High biodiversity makes ecosystems more stable.'),
    Q(2, 'What is eutrophication?', 'Fertiliser runoff causes algae to grow, plants die and decomposers use up the oxygen', ['Burning fossil fuels warms the planet', 'Trees are cut down for farmland', 'Fish are farmed in cages'], 'Fish die from lack of oxygen.'),
    Q(2, 'Why can introducing a non-native species be harmful?', 'It may out-compete native species for resources', ['It always increases biodiversity', 'It always dies quickly', 'It removes all pollution'], 'E.g. grey squirrels out-competed red squirrels in the UK.'),
    Q(2, 'How can potable water be made in areas with little fresh water?', 'Desalination of sea water', ['Adding fertiliser to rivers', 'Burning fossil fuels', 'Cutting down forests'], 'Removing salt, e.g. by distillation or reverse osmosis.'),
    Q(3, 'What do nitrogen-fixing bacteria do?', 'Turn nitrogen gas from the air into nitrogen compounds plants can use', ['Turn nitrates into nitrogen gas', 'Kill plant roots', 'Make carbon dioxide from glucose'], 'Many live in root nodules of legumes (peas, beans, clover).', { m: 1 }),
    Q(3, 'Why do farmers use crop rotation including legumes?', 'Legumes have nitrogen-fixing bacteria that add nitrates to the soil', ['Legumes take all the nitrates out', 'It stops all pests', 'It makes the soil more acidic'], 'Saves on artificial fertiliser.', { m: 2 }),
    Q(3, 'What do nitrifying bacteria do?', 'Convert ammonia (ammonium) into nitrates', ['Fix nitrogen gas into the air', 'Break down nitrates into nitrogen gas', 'Carry out photosynthesis'], 'Nitrates are absorbed by plant roots by active transport.', { m: 1 }),
    Q(3, 'Which is a benefit of fish farming but also a risk?', 'Provides food, but waste and disease can spread to wild fish', ['Always increases wild fish numbers', 'Removes all pollution from rivers', 'Stops eutrophication'], 'Conservation and reforestation help protect biodiversity.', { m: 2 })
  ]);
  const cycles = T({ id: 'sc-cycles', pmt: ['b9'], title: 'Biodiversity & Material Cycles', grade: '2–7', spec: ['B9.9', 'B9.10', 'B9.12', 'B9.13', 'B9.14', 'B9.15'],
    blurb: 'Human impacts, conservation, and the carbon, water and nitrogen cycles.',
    videos: [V('cickRHnPKvc', 'How humans reduce biodiversity', ['cyc-1', 'cyc-2']), V('g2QtHxpK0i4', 'Maintaining biodiversity', ['cyc-1', 'cyc-2']), V('wSNSGcOqb38', 'Carbon cycle and water cycle', ['cyc-1', 'cyc-3'])],
    cards: [['Human impacts', 'Fish farming: food, but disease and waste.', 'Non-native species: out-compete natives.', 'Eutrophication: fertiliser → algae → decomposers use O₂ → fish die.'],
      ['Protecting biodiversity', 'Conservation schemes, reforestation, breeding programmes.'],
      ['Carbon cycle', 'Photosynthesis removes CO₂.', 'Respiration, combustion and decomposers release CO₂.'],
      ['Water cycle', 'Evaporation, condensation, precipitation.', 'Desalination makes potable water.'],
      ['Nitrogen', 'Fixing bacteria: N₂ → compounds.', 'Nitrifying bacteria: ammonia → nitrates.', 'Farmers: fertilisers, crop rotation with legumes.']],
    flash: [['Eutrophication', 'Nutrient runoff → algae → oxygen used up → fish die'], ['Process removing CO₂', 'Photosynthesis'], ['Decomposers', 'Bacteria and fungi that break down dead material'], ['Desalination', 'Removing salt from sea water'], ['Nitrogen-fixing bacteria', 'In legume root nodules'], ['Nitrifying bacteria', 'Ammonia → nitrates']],
    gens: [...cycB],
    learn: { read: ['Humans affect biodiversity. Fish farming provides food but can spread disease. Non-native species can out-compete native ones. Fertiliser runoff causes eutrophication: algae grow, plants die, decomposers use up the oxygen and fish die. Conservation and reforestation help protect biodiversity.',
      'Carbon cycle: photosynthesis removes CO₂ from the air; respiration, combustion and decomposition return it. Decomposers break down dead material and recycle nutrients.',
      'Water cycle: evaporation, condensation and precipitation. In dry areas, potable water can be made by desalination. Plants need nitrates: farmers add fertiliser or rotate crops with legumes, whose nitrogen-fixing bacteria add nitrogen compounds; nitrifying bacteria turn ammonia into nitrates.'],
      ex: ['Explain how fertiliser runoff kills fish. (4 marks)', ['Nitrates cause algae to grow fast.', 'Algae block light, so water plants die.', 'Decomposers break down dead plants and use oxygen.', 'Fish die from lack of oxygen.'], 'Eutrophication'],
      tip: 'In eutrophication, it\'s the decomposers (bacteria) that use up the oxygen, not the algae.' } });

  register('s5', [eco, cycles]);
})();
