/* Atomos — Biology Paper 1, Regions 1–2: Key concepts (Topic 1), Cells and control (Topic 2), Genetics (Topic 3). */
(function () {
  const { V, Q, bank, calc, ids, f, T, register, ri, pick, mc, num, shuffle } = window.SCQ;

  /* ============ B1.1–1.3 Cells ============ */
  const cellB = bank('cell', [
    Q(1, 'Which part of a cell contains the genetic material and controls the cell?', 'Nucleus', ['Ribosome', 'Cell membrane', 'Vacuole'], 'The nucleus holds the chromosomes (DNA) and controls the cell.'),
    Q(1, 'Where does aerobic respiration take place in a cell?', 'Mitochondria', ['Ribosomes', 'Chloroplasts', 'Nucleus'], 'Mitochondria release energy from glucose by aerobic respiration.'),
    Q(1, 'What is the job of ribosomes?', 'To make proteins', ['To release energy from glucose', 'To control what enters the cell', 'To absorb light for photosynthesis'], 'Ribosomes are where proteins are made (protein synthesis).'),
    Q(1, 'Which structure is found in plant cells but NOT in animal cells?', 'Chloroplasts', ['Mitochondria', 'Ribosomes', 'Cell membrane'], 'Plant cells also have a cell wall and a large permanent vacuole. Animal cells have none of these.'),
    Q(1, 'What does the cell membrane do?', 'Controls which substances enter and leave the cell', ['Makes the cell rigid and strong', 'Makes proteins for the cell', 'Absorbs light energy'], 'The membrane is partially permeable: it controls what moves in and out.'),
    Q(2, 'What is the cell wall of a plant cell made of, and what does it do?', 'Cellulose — it strengthens and supports the cell', ['Protein — it controls what enters the cell', 'Chlorophyll — it absorbs light', 'Fat — it stores energy'], 'The cellulose cell wall keeps the plant cell rigid.'),
    Q(2, 'Where is the genetic material in a bacterial cell?', 'In a single loop of chromosomal DNA and in small rings called plasmids', ['In a nucleus surrounded by a membrane', 'Inside the mitochondria', 'Only in the flagellum'], 'Bacteria have no nucleus. Their DNA is free in the cytoplasm as a chromosomal loop plus plasmids.'),
    Q(2, 'What is the job of a flagellum on a bacterium?', 'It rotates to move the bacterium', ['It stores extra DNA', 'It makes proteins', 'It carries out photosynthesis'], 'The flagellum is a whip-like tail that spins to move the cell.'),
    Q(2, 'Why does a sperm cell contain many mitochondria?', 'To release energy for the tail to swim', ['To store nutrients for the embryo', 'To carry the genetic material', 'To digest the egg membrane'], 'Lots of aerobic respiration = lots of energy for swimming.'),
    Q(2, 'What does the acrosome of a sperm cell contain?', 'Enzymes that digest the egg cell\'s outer layer', ['The haploid nucleus', 'Mitochondria for energy', 'Nutrients for the embryo'], 'The acrosome releases enzymes so the sperm can get into the egg.'),
    Q(3, 'Why does an egg cell have a lot of cytoplasm?', 'It contains nutrients for the early embryo', ['It helps the egg swim to the sperm', 'It stores extra chromosomes', 'It makes the egg cell haploid'], 'The nutrients feed the fertilised egg as it starts to divide.', { m: 1 }),
    Q(3, 'What happens to the egg cell membrane straight after fertilisation?', 'It changes so no more sperm can enter', ['It breaks down so the egg can divide', 'It becomes a cell wall', 'It grows cilia'], 'This makes sure only one sperm fertilises the egg.', { m: 1 }),
    Q(3, 'How are ciliated epithelial cells adapted to their function?', 'Hair-like cilia beat to move substances such as mucus along a surface', ['A long tail to swim through fluid', 'Many chloroplasts to make food', 'A large surface area to absorb water'], 'In the airways, cilia waft mucus (and trapped dirt and microbes) up to the throat.', { m: 2 }),
    Q(3, 'How did electron microscopes change our understanding of cells?', 'Higher magnification and resolution showed sub-cellular structures such as mitochondria and ribosomes in detail', ['They let scientists see living cells moving in colour', 'They showed for the first time that cells have a nucleus', 'They were cheaper, so more scientists could study cells'], 'Electron microscopes have much greater resolution than light microscopes, so tiny structures can be seen clearly.', { m: 2 })
  ]);
  const cells = T({ id: 'sc-cells', pmt: ['b1'], title: 'Cells & Specialised Cells', grade: '1–5', spec: ['B1.1', 'B1.2', 'B1.3'],
    blurb: 'Animal, plant and bacterial cells, and how sperm, egg and ciliated cells are adapted.',
    videos: [V('qHkUOlC8Nbo', 'Cell types and cell structure', ids(cellB).slice(0, 2)), V('LNLz7mswPkQ', 'Differentiation and specialised cells', ids(cellB).slice(1)), V('PAzs3Ooex5k', 'Light vs electron microscopes', [ids(cellB)[2]])],
    cards: [['Animal cell', 'Nucleus: genetic material, controls the cell.', 'Cell membrane: controls what enters and leaves.', 'Mitochondria: aerobic respiration.', 'Ribosomes: make proteins.'],
      ['Plant cell — extras', 'Cell wall (cellulose): strength and support.', 'Chloroplasts: photosynthesis.', 'Large permanent vacuole: cell sap, keeps the cell firm.'],
      ['Bacterial cell', 'No nucleus.', 'Chromosomal DNA (one loop) + plasmid DNA (small rings).', 'Cell wall, membrane, ribosomes, flagellum.'],
      ['Sperm cell', 'Acrosome: enzymes to get into the egg.', 'Haploid nucleus.', 'Many mitochondria + tail to swim.'],
      ['Egg cell', 'Nutrients in the cytoplasm.', 'Haploid nucleus.', 'Membrane changes after fertilisation — no more sperm get in.'],
      ['Ciliated epithelial cell', 'Cilia beat to move mucus along the airways.'],
      ['Electron microscopes', 'Much higher magnification and resolution.', 'Revealed mitochondria, ribosomes and other tiny structures.']],
    flash: [['Site of aerobic respiration', 'Mitochondria'], ['Site of protein synthesis', 'Ribosomes'], ['Three things plant cells have that animal cells don\'t', 'Cell wall, chloroplasts, large permanent vacuole'],
      ['Plasmid', 'Small ring of DNA in bacteria'], ['Acrosome', 'Contains enzymes to digest the egg\'s outer layer'], ['Cilia', 'Tiny hairs that beat to move mucus'], ['Why electron microscopes changed biology', 'Higher resolution showed sub-cellular structures']],
    gens: [...cellB],
    learn: { read: ['Animal cells have a nucleus (genetic material), cell membrane (controls what enters and leaves), cytoplasm, mitochondria (aerobic respiration) and ribosomes (make proteins).',
      'Plant cells have all of these plus a cellulose cell wall for strength, chloroplasts for photosynthesis and a large permanent vacuole full of cell sap.',
      'Bacterial cells have no nucleus. Their DNA is a single loop of chromosomal DNA plus small rings called plasmids. Many have a flagellum to move.',
      'Specialised cells are adapted to their job. Sperm: acrosome of enzymes, haploid nucleus, many mitochondria and a tail. Egg: nutrients in the cytoplasm, haploid nucleus, and a membrane that changes after fertilisation. Ciliated epithelial cells: cilia that beat to move mucus.',
      'Electron microscopes have much higher magnification and resolution than light microscopes, so they showed tiny structures like mitochondria and ribosomes in detail.'],
      ex: ['Explain one way a sperm cell is adapted to its function. (2 marks)', ['Name a feature: it has many mitochondria.', 'Link it to the job: these release energy so the tail can swim to the egg.'], 'Many mitochondria → energy for the tail to swim to the egg'],
      tip: '"Explain" questions need a feature AND what it does: "many mitochondria" alone is only 1 mark.' } });

  /* ============ B1.4–1.6 Microscopy, units, magnification ============ */
  const microB = bank('micro', [
    Q(1, 'How many micrometres (µm) are in 1 millimetre?', '1000', ['10', '100', '1 000 000'], '1 mm = 1000 µm. Each step down (mm → µm → nm) is × 1000.'),
    Q(1, 'Which unit is the smallest?', 'Picometre (pm)', ['Nanometre (nm)', 'Micrometre (µm)', 'Millimetre (mm)'], 'milli (10⁻³) → micro (10⁻⁶) → nano (10⁻⁹) → pico (10⁻¹²).'),
    Q(1, 'What is the formula for magnification?', 'Magnification = image size ÷ real size', ['Magnification = real size ÷ image size', 'Magnification = image size × real size', 'Magnification = real size − image size'], 'Remember I AM: Image = Actual × Magnification.'),
    Q(2, 'Which microscope part should you use FIRST to bring a specimen into focus?', 'The coarse focusing knob, with the lowest-power objective lens', ['The fine focusing knob, with the highest-power objective lens', 'The light source, turned up to full', 'The stage clips'], 'Start on low power with the coarse knob, then move to the fine knob and higher power.'),
    Q(2, 'Why is a stain such as iodine added to an onion cell slide?', 'To make structures like the nucleus easier to see', ['To kill any bacteria on the slide', 'To stop the cells drying out', 'To make the cells bigger'], 'Stains add colour and contrast so structures show up.'),
    Q(2, 'Write 0.000 5 m in standard form.', '5 × 10⁻⁴ m', ['5 × 10⁴ m', '5 × 10⁻³ m', '0.5 × 10⁻³ m'], 'Move the decimal point 4 places right to get 5, so the power is −4.'),
    Q(3, 'A student draws a cell. Which is a rule for a good scientific drawing?', 'Use clear, unshaded pencil lines and label with straight lines', ['Shade the drawing to show 3D shape', 'Draw in pen so it cannot smudge', 'Use arrows with heads for labels'], 'Sharp pencil, no shading, ruled label lines that touch the structure, and a title with the magnification.', { m: 1 }),
    Q(3, 'Why do scientists use estimation when counting cells or measuring tiny structures?', 'To check whether a calculated answer is sensible (the right order of magnitude)', ['Because exact answers are never allowed', 'Because microscopes cannot measure anything', 'To make the numbers larger'], 'An estimate tells you if your answer is the right size, e.g. a cell should be micrometres across, not metres.', { m: 1 })
  ]);
  const ACT = [5, 8, 10, 12, 15, 20, 25, 40, 50, 60, 80, 100];
  const MAGS = [40, 50, 100, 200, 250, 400, 500, 1000, 1500, 2000];
  const magCalc = calc('micro-mag', 2, () => { const a = pick(ACT), m = pick(MAGS), img = a * m / 1000;
    return num(`A cell is ${a} µm wide in real life. In a photo it is ${f(img)} mm wide. Calculate the magnification. (1 mm = 1000 µm)`, m,
      [`Same units first: ${f(img)} mm = ${f(img * 1000)} µm.`, 'Magnification = image size ÷ real size', `= ${f(img * 1000)} ÷ ${a} = ×${m}`], { marks: 2 }); });
  const realCalc = calc('micro-real', 3, () => { const a = pick(ACT), m = pick(MAGS), img = a * m / 1000;
    return num(`Under a microscope with magnification ×${m}, an image of a cell is ${f(img)} mm wide. Calculate the real width of the cell in µm. (1 mm = 1000 µm)`, a,
      [`Real size = image size ÷ magnification`, `Image in µm: ${f(img)} × 1000 = ${f(img * 1000)} µm`, `${f(img * 1000)} ÷ ${m} = ${a} µm`], { marks: 3 }); });
  const unitCalc = calc('micro-units', 1, () => { const k = pick([['mm', 'µm'], ['µm', 'nm'], ['nm', 'pm']]), x = pick([0.2, 0.5, 1.5, 2, 3.5, 4, 6, 7.5, 12, 25]);
    return num(`Convert ${f(x)} ${k[0]} into ${k[1]}.`, x * 1000, [`1 ${k[0]} = 1000 ${k[1]}, so multiply by 1000.`, `${f(x)} × 1000 = ${f(x * 1000)} ${k[1]}`]); });
  const micro = T({ id: 'sc-micro', pmt: ['b1'], title: 'Microscopes & Magnification', grade: '2–6', spec: ['B1.4', 'B1.5', 'B1.6'],
    blurb: 'Units from milli to pico, standard form, and the magnification core practical.',
    videos: [V('rJJrR8h-DtA', 'Converting between nm, µm, mm and m', ['micro-units', 'micro-1']), V('PB97svr7Ye8', 'What is microscopy?', ['micro-mag', 'micro-real', 'micro-2'])],
    cards: [['Units', '1 m = 1000 mm', '1 mm = 1000 µm', '1 µm = 1000 nm', '1 nm = 1000 pm'],
      ['Standard form', 'milli = 10⁻³ · micro = 10⁻⁶', 'nano = 10⁻⁹ · pico = 10⁻¹²'],
      ['Magnification', 'Magnification = image size ÷ real size', 'I AM: Image = Actual × Magnification', 'Put both sizes in the SAME units first.'],
      ['Core practical 1.6: microscope', 'Thin specimen, add a stain, cover slip.', 'Lowest-power objective + coarse focus first.', 'Then fine focus and higher power.'],
      ['Scientific drawing', 'Sharp pencil, no shading.', 'Ruled label lines, title and magnification.']],
    flash: [['1 mm = ? µm', '1000'], ['Order: mm, µm, nm, pm', 'Each is 1000 times smaller than the one before'], ['Magnification formula', 'Image size ÷ real size'], ['Real size formula', 'Image size ÷ magnification'],
      ['Why add a stain?', 'Makes structures visible (more contrast)'], ['Focus first with…', 'Coarse knob, lowest-power lens']],
    gens: [...microB, magCalc, realCalc, unitCalc],
    learn: { read: ['Cells are tiny, so we use small units. 1 millimetre (mm) = 1000 micrometres (µm), 1 µm = 1000 nanometres (nm), and 1 nm = 1000 picometres (pm). In standard form these are 10⁻³, 10⁻⁶, 10⁻⁹ and 10⁻¹² of a metre.',
      'Magnification = image size ÷ real size. Rearranged: real size = image size ÷ magnification. Always put both sizes in the same unit before dividing.',
      'Core practical: put a thin specimen on a slide, add a stain and a cover slip. Start with the lowest-power objective lens and the coarse focusing knob, then use the fine knob and higher power. Draw what you see in pencil, with ruled labels and the magnification.'],
      ex: ['A cell 20 µm wide appears 8 mm wide in a photo. What is the magnification?', ['Convert: 8 mm = 8000 µm.', 'Magnification = 8000 ÷ 20'], '×400'],
      tip: 'The most common mistake is mixing units. Turn mm into µm (× 1000) BEFORE you divide.' } });

  /* ============ B1.7–1.12 Enzymes ============ */
  const enzB = bank('enz', [
    Q(1, 'What is an enzyme?', 'A biological catalyst that speeds up reactions', ['A type of carbohydrate that stores energy', 'A hormone that travels in the blood', 'A cell that fights disease'], 'Enzymes are proteins that speed up reactions without being used up.'),
    Q(1, 'What is the active site of an enzyme?', 'The part where the substrate binds', ['The part that is used up in the reaction', 'The product of the reaction', 'The place in the cell where enzymes are made'], 'The substrate fits into the active site — like a key in a lock.'),
    Q(1, 'Which enzyme breaks down starch?', 'Amylase (a carbohydrase)', ['Protease', 'Lipase', 'DNA ligase'], 'Carbohydrases such as amylase break carbohydrates into simple sugars.'),
    Q(1, 'Proteases break proteins down into…', 'Amino acids', ['Simple sugars', 'Fatty acids and glycerol', 'Glucose and oxygen'], 'Proteins are chains of amino acids.'),
    Q(2, 'Lipases break lipids down into…', 'Fatty acids and glycerol', ['Amino acids', 'Simple sugars', 'Starch'], 'Lipids (fats and oils) → fatty acids + glycerol.'),
    Q(2, 'Why does each enzyme only work on one substrate?', 'Only one substrate has the right shape to fit its active site', ['Enzymes are used up after one reaction', 'Each cell only makes one type of substrate', 'Substrates are too big to enter most cells'], 'This is enzyme specificity — the lock-and-key model.'),
    Q(2, 'What happens to an enzyme when it is denatured?', 'The shape of its active site changes, so the substrate no longer fits', ['It speeds up because it has more energy', 'It splits into amino acids and is digested', 'It is used up and turned into the product'], 'High temperature or the wrong pH changes the active site shape for good.'),
    Q(2, 'As temperature rises up to the optimum, why does enzyme activity increase?', 'Molecules move faster, so the substrate collides with active sites more often', ['The active site gets bigger', 'More enzyme molecules are made', 'The substrate becomes more concentrated'], 'More kinetic energy → more successful collisions.'),
    Q(3, 'What happens to the rate of an enzyme reaction as substrate concentration keeps increasing?', 'It rises, then levels off when all active sites are full', ['It keeps rising forever', 'It falls steadily', 'It stays the same from the start'], 'Once every active site is busy, adding more substrate cannot speed it up.', { m: 2 }),
    Q(3, 'In the amylase core practical, how do you know the starch has all been broken down?', 'A drop of the mixture no longer turns iodine blue-black (it stays orange-brown)', ['The mixture fizzes', 'The mixture turns milky', 'Iodine turns blue-black straight away'], 'Iodine turns blue-black with starch. When no starch is left, it stays orange-brown.', { m: 1 }),
    Q(3, 'Why is the amylase core practical done in a water bath?', 'To keep the temperature constant, so only pH changes', ['To make the reaction faster', 'To stop the iodine evaporating', 'To denature the amylase'], 'Temperature is a control variable — it must stay the same for a fair test.', { m: 1 }),
    Q(3, 'Enzymes are also needed to BUILD large molecules. Which is an example?', 'Joining amino acids together to make proteins', ['Breaking starch into sugars', 'Breaking fats into fatty acids', 'Turning glucose into oxygen'], 'Enzymes catalyse synthesis (e.g. sugars → carbohydrates, amino acids → proteins, fatty acids + glycerol → lipids) as well as breakdown.', { m: 1 })
  ]);
  const enzRate = calc('enz-rate', 2, () => { const t = pick([10, 20, 25, 40, 50, 80]), r = pick([0.5, 1, 1.5, 2, 2.5, 4]), v = r * t;
    return num(`An enzyme reaction produces ${f(v)} cm³ of oxygen in ${t} seconds. Calculate the mean rate of reaction in cm³/s.`, r,
      ['Rate = amount of product ÷ time', `= ${f(v)} ÷ ${t} = ${f(r)} cm³/s`]); });
  const enzRate2 = calc('enz-rate2', 3, () => { const t = pick([20, 25, 40, 50, 80, 100, 125, 200, 250, 500]);
    return num(`In the amylase practical, the starch was all broken down after ${t} seconds. Calculate the rate of reaction using rate = 1000 ÷ time, in s⁻¹.`, 1000 / t,
      ['Rate = 1000 ÷ time', `= 1000 ÷ ${t} = ${f(1000 / t)} s⁻¹`], { marks: 2 }); });
  const enzymes = T({ id: 'sc-enzymes', pmt: ['b1'], title: 'Enzymes', grade: '2–7', spec: ['B1.7', 'B1.8', 'B1.9', 'B1.10', 'B1.11', 'B1.12'],
    blurb: 'Lock and key, denaturing, factors that affect enzymes and the pH core practical.',
    videos: [V('n9He_FK6nao', 'How temperature and pH affect enzymes', ['enz-1', 'enz-2', 'enz-rate']), V('G2y6_VShnwc', 'Digestive enzymes', ['enz-1', 'enz-2'])],
    cards: [['Enzymes', 'Biological catalysts (proteins).', 'Speed up reactions, not used up.'],
      ['Lock and key', 'Substrate fits the active site.', 'Each enzyme is specific to one substrate.'],
      ['Denaturing', 'Too hot or wrong pH → active site changes shape.', 'Substrate no longer fits. Permanent.'],
      ['Factors', 'Temperature and pH: rate peaks at the optimum.', 'Substrate concentration: rate rises then levels off.'],
      ['Breakdown', 'Carbohydrases (e.g. amylase): carbohydrates → simple sugars.', 'Proteases: proteins → amino acids.', 'Lipases: lipids → fatty acids + glycerol.'],
      ['Core practical 1.10: pH', 'Amylase + starch at different pHs, in a water bath.', 'Sample into iodine every 30 s.', 'Time until iodine stays orange-brown.', 'Rate = 1000 ÷ time.']],
    flash: [['Enzyme', 'Biological catalyst'], ['Active site', 'Where the substrate binds'], ['Denatured', 'Active site changed shape — substrate can\'t fit'], ['Protease products', 'Amino acids'],
      ['Lipase products', 'Fatty acids and glycerol'], ['Iodine + starch', 'Blue-black'], ['Rate from time', 'Rate = 1000 ÷ time (or 1 ÷ time)']],
    gens: [...enzB, enzRate, enzRate2],
    learn: { read: ['Enzymes are biological catalysts: proteins that speed up reactions without being used up. The substrate fits into the enzyme\'s active site — the lock-and-key model. Each enzyme is specific to one substrate.',
      'Temperature and pH both have an optimum. Above the optimum temperature, or at the wrong pH, the active site changes shape and the enzyme is denatured. Increasing substrate concentration speeds the reaction up until all active sites are full, then the rate levels off.',
      'Enzymes break big molecules down (carbohydrates → simple sugars, proteins → amino acids, lipids → fatty acids and glycerol) and also build them up.',
      'Core practical: mix amylase and starch at a set pH in a water bath. Every 30 seconds put a drop into iodine. When iodine stops turning blue-black, the starch is gone. Rate = 1000 ÷ time.'],
      ex: ['Starch was fully digested in 50 s at pH 6. Calculate the rate (1000 ÷ time).', ['Rate = 1000 ÷ time', '1000 ÷ 50'], '20 s⁻¹'],
      tip: 'Never say enzymes are "killed" — they are not alive. Say the active site changes shape and they are denatured.' } });

  /* ============ B1.15–1.17 Transport in cells ============ */
  const trB = bank('tr', [
    Q(1, 'What is diffusion?', 'The net movement of particles from a higher to a lower concentration', ['The movement of water through a membrane only', 'Movement against a concentration gradient using energy', 'The breakdown of food by enzymes'], 'Diffusion is passive — no energy from respiration is needed.'),
    Q(1, 'What is osmosis?', 'The diffusion of water through a partially permeable membrane', ['The movement of sugar into cells using energy', 'The movement of gases in the lungs', 'The movement of particles from low to high concentration'], 'Water moves from a dilute solution to a more concentrated solution.'),
    Q(1, 'Which process needs energy from respiration?', 'Active transport', ['Diffusion', 'Osmosis', 'Evaporation'], 'Active transport moves substances AGAINST a concentration gradient, so it needs energy.'),
    Q(2, 'In osmosis, water moves from…', 'A dilute solution to a more concentrated solution', ['A concentrated solution to a more dilute solution', 'A low water concentration to a high water concentration', 'Any solution to pure water'], 'Water moves towards the side with more solute (less water).'),
    Q(2, 'Root hair cells take in mineral ions from soil where the concentration is lower than inside the cell. Which process is this?', 'Active transport', ['Diffusion', 'Osmosis', 'Transpiration'], 'Moving from low to high concentration needs active transport and energy.'),
    Q(2, 'Which change would make diffusion faster?', 'A steeper concentration gradient', ['A thicker membrane', 'A lower temperature', 'A smaller surface area'], 'Bigger difference in concentration, higher temperature and larger surface area all speed diffusion up.'),
    Q(3, 'In the potato osmosis practical, why are the potato pieces blotted dry before weighing?', 'To remove surface solution so only the mass of the potato is measured', ['To stop osmosis happening', 'To kill the potato cells', 'To make them absorb more water'], 'Liquid on the outside would add mass and give an inaccurate reading.', { m: 1 }),
    Q(3, 'Why is PERCENTAGE change in mass used instead of change in mass?', 'The potato pieces start at different masses, so percentages make results comparable', ['Percentages are always bigger numbers', 'The balance only reads percentages', 'Mass cannot be measured accurately'], 'Percentage change allows a fair comparison between pieces of different starting mass.', { m: 1 }),
    Q(3, 'A potato piece in a strong sugar solution loses mass. Why?', 'Water left the potato cells by osmosis because the solution was more concentrated', ['Sugar left the potato by active transport', 'Water entered the potato by diffusion', 'The potato cells respired and used up mass'], 'The solution had a lower water concentration than the cells, so water moved out.', { m: 2 })
  ]);
  const pctMass = calc('tr-pct', 2, () => { let a, b, p; do { a = pick([2, 2.5, 4, 5, 8, 10]); b = Number((a + ri(-12, 12) * 0.05).toFixed(2)); p = (b - a) / a * 100; } while (b === a || Math.abs(Math.round(p * 10) - p * 10) > 1e-6);
    return num(`A potato piece had a mass of ${f(a)} g before and ${f(b)} g after 30 minutes in a solution. Calculate the percentage change in mass. (Use a minus sign for a loss.)`, p,
      ['% change = (final − initial) ÷ initial × 100', `= (${f(b)} − ${f(a)}) ÷ ${f(a)} × 100`, `= ${f(b - a)} ÷ ${f(a)} × 100 = ${f(p)}%`], { marks: 2 }); });
  const transport = T({ id: 'sc-transport', pmt: ['b1'], title: 'Diffusion, Osmosis & Active Transport', grade: '2–7', spec: ['B1.15', 'B1.16', 'B1.17'],
    blurb: 'How substances move in and out of cells, and the potato osmosis core practical.',
    videos: [V('lxHMJaXOzP4', 'What is diffusion?', ['tr-1', 'tr-2']), V('vCJVXYmXkzM', 'Osmosis', ['tr-1', 'tr-2', 'tr-pct']), V('tM0bGaaQ2jY', 'Active transport', ['tr-1', 'tr-2'])],
    cards: [['Diffusion', 'High → low concentration.', 'Passive: no energy needed.', 'E.g. oxygen into cells.'],
      ['Osmosis', 'Water diffusing through a partially permeable membrane.', 'Dilute solution → concentrated solution.'],
      ['Active transport', 'Low → high concentration (against the gradient).', 'Needs energy from respiration.', 'E.g. mineral ions into root hairs.'],
      ['Core practical 1.16: osmosis', 'Potato pieces in different sugar solutions.', 'Blot dry, weigh before and after.', '% change = (final − initial) ÷ initial × 100']],
    flash: [['Diffusion', 'Net movement from high to low concentration'], ['Osmosis', 'Water moving through a partially permeable membrane, dilute → concentrated'], ['Active transport', 'Against the gradient, uses energy'],
      ['Why blot the potato?', 'Remove surface liquid'], ['Why % change?', 'Starting masses differ'], ['Potato gains mass means…', 'Solution was more dilute than the cells']],
    gens: [...trB, pctMass],
    learn: { read: ['Diffusion is the net movement of particles from where they are more concentrated to where they are less concentrated. It needs no energy.',
      'Osmosis is the diffusion of water through a partially permeable membrane, from a dilute solution to a more concentrated one.',
      'Active transport moves substances from a lower to a higher concentration — against the gradient — so it needs energy from respiration.',
      'Core practical: put potato pieces in sugar solutions of different concentrations. Blot and weigh them before and after. Percentage change in mass = (final − initial) ÷ initial × 100. A gain means water moved in; a loss means water moved out.'],
      ex: ['A potato piece goes from 2.50 g to 2.80 g. Find the % change in mass.', ['Change = 2.80 − 2.50 = 0.30 g', '0.30 ÷ 2.50 × 100'], '+12%'],
      tip: 'Divide by the INITIAL mass, not the final one.' } });

  register('s1', [cells, micro, enzymes, transport]);

  /* ============ B2.1–2.7 Mitosis and growth ============ */
  const mitB = bank('mit', [
    Q(1, 'What does mitosis produce?', 'Two genetically identical diploid daughter cells', ['Four genetically different haploid cells', 'Two genetically different haploid cells', 'One large cell'], 'Mitosis makes exact copies of the parent cell.'),
    Q(1, 'Which of these is a use of mitosis?', 'Growth and repair', ['Making sperm and egg cells', 'Producing genetic variation', 'Halving the chromosome number'], 'Mitosis is for growth, repair and asexual reproduction.'),
    Q(1, 'What is cancer?', 'Uncontrolled cell division', ['An infection caused by bacteria', 'A lack of white blood cells', 'Cells dividing by meiosis'], 'Changes in the cell cycle make cells divide out of control, forming a tumour.'),
    Q(2, 'Put the stages of mitosis in order.', 'Prophase, metaphase, anaphase, telophase', ['Metaphase, prophase, telophase, anaphase', 'Anaphase, metaphase, prophase, telophase', 'Telophase, anaphase, metaphase, prophase'], 'PMAT. Before this is interphase; after it comes cytokinesis.'),
    Q(2, 'What happens in interphase?', 'The cell grows and DNA is copied', ['The chromosomes line up in the middle', 'The cytoplasm splits in two', 'Chromatids are pulled apart'], 'The cell gets ready to divide by copying its DNA.'),
    Q(2, 'What happens in metaphase?', 'Chromosomes line up across the middle of the cell', ['Chromatids are pulled to opposite ends', 'Two new nuclei form', 'The DNA is copied'], 'M for metaphase = Middle.'),
    Q(2, 'What happens during cytokinesis?', 'The cytoplasm and cell membrane divide to form two cells', ['The chromosomes condense', 'The DNA is copied', 'New nuclei form'], 'Cytokinesis is the final split into two daughter cells.'),
    Q(3, 'Plants grow by cell division and differentiation. What third process do plant cells use?', 'Cell elongation', ['Meiosis', 'Fertilisation', 'Mutation'], 'Plant cells get longer (elongate), mainly just behind the tips of shoots and roots.', { m: 1 }),
    Q(3, 'Why is cell differentiation important?', 'It produces specialised cells with different jobs', ['It halves the number of chromosomes', 'It makes cells genetically different', 'It stops cells from dividing ever again'], 'Differentiated cells (e.g. nerve, muscle) can carry out specific functions.', { m: 1 }),
    Q(3, 'A baby is on the 25th percentile for mass. What does this mean?', '25% of babies of the same age are lighter than this baby', ['The baby is 25% underweight', '25% of babies are heavier than this baby', 'The baby has gained 25% of its mass'], 'Percentile charts compare a child\'s growth with others of the same age.', { m: 2 })
  ]);
  const mitosis = T({ id: 'sc-mitosis', pmt: ['b2'], title: 'Mitosis, Growth & Cancer', grade: '2–6', spec: ['B2.1', 'B2.2', 'B2.3', 'B2.4', 'B2.5', 'B2.6', 'B2.7'],
    blurb: 'The cell cycle, why mitosis matters, growth and percentile charts.',
    videos: [V('UsovRxQAUZ4', 'Mitosis and the cell cycle', ['mit-1', 'mit-2']), V('hS00-J7T_TA', 'Cancer: benign and malignant tumours', ['mit-1', 'mit-3'])],
    cards: [['Cell cycle', 'Interphase: cell grows, DNA copied.', 'Mitosis: Prophase → Metaphase → Anaphase → Telophase.', 'Cytokinesis: cytoplasm splits.'],
      ['Mitosis makes…', 'Two genetically identical diploid cells.', 'Used for growth, repair and asexual reproduction.'],
      ['Cancer', 'Uncontrolled cell division.', 'Forms a tumour.'],
      ['Growth', 'Animals: cell division + differentiation.', 'Plants: cell division + elongation + differentiation.'],
      ['Percentile charts', '50th percentile = average.', '25th = 25% of children are smaller.']],
    flash: [['Mitosis stages in order', 'Prophase, metaphase, anaphase, telophase'], ['Mitosis produces', '2 identical diploid cells'], ['Cancer', 'Uncontrolled cell division'], ['Metaphase', 'Chromosomes line up in the middle'],
      ['Anaphase', 'Chromatids pulled to opposite ends'], ['Cytokinesis', 'Cytoplasm divides'], ['Plants grow by…', 'Division, elongation, differentiation']],
    gens: [...mitB],
    learn: { read: ['The cell cycle: in interphase the cell grows and copies its DNA. Then mitosis: prophase (chromosomes condense), metaphase (they line up in the middle), anaphase (chromatids pulled apart), telophase (new nuclei form). Finally cytokinesis splits the cytoplasm.',
      'Mitosis produces two genetically identical diploid daughter cells. It is used for growth, repair and asexual reproduction. Cancer is the result of changes that cause uncontrolled cell division.',
      'Animals grow by cell division and differentiation. Plants grow by cell division, cell elongation and differentiation. Differentiation makes specialised cells. Doctors use percentile charts to check a child is growing normally.'],
      ex: ['Name the stage where chromosomes line up across the middle of the cell.', ['PMAT: prophase, metaphase, anaphase, telophase.', 'M = middle.'], 'Metaphase'],
      tip: 'Remember PMAT, and that cytokinesis is NOT part of mitosis — it comes after.' } });

  /* ============ B2.8, 2.9, 2.13, 2.14 Stem cells and nerves ============ */
  const nerveB = bank('nerve', [
    Q(1, 'What is a stem cell?', 'An undifferentiated cell that can become other types of cell', ['A cell that has already specialised', 'A cell found only in plant stems', 'A cell that cannot divide'], 'Stem cells can divide and differentiate into specialised cells.'),
    Q(1, 'Where are stem cells found in plants?', 'In meristems at the tips of roots and shoots', ['In the leaves only', 'In the xylem', 'In the flowers only'], 'Meristem cells can differentiate throughout the life of the plant.'),
    Q(1, 'Which neurone carries impulses from a receptor to the central nervous system?', 'Sensory neurone', ['Motor neurone', 'Relay neurone', 'Effector neurone'], 'Sensory in, relay in the CNS, motor out to the effector.'),
    Q(2, 'Embryonic stem cells differ from adult stem cells because…', 'They can become almost any type of cell', ['They can only become blood cells', 'They cannot divide', 'They are already specialised'], 'Adult stem cells (e.g. in bone marrow) can only become a few cell types.'),
    Q(2, 'Which is a RISK of using stem cells in medicine?', 'The cells could divide uncontrollably and form tumours', ['They always cure the disease', 'They never get rejected', 'They cannot be grown in a lab'], 'Other risks: rejection by the immune system, infection, and ethical concerns about embryos.'),
    Q(2, 'What does the myelin sheath do?', 'Insulates the axon and speeds up the nerve impulse', ['Stores neurotransmitter', 'Detects stimuli', 'Releases hormones'], 'Myelin makes impulses jump along faster.'),
    Q(2, 'How does an impulse cross a synapse?', 'A neurotransmitter is released and diffuses across the gap', ['An electrical impulse jumps straight across', 'Blood carries it across', 'The two neurones touch'], 'The neurotransmitter binds to the next neurone and starts a new impulse.'),
    Q(3, 'Which is the correct order in a reflex arc?', 'Receptor → sensory neurone → relay neurone → motor neurone → effector', ['Effector → motor neurone → relay neurone → sensory neurone → receptor', 'Receptor → motor neurone → relay neurone → sensory neurone → effector', 'Brain → sensory neurone → receptor → effector'], 'Stimulus → receptor → sensory → relay (in spinal cord) → motor → effector → response.', { m: 2 }),
    Q(3, 'Why are reflexes important?', 'They are fast and automatic, protecting the body from harm', ['They let us think carefully before reacting', 'They control our hormones', 'They only happen when we are asleep'], 'The response skips the conscious part of the brain, so it is very fast.', { m: 1 }),
    Q(3, 'What is the job of a relay neurone?', 'To pass impulses from the sensory neurone to the motor neurone inside the CNS', ['To detect a stimulus such as heat', 'To contract a muscle', 'To carry impulses from the CNS to a gland'], 'Relay neurones are found in the brain and spinal cord.', { m: 1 })
  ]);
  const nerves = T({ id: 'sc-nerves', pmt: ['b2'], title: 'Stem Cells & the Nervous System', grade: '2–6', spec: ['B2.8', 'B2.9', 'B2.13', 'B2.14'],
    blurb: 'Stem cells and their uses, neurones, synapses and reflex arcs.',
    videos: [V('fp5H3SslskQ', 'What are stem cells?', ['nerve-1', 'nerve-2']), V('BnsZo4j1YvU', 'The nervous system and reflex arcs', ['nerve-1', 'nerve-2', 'nerve-3'])],
    cards: [['Stem cells', 'Embryonic: can become almost any cell.', 'Adult (e.g. bone marrow): only a few types.', 'Plant meristems: root and shoot tips.'],
      ['Stem cells in medicine', 'Benefit: replace damaged cells.', 'Risks: tumours, rejection, infection, ethics.'],
      ['Neurones', 'Sensory: receptor → CNS.', 'Relay: inside the CNS.', 'Motor: CNS → effector.', 'Myelin sheath speeds impulses.'],
      ['Synapse', 'Gap between neurones.', 'Neurotransmitter diffuses across.'],
      ['Reflex arc', 'Receptor → sensory → relay → motor → effector.', 'Fast, automatic, protective.']],
    flash: [['Stem cell', 'Undifferentiated cell that can become other cells'], ['Meristem', 'Plant stem cells at root and shoot tips'], ['Myelin sheath', 'Insulates and speeds up impulses'],
      ['Synapse', 'Gap crossed by neurotransmitter'], ['Reflex arc order', 'Receptor, sensory, relay, motor, effector'], ['Risk of stem cell therapy', 'Tumours or rejection']],
    gens: [...nerveB],
    learn: { read: ['Stem cells are undifferentiated cells. Embryonic stem cells can become almost any cell. Adult stem cells, such as those in bone marrow, can only become a few types. In plants, meristems at root and shoot tips keep producing new cells all their lives.',
      'Stem cells could replace damaged cells, but there are risks: the cells may form tumours, may be rejected, may carry infection, and using embryos raises ethical issues.',
      'Neurones carry electrical impulses. Sensory neurones go from receptors to the CNS, relay neurones link them inside the CNS, and motor neurones go to effectors. A fatty myelin sheath speeds impulses up. At a synapse, a neurotransmitter diffuses across the gap.',
      'A reflex arc: stimulus → receptor → sensory neurone → relay neurone → motor neurone → effector → response. Reflexes are fast and automatic.'],
      ex: ['You touch a hot pan. Which neurone carries the impulse to your arm muscle?', ['The muscle is the effector.', 'Impulses go to effectors along motor neurones.'], 'Motor neurone'],
      tip: 'Learn the reflex arc as a chain — exam questions often give a diagram with one label missing.' } });

  register('s2', [mitosis, nerves]); // more s2 topics are added in sci_b2.js
})();
