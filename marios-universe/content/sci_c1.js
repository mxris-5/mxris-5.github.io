/* Atomos — Chemistry Paper 3, Regions 6–7: Key concepts (Topic 1), States of matter and mixtures (Topic 2), Chemical changes (Topic 3). */
(function () {
  const { V, Q, bank, calc, ids, f, T, register, ri, pick, mc, num, shuffle, round } = window.SCQ;
  const SUB = { 0: '₀', 1: '₁', 2: '₂', 3: '₃', 4: '₄', 5: '₅', 6: '₆', 7: '₇', 8: '₈', 9: '₉' };
  const sub = (n) => String(n).split('').map(d => SUB[d]).join('');
  const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '+': '⁺', '-': '⁻' };
  const sup = (s) => String(s).split('').map(d => SUP[d]).join('');
  const AR = { H: 1, C: 12, N: 14, O: 16, Na: 23, Mg: 24, Al: 27, S: 32, Cl: 35.5, K: 39, Ca: 40, Fe: 56, Cu: 63.5, Zn: 65 };
  const arText = (els) => '(Relative atomic masses: ' + els.map(e => `${e} = ${AR[e]}`).join(', ') + ')';

  /* ============ C1.1–1.12 Atomic structure ============ */
  const atB = bank('at', [
    Q(1, 'What is the relative charge of a proton?', '+1', ['−1', '0', '+2'], 'Proton +1, neutron 0, electron −1.'),
    Q(1, 'Where is most of the mass of an atom?', 'In the nucleus', ['In the electron shells', 'Spread evenly through the atom', 'In the empty space'], 'Protons and neutrons (mass 1 each) are in the nucleus; electrons have almost no mass.'),
    Q(1, 'What are isotopes?', 'Atoms of the same element with different numbers of neutrons', ['Atoms with different numbers of protons', 'Atoms with different numbers of electrons only', 'Different elements with the same mass'], 'Same proton number, different mass number.'),
    Q(1, 'What does the atomic number tell you?', 'The number of protons', ['The number of neutrons', 'The number of protons + neutrons', 'The number of shells'], 'Atomic number = proton number, which identifies the element.'),
    Q(2, 'What is the mass number?', 'The total number of protons and neutrons', ['The number of protons only', 'The number of electrons', 'The relative atomic mass'], 'Neutrons = mass number − atomic number.'),
    Q(2, 'What is the relative mass of an electron?', '1/1836 (very small)', ['1', '0', '−1'], 'Electrons have almost no mass compared with protons and neutrons.'),
    Q(2, 'Why are atoms neutral?', 'They have equal numbers of protons and electrons', ['They have no charged particles', 'Neutrons cancel out the protons', 'Electrons have no charge'], 'The +1 and −1 charges cancel.'),
    Q(2, 'Compared with the whole atom, the nucleus is…', 'Very small', ['About the same size', 'Larger', 'Half the size'], 'The nucleus is about 100 000 times smaller across than the atom.'),
    Q(3, 'Why is the relative atomic mass of chlorine 35.5 and not a whole number?', 'It is an average of the masses of its isotopes, weighted by abundance', ['Chlorine atoms have half a neutron', 'Electrons add 0.5 to the mass', 'It was measured inaccurately'], '75% chlorine-35 and 25% chlorine-37 average to 35.5.', { m: 2 }),
    Q(3, 'How did Dalton\'s model of the atom change after electrons, protons and neutrons were discovered?', 'Atoms were no longer seen as solid spheres that cannot be divided', ['Atoms were found to be completely empty', 'Atoms were found to have no charge at all', 'Atoms were shown to be made of molecules'], 'Thomson found electrons (plum pudding), Rutherford the nucleus, Bohr the shells.', { m: 1 })
  ]);
  const ELS = [['hydrogen', 'H', 1, 1], ['helium', 'He', 2, 4], ['lithium', 'Li', 3, 7], ['beryllium', 'Be', 4, 9], ['boron', 'B', 5, 11], ['carbon', 'C', 6, 12], ['nitrogen', 'N', 7, 14], ['oxygen', 'O', 8, 16],
    ['fluorine', 'F', 9, 19], ['neon', 'Ne', 10, 20], ['sodium', 'Na', 11, 23], ['magnesium', 'Mg', 12, 24], ['aluminium', 'Al', 13, 27], ['silicon', 'Si', 14, 28], ['phosphorus', 'P', 15, 31],
    ['sulfur', 'S', 16, 32], ['chlorine', 'Cl', 17, 35], ['argon', 'Ar', 18, 40], ['potassium', 'K', 19, 39], ['calcium', 'Ca', 20, 40]];
  const IONS = [['Na', 11, 23, 1], ['Mg', 12, 24, 2], ['Al', 13, 27, 3], ['K', 19, 39, 1], ['Ca', 20, 40, 2], ['Li', 3, 7, 1], ['O', 8, 16, -2], ['F', 9, 19, -1], ['Cl', 17, 35, -1], ['S', 16, 32, -2]];
  const particles = calc('at-part', 1, () => { const [n, s, z, a] = pick(ELS.filter(e => e[1] !== 'H')), what = pick(['protons', 'neutrons', 'electrons']), ans = what === 'neutrons' ? a - z : z;
    return num(`An atom of ${n} has atomic number ${z} and mass number ${a}. How many ${what} does it have?`, ans,
      [what === 'neutrons' ? `Neutrons = mass number − atomic number = ${a} − ${z} = ${a - z}` : `In an atom, ${what} = atomic number = ${z}`]); });
  const ionPart = calc('at-ion', 3, () => { const [s, z, a, c] = pick(IONS), what = pick(['protons', 'neutrons', 'electrons']), ans = what === 'protons' ? z : what === 'neutrons' ? a - z : z - c;
    const ch = c > 0 ? (c === 1 ? '+' : c + '+') : (c === -1 ? '-' : (-c) + '-');
    return num(`An ion ${s}${sup(ch)} has atomic number ${z} and mass number ${a}. How many ${what} does it have?`, ans,
      [`Protons = atomic number = ${z}`, `Neutrons = ${a} − ${z} = ${a - z}`, c > 0 ? `It lost ${c} electron${c > 1 ? 's' : ''}: electrons = ${z} − ${c} = ${z - c}` : `It gained ${-c} electron${c < -1 ? 's' : ''}: electrons = ${z} + ${-c} = ${z - c}`], { marks: 2 }); });
  const ram = calc('at-ram', 3, () => { const m = ri(20, 90), a = ri(50, 95), r = round(Number(((m * a + (m + 2) * (100 - a)) / 100).toFixed(6)), 1);
    return num(`Element X has two isotopes: ${a}% has mass number ${m} and ${100 - a}% has mass number ${m + 2}. Calculate the relative atomic mass of X to 1 decimal place.`, r,
      ['Ar = (mass × abundance + mass × abundance) ÷ 100', `= (${m} × ${a} + ${m + 2} × ${100 - a}) ÷ 100`, `= ${m * a + (m + 2) * (100 - a)} ÷ 100 = ${f((m * a + (m + 2) * (100 - a)) / 100)}`, `To 1 d.p.: ${f(r)}`], { marks: 2 }); });
  const atoms = T({ id: 'sc-atoms', pmt: ['c1'], title: 'Atomic Structure & Isotopes', grade: '1–6', spec: ['C1.1', 'C1.2', 'C1.3', 'C1.4', 'C1.5', 'C1.6', 'C1.7', 'C1.8', 'C1.9', 'C1.10', 'C1.11', 'C1.12'],
    blurb: 'Protons, neutrons and electrons, isotopes and relative atomic mass.',
    videos: [V('9WNFwOqb_24', 'The history of the atom', ['at-1', 'at-3']), V('zuQ469vjwgo', 'Atoms and ions', ['at-1', 'at-part', 'at-ion']), V('-FBk8cNvJds', 'Elements, isotopes and relative atomic mass', ['at-2', 'at-ram'])],
    cards: [['Sub-atomic particles', 'Proton: charge +1, mass 1.', 'Neutron: charge 0, mass 1.', 'Electron: charge −1, mass 1/1836.'],
      ['The atom', 'Tiny nucleus (protons + neutrons) holds most of the mass.', 'Electrons in shells around it.', 'Atoms are neutral: protons = electrons.'],
      ['Numbers', 'Atomic number = protons.', 'Mass number = protons + neutrons.', 'Neutrons = mass number − atomic number.'],
      ['Isotopes', 'Same protons, different neutrons.', 'Ar = weighted average of isotope masses.'],
      ['Atomic models', 'Dalton: solid sphere.', 'Thomson: plum pudding (electrons).', 'Rutherford: nucleus. Bohr: shells.']],
    flash: [['Proton charge and mass', '+1, 1'], ['Neutron charge and mass', '0, 1'], ['Electron charge and mass', '−1, 1/1836'], ['Isotopes', 'Same element, different number of neutrons'],
      ['Neutrons =', 'Mass number − atomic number'], ['Why Ar isn\'t whole', 'Average of isotopes by abundance']],
    gens: [...atB, particles, ionPart, ram],
    learn: { read: ['Dalton thought atoms were solid spheres. After the discovery of electrons, protons and neutrons, we know atoms have a tiny nucleus containing protons and neutrons, with electrons in shells around it. The nucleus is tiny compared with the atom but holds almost all the mass.',
      'Protons: charge +1, mass 1. Neutrons: charge 0, mass 1. Electrons: charge −1, mass 1/1836. Atoms have equal numbers of protons and electrons, so they are neutral.',
      'Atomic number = number of protons (this decides the element). Mass number = protons + neutrons. Isotopes are atoms of the same element with different numbers of neutrons.',
      'Relative atomic mass (Ar) is the average mass of an element\'s isotopes, weighted by how common each one is. Ar = (mass₁ × %₁ + mass₂ × %₂) ÷ 100.'],
      ex: ['Chlorine: 75% ³⁵Cl and 25% ³⁷Cl. Find Ar.', ['(35 × 75 + 37 × 25) ÷ 100', '(2625 + 925) ÷ 100 = 3550 ÷ 100'], '35.5'],
      tip: 'For ions, protons and neutrons don\'t change — only electrons. Positive ion: subtract; negative ion: add.' } });

  /* ============ C1.13–1.20 The periodic table ============ */
  const ptB = bank('ptab', [
    Q(1, 'In the modern periodic table, elements are arranged in order of…', 'Atomic number', ['Atomic mass', 'Date of discovery', 'Number of neutrons'], 'Mendeleev used atomic mass; we now use atomic number (proton number).'),
    Q(1, 'What are the vertical columns of the periodic table called?', 'Groups', ['Periods', 'Rows', 'Shells'], 'Elements in a group have similar chemical properties.'),
    Q(1, 'Where are the metals found in the periodic table?', 'On the left and in the centre', ['On the right only', 'Only in Group 0', 'At the top only'], 'Non-metals are on the right.'),
    Q(2, 'Why did Mendeleev leave gaps in his table?', 'For elements that had not yet been discovered', ['Because he ran out of space', 'For elements that do not exist', 'To separate metals from non-metals'], 'He predicted the properties of the missing elements, e.g. germanium.'),
    Q(2, 'What does the group number tell you about an atom (for groups 1–7)?', 'The number of electrons in its outer shell', ['The number of shells', 'The number of neutrons', 'Its mass number'], 'The period number tells you the number of occupied shells.'),
    Q(2, 'What does the period number tell you?', 'The number of occupied electron shells', ['The number of outer electrons', 'The number of protons', 'The charge of the ion'], 'E.g. sodium (2.8.1) is in period 3.'),
    Q(3, 'Mendeleev swapped some elements (e.g. tellurium and iodine) so they fitted their groups. Why does this work today?', 'Elements are ordered by atomic number; isotopes make some atomic masses out of order', ['Mendeleev measured the masses wrongly', 'Iodine and tellurium are the same element', 'Atomic number depends on the number of neutrons'], 'Tellurium has a higher Ar but a lower atomic number than iodine.', { m: 2 }),
    Q(3, 'Why was the discovery of elements like gallium and germanium strong evidence for Mendeleev\'s table?', 'Their properties matched his predictions', ['They filled the noble gas group', 'They had the heaviest masses', 'They were all radioactive'], 'Correct predictions support a scientific model.', { m: 1 })
  ]);
  const cfg = (z) => { const s = []; let n = z; for (const c of [2, 8, 8, 2]) { if (n <= 0) break; s.push(Math.min(c, n)); n -= c; } return s.join('.'); };
  const config = calc('ptab-cfg', 2, () => { const [n, s, z] = pick(ELS.filter(e => e[2] > 2)), ans = cfg(z), parts = ans.split('.').map(Number);
    const wrong = new Set(); if (parts.length > 1) { const w = parts.slice(); w[0] = 8; wrong.add(w.join('.')); }
    const alt = []; let m = z; [2, 8, 18].forEach(c => { if (m > 0) { alt.push(Math.min(c, m)); m -= c; } }); wrong.add(alt.join('.'));
    wrong.add(cfg(z + 1)); wrong.add(cfg(z - 1)); wrong.add(cfg(z + 2)); wrong.delete(ans);
    return mc(`What is the electronic configuration of ${n} (atomic number ${z})?`, ans, shuffle([...wrong]), [`Fill shells in order: 2, then 8, then 8, then 2.`, `${z} electrons → ${ans}`]); });
  const ptable = T({ id: 'sc-ptable', pmt: ['c1'], title: 'The Periodic Table & Electron Shells', grade: '2–6', spec: ['C1.13', 'C1.14', 'C1.15', 'C1.16', 'C1.17', 'C1.18', 'C1.19', 'C1.20'],
    blurb: 'Mendeleev\'s table, groups and periods, and electronic configurations.',
    videos: [V('NVnnIjUbXNQ', 'Development of the periodic table', ['ptab-1', 'ptab-2']), V('kvTzdD1eGUQ', 'Electronic structure', ['ptab-cfg', 'ptab-2']), V('DOB_fJO6-uA', 'Metals and non-metals', ['ptab-1'])],
    cards: [['Mendeleev', 'Ordered by atomic mass.', 'Left gaps for undiscovered elements and predicted them.', 'Swapped some pairs to fit patterns.'],
      ['Modern table', 'Ordered by atomic number.', 'Groups = columns (same outer electrons).', 'Periods = rows (same number of shells).'],
      ['Electron shells', 'First shell 2, then 8, then 8, then 2.', 'E.g. sodium (11): 2.8.1.'],
      ['Metals vs non-metals', 'Metals left and centre. Non-metals right.']],
    flash: [['Modern table ordered by…', 'Atomic number'], ['Group number =', 'Outer-shell electrons'], ['Period number =', 'Number of shells'], ['Calcium (20) configuration', '2.8.8.2'], ['Mendeleev\'s gaps', 'Undiscovered elements']],
    gens: [...ptB, config],
    learn: { read: ['Mendeleev arranged elements by atomic mass, but put elements with similar properties in the same group. He left gaps for undiscovered elements and predicted their properties — when they were found, they matched. He sometimes swapped elements to fit the pattern; today we know the table is ordered by atomic number.',
      'Groups are columns; periods are rows. Metals are on the left and in the middle; non-metals are on the right.',
      'Electrons fill shells: 2 in the first, 8 in the second, 8 in the third, then 2 (up to calcium). The number of outer electrons = group number; the number of shells = period number.'],
      ex: ['Write the electronic configuration of aluminium (atomic number 13).', ['2 in the first shell, 8 in the second → 10 used.', '3 left for the third shell.'], '2.8.3 (Group 3, Period 3)'],
      tip: 'Learn the configurations of the first 20 elements — they come up in bonding questions too.' } });

  register('s6', [atoms, ptable]);

  /* ============ C1.21–1.27, 1.33 Ionic bonding ============ */
  const ionB = bank('ion', [
    Q(1, 'What is an ion?', 'An atom or group of atoms with an electrical charge', ['An atom with no electrons', 'A neutral molecule', 'A type of isotope'], 'Ions form when atoms lose or gain electrons.'),
    Q(1, 'How does a sodium atom become a sodium ion?', 'It loses one electron to form Na⁺', ['It gains one electron to form Na⁻', 'It loses one proton', 'It shares one electron'], 'Group 1 atoms lose 1 electron.'),
    Q(1, 'What charge does an oxide ion have?', '2−', ['2+', '1−', '1+'], 'Oxygen (group 6) gains 2 electrons → O²⁻.'),
    Q(2, 'Ionic bonding happens between…', 'A metal and a non-metal', ['Two non-metals', 'Two metals', 'Two noble gases'], 'Electrons are transferred from the metal to the non-metal.'),
    Q(2, 'What holds an ionic lattice together?', 'Strong electrostatic forces between oppositely charged ions', ['Weak forces between molecules', 'Shared pairs of electrons', 'A sea of delocalised electrons'], 'These forces act in all directions.'),
    Q(2, 'Compound names ending in -ate contain…', 'Oxygen', ['Only two elements', 'Hydrogen only', 'A metal only'], 'E.g. sodium sulfate, Na₂SO₄. Names ending in -ide usually contain just two elements.'),
    Q(2, 'Why do ionic compounds have high melting points?', 'Lots of energy is needed to break the strong electrostatic forces', ['Their molecules are very large', 'They contain delocalised electrons', 'The forces between molecules are weak'], 'Ionic compounds are giant structures.'),
    Q(3, 'Why do ionic compounds conduct electricity when molten or dissolved, but not when solid?', 'The ions are free to move when molten or dissolved', ['Electrons only move when the compound is hot', 'Solid ionic compounds have no ions', 'Water adds electrons'], 'In the solid, ions are fixed in the lattice.', { m: 2 }),
    Q(3, 'In a dot-and-cross diagram of MgO, what happens?', 'Mg transfers two electrons to O, forming Mg²⁺ and O²⁻', ['O transfers two electrons to Mg', 'Mg and O share two pairs of electrons', 'Mg transfers one electron to O'], 'Both ions end up with full outer shells.', { m: 2 })
  ]);
  const CAT = [['sodium', 'Na', 1], ['potassium', 'K', 1], ['lithium', 'Li', 1], ['magnesium', 'Mg', 2], ['calcium', 'Ca', 2], ['aluminium', 'Al', 3], ['ammonium', 'NH4', 1]];
  const AN = [['chloride', 'Cl', 1], ['bromide', 'Br', 1], ['oxide', 'O', 2], ['sulfide', 'S', 2], ['hydroxide', 'OH', 1], ['nitrate', 'NO3', 1], ['sulfate', 'SO4', 2], ['carbonate', 'CO3', 2]];
  const gcd = (a, b) => b ? gcd(b, a % b) : a;
  const grp = (s, n) => { const poly = /[A-Z].*[A-Z]|\d/.test(s); const t = s.replace(/\d/g, d => SUB[d]); return n === 1 ? t : (poly ? `(${t})${sub(n)}` : t + sub(n)); };
  const formula = (c, a) => { const l = c[2] * a[2] / gcd(c[2], a[2]); return grp(c[1], l / c[2]) + grp(a[1], l / a[2]); };
  const ionic = calc('ion-form', 3, () => { let c, a; do { c = pick(CAT); a = pick(AN); } while (c[1] === 'NH4' && ['O', 'S', 'OH'].includes(a[1]));
    const ans = formula(c, a), ions = `${c[1].replace(/\d/g, d => SUB[d])}${sup(c[2] === 1 ? '+' : c[2] + '+')} and ${a[1].replace(/\d/g, d => SUB[d])}${sup(a[2] === 1 ? '-' : a[2] + '-')}`;
    const w = new Set([formula([0, c[1], a[2]], [0, a[1], c[2]]), grp(c[1], a[2]) + grp(a[1], c[2]), grp(c[1], 1) + grp(a[1], 1), grp(c[1], 2) + grp(a[1], 1), grp(c[1], 1) + grp(a[1], 2), grp(c[1], 1) + grp(a[1], 3), grp(c[1], 3) + grp(a[1], 2)]); w.delete(ans);
    return mc(`What is the formula of ${c[0]} ${a[0]}? (Ions: ${ions})`, ans, shuffle([...w]), [`Charges must cancel to zero.`, `${c[2]} × ? = ${a[2]} × ? → lowest common multiple is ${c[2] * a[2] / gcd(c[2], a[2])}.`, `Formula: ${ans}`], { marks: 1 }); });
  const ionicT = T({ id: 'sc-ionic', pmt: ['c1'], title: 'Ions & Ionic Bonding', grade: '3–7', spec: ['C1.21', 'C1.22', 'C1.23', 'C1.24', 'C1.25', 'C1.26', 'C1.27', 'C1.33'],
    blurb: 'Forming ions, dot-and-cross diagrams, ionic formulae and the properties of ionic compounds.',
    videos: [V('V1OXjdN9QoU', 'Formation of ions', ['ion-1', 'ion-2']), V('MdU44WeiLps', 'Ionic bonding', ['ion-2', 'ion-3']), V('ybi6kQHKVws', 'Ionic compounds: structure and properties', ['ion-2', 'ion-form'])],
    cards: [['Ions', 'Groups 1, 2: lose 1, 2 electrons → 1+, 2+.', 'Groups 6, 7: gain 2, 1 electrons → 2−, 1−.'],
      ['Ionic bonding', 'Metal + non-metal.', 'Electrons transferred.', 'Strong electrostatic forces in a giant lattice.'],
      ['Names', '-ide: two elements (sodium chloride).', '-ate: contains oxygen (sodium sulfate).'],
      ['Formulae', 'Charges must add up to zero.', 'Mg²⁺ + Cl⁻ → MgCl₂.', 'Brackets for groups: Ca(OH)₂.'],
      ['Properties', 'High melting points.', 'Conduct when molten or dissolved (ions move).', 'Don\'t conduct when solid.']],
    flash: [['Ion', 'Charged atom or group of atoms'], ['Group 2 ion charge', '2+'], ['Group 7 ion charge', '1−'], ['Ionic bonds are…', 'Electrostatic attractions between oppositely charged ions'], ['Formula of calcium chloride', 'CaCl₂'], ['When do ionic compounds conduct?', 'Molten or dissolved']],
    gens: [...ionB, ionic],
    learn: { read: ['An ion is a charged atom or group of atoms. Metals lose electrons to form positive ions: group 1 → 1+, group 2 → 2+. Non-metals gain electrons to form negative ions: group 7 → 1−, group 6 → 2−. Ions have full outer shells.',
      'Ionic bonding happens between metals and non-metals: electrons transfer from the metal to the non-metal. The ions form a giant lattice held by strong electrostatic forces in all directions. Draw it with dot-and-cross diagrams.',
      'Write a formula so the charges cancel: Al³⁺ and O²⁻ → Al₂O₃. Names ending -ide have two elements; -ate means oxygen is included.',
      'Ionic compounds have high melting and boiling points. They conduct electricity when molten or dissolved because the ions can move, but not as solids.'],
      ex: ['Write the formula of calcium nitrate (Ca²⁺, NO₃⁻).', ['Need 2 × 1− to balance 2+.', 'Two nitrate ions — use brackets.'], 'Ca(NO₃)₂'],
      tip: 'In ionic compounds, it\'s the IONS that move to conduct, not electrons.' } });

  /* ============ C1.28–1.32, 1.34–1.42 Covalent, carbon and metals ============ */
  const covB = bank('cov', [
    Q(1, 'What is a covalent bond?', 'A shared pair of electrons between two atoms', ['A transfer of electrons from metal to non-metal', 'Attraction between ions', 'A sea of delocalised electrons'], 'Covalent bonds form between non-metal atoms.'),
    Q(1, 'Why do simple molecular substances have low boiling points?', 'The forces between molecules are weak', ['The covalent bonds are weak', 'They contain ions', 'They have delocalised electrons'], 'Boiling only overcomes the intermolecular forces, not the covalent bonds.'),
    Q(1, 'Which is a giant covalent structure?', 'Diamond', ['Water', 'Methane', 'Sodium chloride'], 'Diamond, graphite and silica are giant covalent.'),
    Q(2, 'Why is diamond very hard?', 'Each carbon forms four strong covalent bonds in a rigid giant structure', ['It has layers that slide', 'It has delocalised electrons', 'It is made of small molecules'], 'Used in cutting tools.'),
    Q(2, 'Why does graphite conduct electricity?', 'Each carbon has one delocalised electron that can move', ['It contains ions', 'It has free protons', 'It is a metal'], 'Each carbon forms only three bonds.'),
    Q(2, 'Why is graphite soft and slippery?', 'Its layers are held by weak forces and can slide over each other', ['It has no covalent bonds', 'It is made of small molecules', 'It is a liquid at room temperature'], 'Used as a lubricant and in pencils.'),
    Q(2, 'What is the typical size of an atom or small molecule?', 'About 10⁻¹⁰ m', ['About 10⁻³ m', 'About 10⁻⁶ m', 'About 10⁻²⁰ m'], 'About 0.1 nm.'),
    Q(2, 'What is metallic bonding?', 'Positive metal ions in a sea of delocalised electrons', ['Shared pairs of electrons', 'Oppositely charged ions attracting', 'Weak forces between molecules'], 'Strong attraction between the ions and electrons.'),
    Q(3, 'Why are metals malleable?', 'Layers of ions can slide over each other while staying bonded', ['Their electrons are fixed in place', 'They are made of molecules', 'They have weak covalent bonds'], 'The sea of electrons holds the layers together as they slide.', { m: 1 }),
    Q(3, 'What is graphene?', 'A single layer of graphite — very strong and conducts electricity', ['A hollow ball of 60 carbon atoms', 'A type of polymer', 'A form of diamond'], 'Fullerenes are hollow cages or tubes, e.g. C₆₀ and nanotubes.', { m: 1 }),
    Q(3, 'Which is a limitation of a dot-and-cross diagram?', 'It doesn\'t show the 3D shape or relative sizes of atoms', ['It shows electrons as dots and crosses', 'It shows which atom electrons came from', 'It shows outer-shell electrons'], 'All models have limitations — e.g. ball-and-stick models show sticks that aren\'t really there.', { m: 1 }),
    Q(3, 'Poly(ethene) is a polymer. What does that mean?', 'A very long molecule made of many repeating units joined by covalent bonds', ['A giant ionic lattice', 'A mixture of small molecules', 'A metal alloy'], 'Made from many ethene monomers.', { m: 1 }),
    Q(3, 'Which property is typical of a non-metal element?', 'Low melting point and does not conduct electricity (except graphite)', ['Shiny and malleable', 'Forms positive ions', 'High density and conducts heat'], 'Metals: shiny, malleable, conduct, high melting points.', { m: 1 })
  ]);
  const covalent = T({ id: 'sc-covalent', pmt: ['c1'], title: 'Covalent, Giant & Metallic Structures', grade: '3–7', spec: ['C1.28', 'C1.29', 'C1.30', 'C1.31', 'C1.32', 'C1.34', 'C1.35', 'C1.36', 'C1.37', 'C1.38', 'C1.39', 'C1.40', 'C1.41', 'C1.42'],
    blurb: 'Simple molecules, diamond, graphite, graphene, fullerenes, polymers and metals.',
    videos: [V('7IkYm7ZgiAw', 'Covalent bonding', ['cov-1']), V('SxuldWdqFB0', 'Simple molecular and giant covalent structures', ['cov-1', 'cov-2']), V('RVV8pncaA7A', 'Diamond and graphite', ['cov-2']), V('ZeJubj0KWdM', 'Graphene and fullerenes', ['cov-3']), V('tRKkGRBndto', 'Metallic bonding', ['cov-2', 'cov-3'])],
    cards: [['Covalent bond', 'Shared pair of electrons.', 'Between non-metals.', 'Atoms and small molecules ≈ 10⁻¹⁰ m.'],
      ['Simple molecules', 'E.g. H₂O, CH₄, CO₂.', 'Low melting/boiling points (weak intermolecular forces).', 'Don\'t conduct.'],
      ['Diamond', '4 bonds per C, rigid.', 'Very hard, very high melting point, no conduction.', 'Cutting tools.'],
      ['Graphite', '3 bonds per C, layers.', 'Delocalised electrons → conducts.', 'Layers slide → lubricant.'],
      ['Graphene & fullerenes', 'Graphene: one layer of graphite, strong, conducts.', 'Fullerenes: hollow cages/tubes, e.g. C₆₀.'],
      ['Metals', 'Positive ions + sea of delocalised electrons.', 'Conduct, malleable, high melting points.']],
    flash: [['Covalent bond', 'Shared pair of electrons'], ['Why simple molecules boil easily', 'Weak intermolecular forces'], ['Diamond bonds per carbon', '4'], ['Graphite bonds per carbon', '3'], ['Graphene', 'Single layer of graphite'], ['Metallic bonding', 'Positive ions in a sea of delocalised electrons'], ['Size of an atom', '≈ 10⁻¹⁰ m']],
    gens: [...covB],
    learn: { read: ['A covalent bond is a shared pair of electrons between non-metal atoms. Simple molecules (water, methane, CO₂) have strong bonds inside the molecule but weak forces between molecules, so they have low melting and boiling points and don\'t conduct.',
      'Giant covalent structures have huge networks of covalent bonds. Diamond: each carbon makes 4 bonds — very hard, very high melting point. Graphite: each carbon makes 3 bonds in layers; the spare electron is delocalised so it conducts, and the layers slide. Graphene is a single layer of graphite; fullerenes are hollow cages and tubes.',
      'Polymers such as poly(ethene) are very long covalent molecules. Metals are giant lattices of positive ions in a sea of delocalised electrons: they conduct and are malleable.',
      'Every model has limits: dot-and-cross diagrams don\'t show 3D shape; ball-and-stick models show bonds as sticks.'],
      ex: ['Explain why graphite conducts electricity but diamond doesn\'t.', ['Graphite: each C forms 3 bonds, leaving 1 delocalised electron free to move.', 'Diamond: each C forms 4 bonds, so no free electrons.'], 'Delocalised electrons in graphite only'],
      tip: 'When boiling a simple molecular substance, the covalent bonds DON\'T break — only the forces between molecules.' } });

  register('s6', [ionicT, covalent]);

  /* ============ C1.43–1.46 Formula mass, % by mass, empirical formula ============ */
  const COMP = [['water', 'H₂O', { H: 2, O: 1 }], ['carbon dioxide', 'CO₂', { C: 1, O: 2 }], ['sodium chloride', 'NaCl', { Na: 1, Cl: 1 }], ['magnesium oxide', 'MgO', { Mg: 1, O: 1 }],
    ['calcium carbonate', 'CaCO₃', { Ca: 1, C: 1, O: 3 }], ['sulfuric acid', 'H₂SO₄', { H: 2, S: 1, O: 4 }], ['sodium hydroxide', 'NaOH', { Na: 1, O: 1, H: 1 }], ['ammonia', 'NH₃', { N: 1, H: 3 }],
    ['methane', 'CH₄', { C: 1, H: 4 }], ['magnesium chloride', 'MgCl₂', { Mg: 1, Cl: 2 }], ['copper sulfate', 'CuSO₄', { Cu: 1, S: 1, O: 4 }], ['calcium hydroxide', 'Ca(OH)₂', { Ca: 1, O: 2, H: 2 }],
    ['aluminium oxide', 'Al₂O₃', { Al: 2, O: 3 }], ['iron(III) oxide', 'Fe₂O₃', { Fe: 2, O: 3 }], ['sodium carbonate', 'Na₂CO₃', { Na: 2, C: 1, O: 3 }], ['glucose', 'C₆H₁₂O₆', { C: 6, H: 12, O: 6 }],
    ['ethanol', 'C₂H₅OH', { C: 2, H: 6, O: 1 }], ['zinc oxide', 'ZnO', { Zn: 1, O: 1 }], ['potassium chloride', 'KCl', { K: 1, Cl: 1 }], ['nitric acid', 'HNO₃', { H: 1, N: 1, O: 3 }],
    ['ammonium sulfate', '(NH₄)₂SO₄', { N: 2, H: 8, S: 1, O: 4 }], ['aluminium sulfate', 'Al₂(SO₄)₃', { Al: 2, S: 3, O: 12 }], ['calcium chloride', 'CaCl₂', { Ca: 1, Cl: 2 }]];
  const MR = (c) => Object.keys(c).reduce((s, e) => s + AR[e] * c[e], 0);
  const mrB = bank('mr', [
    Q(1, 'What is relative formula mass (Mr)?', 'The sum of the relative atomic masses of all the atoms in the formula', ['The mass of one atom', 'The number of atoms in a formula', 'The mass of the nucleus'], 'E.g. Mr of H₂O = 1 + 1 + 16 = 18.'),
    Q(2, 'What is an empirical formula?', 'The simplest whole-number ratio of atoms of each element in a compound', ['The actual number of atoms in a molecule', 'The mass of the compound', 'The formula of an ion'], 'E.g. the empirical formula of C₂H₆ is CH₃.'),
    Q(2, 'What is the empirical formula of C₆H₁₂O₆?', 'CH₂O', ['C₆H₁₂O₆', 'C₃H₆O₃', 'CHO'], 'Divide all numbers by 6.'),
    Q(3, 'A compound has empirical formula CH₂ and Mr 56. What is its molecular formula?', 'C₄H₈', ['CH₂', 'C₂H₄', 'C₅H₁₀'], ['Mr of CH₂ = 12 + 2 = 14.', '56 ÷ 14 = 4, so C₄H₈.'], { m: 2 }),
    Q(3, 'In the MgO empirical formula practical, why is the lid lifted now and then?', 'To let oxygen in while stopping magnesium oxide escaping', ['To let the magnesium cool down', 'To let carbon dioxide escape', 'To weigh the crucible'], 'Heat until the mass stops changing.', { m: 1 })
  ]);
  const mrCalc = calc('mr-mr', 1, () => { const [n, fm, c] = pick(COMP), els = Object.keys(c);
    return num(`Calculate the relative formula mass (Mr) of ${n}, ${fm}. ${arText(els)}`, MR(c), [els.map(e => `${e}: ${c[e]} × ${AR[e]} = ${f(c[e] * AR[e])}`).join('; '), `Mr = ${f(MR(c))}`]); });
  const pct = calc('mr-pct', 2, () => { const [n, fm, c] = pick(COMP), els = Object.keys(c), e = pick(els), p = round(Number((c[e] * AR[e] / MR(c) * 100).toFixed(6)), 1);
    return num(`Calculate the percentage by mass of ${e} in ${n}, ${fm}, to 1 decimal place. ${arText(els)}`, p,
      [`Mr = ${f(MR(c))}`, `Mass of ${e} = ${c[e]} × ${AR[e]} = ${f(c[e] * AR[e])}`, `${f(c[e] * AR[e])} ÷ ${f(MR(c))} × 100 = ${f(Number((c[e] * AR[e] / MR(c) * 100).toFixed(4)))}…`, `To 1 d.p.: ${f(p)}%`], { marks: 2 }); });
  const EMP = [['Mg', 'O', 1, 1], ['C', 'H', 1, 2], ['C', 'H', 1, 3], ['C', 'H', 1, 4], ['Fe', 'O', 2, 3], ['Cu', 'O', 1, 1], ['Al', 'O', 2, 3], ['Na', 'O', 2, 1], ['C', 'O', 1, 2], ['S', 'O', 1, 3], ['N', 'O', 1, 2], ['Ca', 'Cl', 1, 2], ['N', 'H', 1, 3], ['S', 'O', 1, 2]];
  const fstr = (a, x, b, y) => a + (x > 1 ? sub(x) : '') + b + (y > 1 ? sub(y) : '');
  const emp = calc('mr-emp', 3, () => { const [a, b, x, y] = pick(EMP), k = pick([0.1, 0.2, 0.5, 1, 2]), ma = Number((x * AR[a] * k).toFixed(4)), mb = Number((y * AR[b] * k).toFixed(4)), ans = fstr(a, x, b, y);
    const w = new Set([fstr(a, y, b, x), fstr(a, 1, b, 1), fstr(a, x, b, y + 1), fstr(a, x + 1, b, y), fstr(a, 2 * x, b, 2 * y)]); w.delete(ans);
    return mc(`A compound contains ${f(ma)} g of ${a} and ${f(mb)} g of ${b}. What is its empirical formula? (Ar: ${a} = ${AR[a]}, ${b} = ${AR[b]})`, ans, shuffle([...w]),
      [`Moles of ${a} = ${f(ma)} ÷ ${AR[a]} = ${f(ma / AR[a])}`, `Moles of ${b} = ${f(mb)} ÷ ${AR[b]} = ${f(mb / AR[b])}`, `Divide by the smaller → ${x} : ${y}`, `Empirical formula ${ans}`], { marks: 3 }); });
  const mr = T({ id: 'sc-mr', pmt: ['c1'], title: 'Formula Mass & Empirical Formulae', grade: '3–8', spec: ['C1.43', 'C1.44', 'C1.45', 'C1.46'],
    blurb: 'Relative formula mass, percentage by mass, and finding empirical and molecular formulae.',
    videos: [V('-I2mwJH6MhA', 'Relative formula mass and percentage mass', ['mr-mr', 'mr-pct', 'mr-1'])],
    cards: [['Mr', 'Add up the Ar of every atom.', 'Ca(OH)₂: 40 + 2 × (16 + 1) = 74.'],
      ['% by mass', '% = (Ar × number of atoms) ÷ Mr × 100.'],
      ['Empirical formula', 'Mass ÷ Ar for each element → moles.', 'Divide by the smallest.', 'Simplest whole-number ratio.'],
      ['Molecular formula', 'Mr ÷ Mr of empirical formula = multiplier.'],
      ['Core practical idea: MgO', 'Heat Mg in a crucible, lifting the lid sometimes.', 'Mass of O = final − Mg.']],
    flash: [['Mr of H₂O', '18'], ['Mr of CO₂', '44'], ['Empirical formula', 'Simplest whole-number ratio'], ['Empirical formula of C₂H₄', 'CH₂'], ['% by mass formula', 'Ar × atoms ÷ Mr × 100']],
    gens: [...mrB, mrCalc, pct, emp],
    learn: { read: ['Relative formula mass (Mr) is the sum of the relative atomic masses of all atoms in the formula. For a bracket, multiply everything inside: Ca(OH)₂ = 40 + 2 × (16 + 1) = 74.',
      'Percentage by mass of an element = (Ar × number of those atoms) ÷ Mr × 100.',
      'Empirical formula = simplest whole-number ratio of atoms. Divide each mass by its Ar to get moles, then divide by the smallest number. The molecular formula is a whole-number multiple of it: Mr ÷ empirical Mr.',
      'You can find the empirical formula of magnesium oxide by heating a known mass of magnesium in a crucible and weighing the product.'],
      ex: ['2.4 g Mg reacts with 1.6 g O. Find the empirical formula.', ['Mg: 2.4 ÷ 24 = 0.1 mol', 'O: 1.6 ÷ 16 = 0.1 mol', 'Ratio 1 : 1'], 'MgO'],
      tip: 'Always divide by Ar first. Using the masses directly gives the wrong ratio.' } });

  /* ============ C1.47–1.53 Moles and reacting masses ============ */
  const molB = bank('mol', [
    Q(1, 'What does the law of conservation of mass say?', 'No atoms are lost or made, so total mass stays the same in a reaction', ['Mass always increases in a reaction', 'Mass is lost as heat', 'Gases have no mass'], 'Mass of reactants = mass of products in a closed system.'),
    Q(1, 'What is the Avogadro constant?', '6.02 × 10²³ particles per mole', ['6.02 × 10⁻²³', '1000', '12'], 'One mole of any substance contains 6.02 × 10²³ particles.'),
    Q(2, 'Magnesium burns in an open crucible and the mass goes UP. Why?', 'Oxygen from the air has combined with the magnesium', ['Magnesium atoms have been made', 'Heat has mass', 'The crucible gained mass'], 'In an open system, gases can enter or leave.'),
    Q(2, 'Calcium carbonate is heated in an open tube and the mass goes DOWN. Why?', 'Carbon dioxide gas escapes', ['Calcium atoms are destroyed', 'The tube melts', 'Water is added'], 'CaCO₃ → CaO + CO₂.'),
    Q(2, 'What is a limiting reactant?', 'The reactant that is used up first, so it limits the amount of product', ['The reactant in excess', 'A catalyst', 'The product'], 'The other reactant is in excess.'),
    Q(3, 'Concentration in g/dm³ is calculated by…', 'Mass of solute (g) ÷ volume of solution (dm³)', ['Volume ÷ mass', 'Mass × volume', 'Moles ÷ mass'], '1 dm³ = 1000 cm³.', { m: 1 }),
    Q(3, 'How do you deduce a balanced equation from reacting masses?', 'Convert each mass to moles, then find the simplest whole-number ratio', ['Add all the masses together', 'Divide by the volume', 'Use the mass numbers only'], 'The mole ratio gives the balancing numbers.', { m: 2 })
  ]);
  const molesCalc = calc('mol-mol', 2, () => { const [n, fm, c] = pick(COMP), m = MR(c), k = pick([0.1, 0.2, 0.25, 0.5, 2, 3, 4]), mass = Number((m * k).toFixed(4));
    return num(`How many moles are in ${f(mass)} g of ${n}, ${fm}? (Mr = ${f(m)})`, k, ['Moles = mass ÷ Mr', `${f(mass)} ÷ ${f(m)} = ${f(k)} mol`]); });
  const massCalc = calc('mol-mass', 2, () => { const [n, fm, c] = pick(COMP), m = MR(c), k = pick([0.1, 0.2, 0.25, 0.5, 1.5, 2, 3]);
    return num(`Calculate the mass of ${f(k)} mol of ${n}, ${fm}, in g. (Mr = ${f(m)})`, Number((m * k).toFixed(4)), ['Mass = moles × Mr', `${f(k)} × ${f(m)} = ${f(m * k)} g`]); });
  const conc = calc('mol-conc', 2, () => { const v = pick([50, 100, 200, 250, 500]), c = pick([2, 4, 5, 8, 10, 20, 40]), m = c * v / 1000;
    return num(`${f(m)} g of salt is dissolved to make ${v} cm³ of solution. Calculate the concentration in g/dm³.`, c,
      [`Volume in dm³ = ${v} ÷ 1000 = ${f(v / 1000)} dm³`, 'Concentration = mass ÷ volume', `${f(m)} ÷ ${f(v / 1000)} = ${c} g/dm³`], { marks: 2 }); });
  const RX = [['2Mg + O₂ → 2MgO', 'Mg', 'MgO', 24, 40, 2, 2, 'Mg = 24, O = 16'], ['CaCO₃ → CaO + CO₂', 'CaCO₃', 'CaO', 100, 56, 1, 1, 'Ca = 40, C = 12, O = 16'],
    ['CaCO₃ → CaO + CO₂', 'CaCO₃', 'CO₂', 100, 44, 1, 1, 'Ca = 40, C = 12, O = 16'], ['2H₂ + O₂ → 2H₂O', 'H₂', 'H₂O', 2, 18, 2, 2, 'H = 1, O = 16'],
    ['C + O₂ → CO₂', 'C', 'CO₂', 12, 44, 1, 1, 'C = 12, O = 16'], ['Fe₂O₃ + 3CO → 2Fe + 3CO₂', 'Fe₂O₃', 'Fe', 160, 56, 1, 2, 'Fe = 56, C = 12, O = 16'],
    ['2Na + Cl₂ → 2NaCl', 'Na', 'NaCl', 23, 58.5, 2, 2, 'Na = 23, Cl = 35.5'], ['CuCO₃ → CuO + CO₂', 'CuCO₃', 'CuO', 123.5, 79.5, 1, 1, 'Cu = 63.5, C = 12, O = 16'],
    ['2Al₂O₃ → 4Al + 3O₂', 'Al₂O₃', 'Al', 102, 27, 2, 4, 'Al = 27, O = 16'], ['Mg + 2HCl → MgCl₂ + H₂', 'Mg', 'MgCl₂', 24, 95, 1, 1, 'Mg = 24, H = 1, Cl = 35.5']];
  const react = calc('mol-react', 3, () => { const [eq, a, b, ma, mb, ca, cb, ar] = pick(RX), k = pick([0.05, 0.1, 0.2, 0.25, 0.5, 1, 2]), massA = Number((ma * k).toFixed(4)), ans = Number((k * cb / ca * mb).toFixed(4));
    return num(`${eq}. Calculate the mass of ${b} made from ${f(massA)} g of ${a}, in g. (Ar: ${ar})`, ans,
      [`Mr of ${a} = ${f(ma)}; Mr of ${b} = ${f(mb)}`, `Moles of ${a} = ${f(massA)} ÷ ${f(ma)} = ${f(k)}`, `Ratio ${a} : ${b} = ${ca} : ${cb}, so moles of ${b} = ${f(k * cb / ca)}`, `Mass = ${f(k * cb / ca)} × ${f(mb)} = ${f(ans)} g`], { marks: 3 }); });
  const avo = calc('mol-avo', 3, () => { const k = pick([0.5, 2, 3, 4, 5, 1.5, 2.5]), x = Number((6.02 * k).toFixed(4));
    let coef = x, p = 23; while (coef >= 10) { coef = Number((coef / 10).toFixed(6)); p++; }
    return num(`How many molecules are in ${f(k)} mol of water? Give your answer as a × 10${sup(p)}, and enter a. (Avogadro constant = 6.02 × 10²³)`, coef,
      ['Particles = moles × 6.02 × 10²³', `${f(k)} × 6.02 = ${f(x)}`, `${f(x)} × 10²³ = ${f(coef)} × 10${sup(p)}`], { marks: 2 }); });
  const moles = T({ id: 'sc-moles', pmt: ['c1'], title: 'Moles, Masses & Concentration', grade: '4–9', spec: ['C1.47', 'C1.48', 'C1.49', 'C1.50', 'C1.51', 'C1.52', 'C1.53'],
    blurb: 'Conservation of mass, moles, reacting masses, limiting reactants and concentration.',
    videos: [V('kBlmEfS_P00', 'Moles and mass', ['mol-mol', 'mol-mass', 'mol-1']), V('YZi5DnMX0XM', 'Conservation of mass', ['mol-1', 'mol-2']), V('LTnhZvyOvFU', 'Limiting reactants', ['mol-2', 'mol-react']), V('rluAIfmi7x8', 'Concentration in g/dm³', ['mol-conc'])],
    cards: [['Conservation of mass', 'Closed system: mass stays the same.', 'Open system: gas can escape or be gained.'],
      ['The mole', '1 mol = 6.02 × 10²³ particles.', 'Moles = mass ÷ Mr.'],
      ['Reacting masses', '1) Mass → moles.', '2) Use the equation ratio.', '3) Moles → mass.'],
      ['Limiting reactant', 'Used up first; controls how much product forms.'],
      ['Concentration', 'g/dm³ = mass (g) ÷ volume (dm³).', 'cm³ → dm³: ÷ 1000.']],
    flash: [['Moles =', 'Mass ÷ Mr'], ['Avogadro constant', '6.02 × 10²³'], ['1 dm³ =', '1000 cm³'], ['Limiting reactant', 'Reactant used up first'], ['Why mass falls when CaCO₃ is heated', 'CO₂ escapes']],
    gens: [...molB, molesCalc, massCalc, conc, react, avo],
    learn: { read: ['Mass is conserved in reactions: atoms are rearranged, not made or destroyed. In an open container the mass can seem to change because a gas escapes or is taken in from the air.',
      'One mole contains 6.02 × 10²³ particles (the Avogadro constant). Moles = mass ÷ Mr.',
      'Reacting masses: change the mass you know into moles, use the balanced equation ratio, then change moles back into mass. The limiting reactant is the one that runs out first.',
      'Concentration (g/dm³) = mass of solute ÷ volume in dm³. Divide cm³ by 1000 to get dm³.'],
      ex: ['2Mg + O₂ → 2MgO. What mass of MgO comes from 12 g Mg? (Mg = 24, O = 16)', ['Moles Mg = 12 ÷ 24 = 0.5', 'Ratio 2 : 2, so 0.5 mol MgO', 'Mass = 0.5 × 40'], '20 g'],
      tip: 'Write "moles = mass ÷ Mr" at the start of every calculation. It earns method marks.' } });

  /* ============ C2.1–2.12 States of matter and mixtures ============ */
  const stB = bank('st', [
    Q(1, 'In which state are particles closest together and only vibrate?', 'Solid', ['Liquid', 'Gas', 'Plasma'], 'Solid: regular, touching, vibrate in place.'),
    Q(1, 'What is the change from gas to liquid called?', 'Condensing', ['Evaporating', 'Melting', 'Subliming'], 'State changes are physical changes and can be reversed.'),
    Q(1, 'Which method separates an insoluble solid from a liquid?', 'Filtration', ['Crystallisation', 'Distillation', 'Chromatography'], 'E.g. sand from water.'),
    Q(1, 'What does "pure" mean in chemistry?', 'A single element or compound, not mixed with anything else', ['Natural, with nothing added', 'Clean and safe to drink', 'Made in a factory'], 'Pure water contains only H₂O molecules.'),
    Q(2, 'How can you tell from melting point data that a substance is pure?', 'It melts at one sharp temperature', ['It melts over a range of temperatures', 'It never melts', 'It melts below 0 °C'], 'Mixtures melt over a range.'),
    Q(2, 'Which method gets salt crystals from salt water?', 'Crystallisation', ['Filtration', 'Fractional distillation', 'Chromatography'], 'Evaporate some water, then leave it to cool and crystallise.'),
    Q(2, 'Which method separates a mixture of liquids with different boiling points?', 'Fractional distillation', ['Filtration', 'Crystallisation', 'Simple distillation'], 'E.g. ethanol and water, or crude oil.'),
    Q(2, 'What is a state symbol for a substance dissolved in water?', '(aq)', ['(s)', '(l)', '(g)'], '(s) solid, (l) liquid, (g) gas, (aq) aqueous.'),
    Q(3, 'In paper chromatography, why is the start line drawn in pencil?', 'Pencil does not dissolve in the solvent and run up the paper', ['Pencil is easier to rub out', 'Ink would make the paper wet', 'Pencil reacts with the solvent'], 'The start line must stay above the solvent level too.', { m: 1 }),
    Q(3, 'In the ink core practical, what are the two methods used?', 'Simple distillation to collect the solvent, and chromatography to separate the dyes', ['Filtration and crystallisation', 'Electrolysis and titration', 'Fractional distillation and filtration'], 'Core practical 2.11.', { m: 2 }),
    Q(3, 'Why must water used for chemical analysis be deionised or distilled?', 'It must not contain dissolved salts that could affect the results', ['Tap water is too cold', 'Tap water is acidic', 'Distilled water reacts faster'], 'Potable water is safe to drink but still contains dissolved substances.', { m: 1 }),
    Q(3, 'How is potable water made from fresh water in the UK?', 'Sedimentation, filtration, then chlorination', ['Distillation, then adding salt', 'Electrolysis', 'Boiling then freezing'], 'Chlorine kills microbes. Sea water can be distilled (desalinated).', { m: 2 })
  ]);
  const rf = calc('st-rf', 2, () => { const s = pick([5, 6, 8, 10, 12.5]), r = pick([0.2, 0.25, 0.4, 0.5, 0.6, 0.75, 0.8]), d = Number((s * r).toFixed(3));
    return num(`In a chromatogram, a spot moved ${f(d)} cm and the solvent front moved ${f(s)} cm. Calculate the Rf value.`, r, ['Rf = distance moved by spot ÷ distance moved by solvent', `${f(d)} ÷ ${f(s)} = ${f(r)}`]); });
  const STATE = [['Ethanol', -114, 78], ['Oxygen', -218, -183], ['Mercury', -39, 357], ['Bromine', -7, 59], ['Iron', 1538, 2862], ['Sodium chloride', 801, 1413], ['Water', 0, 100], ['Sulfur', 115, 445]];
  const statep = calc('st-state', 3, () => { const [n, mp, bp] = pick(STATE), t = pick([-200, -50, 25, 100, 500, 1000]); if (t === mp || t === bp) return statep.make();
    const ans = t < mp ? 'Solid' : t < bp ? 'Liquid' : 'Gas';
    return mc(`${n} melts at ${mp} °C and boils at ${bp} °C. What state is it in at ${t} °C?`, ans, ['Solid', 'Liquid', 'Gas', 'Aqueous'].filter(x => x !== ans),
      [`Below ${mp} °C: solid. Between ${mp} and ${bp} °C: liquid. Above ${bp} °C: gas.`, `${t} °C → ${ans.toLowerCase()}`], { marks: 1 }); });
  const states = T({ id: 'sc-states', pmt: ['c2'], title: 'States of Matter & Separating Mixtures', grade: '2–7', spec: ['C2.1', 'C2.2', 'C2.3', 'C2.4', 'C2.5', 'C2.6', 'C2.7', 'C2.8', 'C2.9', 'C2.10', 'C2.11', 'C2.12'],
    blurb: 'Particle model, purity, separation methods, chromatography and potable water.',
    videos: [V('hkBrw2fG75U', 'States of matter', ['st-1', 'st-state']), V('29Rd-Lly-fw', 'Filtration and crystallisation', ['st-1', 'st-2']), V('wFZrm7CAg0M', 'Simple and fractional distillation', ['st-2', 'st-3']), V('TdJ57SQ6GAQ', 'Paper chromatography', ['st-rf', 'st-3']), V('td8WR_FOQc0', 'Potable water', ['st-3'])],
    cards: [['States', 'Solid: fixed, vibrate.', 'Liquid: touching, move past each other.', 'Gas: far apart, fast, random.'],
      ['Changes of state', 'Melting, freezing, evaporating, condensing, subliming.', 'Physical changes — reversible.'],
      ['Purity', 'Pure: one substance, sharp melting point.', 'Mixture: melts over a range.'],
      ['Separating', 'Filtration: insoluble solid.', 'Crystallisation: soluble solid.', 'Simple distillation: solvent from solution.', 'Fractional distillation: liquids.', 'Chromatography: dyes.'],
      ['Chromatography', 'Pencil start line above solvent.', 'Rf = spot distance ÷ solvent distance.', 'Pure substance = one spot.'],
      ['Water', 'Potable: sedimentation, filtration, chlorination.', 'Sea water: distillation.', 'Analysis needs deionised water.']],
    flash: [['Rf formula', 'Spot distance ÷ solvent front distance'], ['Pure substance melting', 'Sharp, single temperature'], ['Separate sand and water', 'Filtration'], ['Separate ethanol and water', 'Fractional distillation'], ['(aq) means', 'Dissolved in water'], ['Why chlorinate water?', 'To kill microbes']],
    gens: [...stB, rf, statep],
    learn: { read: ['In solids particles vibrate in fixed positions; in liquids they touch but move past each other; in gases they are far apart and move fast. Melting, boiling, condensing and freezing are physical changes. If you know the melting and boiling points you can predict the state at any temperature.',
      'A pure substance is a single element or compound — it melts at one sharp temperature. Mixtures melt over a range.',
      'Separation: filtration (insoluble solid), crystallisation (soluble solid from solution), simple distillation (solvent from a solution), fractional distillation (liquids with different boiling points), and paper chromatography (dyes). Rf = distance moved by spot ÷ distance moved by solvent.',
      'Potable water is made by sedimentation, filtration and chlorination, or by distilling sea water. Water for chemical analysis must be deionised so no dissolved salts interfere.'],
      ex: ['A spot moves 3 cm; the solvent front moves 7.5 cm. Find Rf.', ['Rf = spot ÷ solvent', '3 ÷ 7.5'], '0.4'],
      tip: 'Rf is always between 0 and 1 and has no units.' } });

  register('s7', [mr, moles, states]);

  /* ============ C3.1–3.14 Acids ============ */
  const acB = bank('ac', [
    Q(1, 'What ions do acids produce in water?', 'Hydrogen ions, H⁺', ['Hydroxide ions, OH⁻', 'Chloride ions, Cl⁻', 'Sodium ions, Na⁺'], 'Alkalis produce hydroxide ions, OH⁻.'),
    Q(1, 'What is the pH of a neutral solution?', '7', ['0', '1', '14'], 'Below 7 is acidic, above 7 is alkaline.'),
    Q(1, 'What colour is phenolphthalein in an alkali?', 'Pink', ['Colourless', 'Red', 'Yellow'], 'Colourless in acid. Methyl orange: red in acid, yellow in alkali. Litmus: red in acid, blue in alkali.'),
    Q(1, 'Acid + metal →', 'Salt + hydrogen', ['Salt + water', 'Salt + water + carbon dioxide', 'Metal oxide + water'], 'E.g. magnesium + hydrochloric acid → magnesium chloride + hydrogen.'),
    Q(2, 'Acid + metal carbonate →', 'Salt + water + carbon dioxide', ['Salt + hydrogen', 'Salt + water only', 'Metal + carbon dioxide'], 'You see fizzing.'),
    Q(2, 'What is the test for hydrogen?', 'A lit splint gives a squeaky pop', ['Limewater turns milky', 'A glowing splint relights', 'Damp litmus is bleached'], 'Hydrogen burns with oxygen.'),
    Q(2, 'What is the test for carbon dioxide?', 'Bubble it through limewater — it turns milky (cloudy)', ['Lit splint pops', 'Glowing splint relights', 'Damp blue litmus turns red then bleaches'], 'Limewater is calcium hydroxide solution.'),
    Q(2, 'What is a base?', 'A substance that reacts with an acid to form a salt and water only', ['Any substance with pH 7', 'A substance that makes hydrogen', 'A soluble acid'], 'Alkalis are bases that dissolve in water.'),
    Q(2, 'What is the ionic equation for neutralisation?', 'H⁺ + OH⁻ → H₂O', ['H₂ + O → H₂O', 'Na⁺ + Cl⁻ → NaCl', 'H⁺ + Cl⁻ → HCl'], 'Acid + alkali → salt + water.'),
    Q(3, 'What is the difference between a STRONG and a WEAK acid?', 'A strong acid is fully dissociated (ionised) in water; a weak acid is only partly dissociated', ['A strong acid is more concentrated', 'A weak acid has more water in it', 'A strong acid has a higher pH'], 'Strength ≠ concentration.', { m: 2 }),
    Q(3, 'What does "concentrated" mean for an acid?', 'A lot of acid dissolved in a given volume of water', ['The acid is fully ionised', 'The acid is weak', 'The acid has a high pH'], 'Dilute = a small amount of acid in the same volume.', { m: 1 }),
    Q(3, 'In core practical 3.6, calcium hydroxide is added to hydrochloric acid a little at a time. What happens to the pH?', 'It rises from about 1 towards 7, then above 7 when the base is in excess', ['It falls from 7 to 1', 'It stays the same', 'It jumps straight to 14'], 'Measure pH with a pH meter or universal indicator after each addition.', { m: 2 })
  ]);
  const phCalc = calc('ac-ph', 3, () => { const p1 = ri(1, 6), dp = pick([1, 2, 3]), dir = pick([1, -1]), p2 = p1 + dir * dp; if (p2 < 0 || p2 > 7) return phCalc.make();
    const fac = 10 ** dp, word = dir < 0 ? 'increases' : 'decreases';
    return num(`The pH of an acid changes from ${p1} to ${p2}. By what factor does the concentration of H⁺ ions change? (Enter the factor, e.g. 10.)`, fac,
      [`Each pH unit = a factor of 10 in H⁺ concentration.`, `Change of ${dp} pH unit${dp > 1 ? 's' : ''} → 10^${dp} = ${f(fac)}`, `Lower pH = more H⁺, so H⁺ ${word} ${f(fac)} times.`], { marks: 2 }); });
  const acids = T({ id: 'sc-acids', pmt: ['c3'], title: 'Acids, Alkalis & Neutralisation', grade: '2–8', spec: ['C3.1', 'C3.2', 'C3.3', 'C3.4', 'C3.5', 'C3.6', 'C3.7', 'C3.8', 'C3.9', 'C3.10', 'C3.11', 'C3.12', 'C3.13', 'C3.14'],
    blurb: 'pH, indicators, strong and weak acids, reactions of acids and gas tests.',
    videos: [V('Yrf3Z_TQu_k', 'Acids and bases', ['ac-1', 'ac-2']), V('FOgZgMBbnXM', 'Strong and weak acids', ['ac-3', 'ac-ph']), V('vcxlISVJ6Os', 'Reactions of acids', ['ac-1', 'ac-2']), V('QH-7X5STCO4', 'Testing for gases', ['ac-2'])],
    cards: [['Acids and alkalis', 'Acid: H⁺ ions, pH < 7.', 'Alkali: OH⁻ ions, pH > 7.', 'More H⁺ → lower pH. Each pH unit = × 10.'],
      ['Indicators', 'Litmus: red (acid), blue (alkali).', 'Methyl orange: red / yellow.', 'Phenolphthalein: colourless / pink.'],
      ['Strong vs concentrated', 'Strong: fully dissociated. Weak: partly.', 'Concentrated: lots of acid per volume.'],
      ['Reactions of acids', 'Metal → salt + hydrogen.', 'Metal oxide / hydroxide → salt + water.', 'Carbonate → salt + water + CO₂.'],
      ['Gas tests', 'H₂: squeaky pop.', 'CO₂: limewater milky.'],
      ['Neutralisation', 'Acid + base → salt + water.', 'H⁺ + OH⁻ → H₂O.']],
    flash: [['Acid ion', 'H⁺'], ['Alkali ion', 'OH⁻'], ['Base', 'Reacts with acid to give salt + water only'], ['Test for CO₂', 'Limewater turns milky'], ['Strong acid', 'Fully dissociated'], ['pH falls by 2 → H⁺…', 'Increases 100 times']],
    gens: [...acB, phCalc],
    learn: { read: ['Acids release H⁺ ions in water (pH below 7); alkalis release OH⁻ ions (pH above 7). The more H⁺, the lower the pH. Each fall of 1 pH unit means 10 times more H⁺.',
      'Indicators: litmus (red in acid, blue in alkali), methyl orange (red/yellow), phenolphthalein (colourless/pink). Strong acids are fully dissociated, weak acids partly. Concentrated means lots of acid per volume — that\'s a different idea.',
      'A base reacts with an acid to make a salt and water only; an alkali is a soluble base. Acid + metal → salt + hydrogen; + metal oxide or hydroxide → salt + water; + carbonate → salt + water + carbon dioxide. Neutralisation: H⁺ + OH⁻ → H₂O.',
      'Tests: hydrogen gives a squeaky pop with a lit splint; carbon dioxide turns limewater milky. Core practical: add calcium hydroxide to dilute HCl bit by bit and record the pH.'],
      ex: ['pH goes from 3 to 1. How does the H⁺ concentration change?', ['Change of 2 pH units.', '10² = 100', 'Lower pH → more H⁺'], '100 times more H⁺'],
      tip: '"Strong" and "concentrated" mean different things. Examiners love this trap.' } });

  /* ============ C3.15–3.21 Making salts ============ */
  const saltB = bank('salt', [
    Q(1, 'Which salt is made from sulfuric acid?', 'A sulfate', ['A chloride', 'A nitrate', 'A carbonate'], 'Hydrochloric → chlorides; nitric → nitrates; sulfuric → sulfates.'),
    Q(1, 'Which of these is insoluble in water?', 'Silver chloride', ['Sodium chloride', 'Potassium nitrate', 'Copper sulfate'], 'Chlorides are soluble except silver and lead chloride.'),
    Q(2, 'Which group of salts is ALWAYS soluble?', 'All nitrates', ['All carbonates', 'All hydroxides', 'All chlorides'], 'All common sodium, potassium and ammonium salts are soluble too.'),
    Q(2, 'Which sulfates are insoluble?', 'Lead, barium and calcium sulfate', ['Sodium and potassium sulfate', 'Copper and zinc sulfate', 'All sulfates'], 'Other common sulfates are soluble.'),
    Q(2, 'To make a soluble salt from an insoluble base, why do you add the base in excess?', 'To make sure all the acid has reacted', ['To speed up the reaction', 'To make the salt insoluble', 'To produce hydrogen'], 'Then filter off the unreacted base.'),
    Q(2, 'How do you make a soluble salt from an acid and an ALKALI?', 'Titration to find exact volumes, then mix and crystallise', ['Add excess alkali and filter', 'Mix and filter the precipitate', 'Electrolysis'], 'There is no solid to filter, so the amounts must be exact.'),
    Q(3, 'Copper sulfate core practical: what are the steps in order?', 'Warm acid, add CuO until in excess, filter, heat to evaporate some water, leave to crystallise', ['Mix, filter, electrolyse, dry', 'Add CuO to cold water, then acid, then boil dry', 'Titrate, then filter the crystals'], 'Heating to dryness would give a powder, not crystals.', { m: 3 }),
    Q(3, 'Sodium carbonate solution is added to calcium chloride solution. What forms?', 'A precipitate of calcium carbonate', ['No reaction — both stay dissolved', 'A precipitate of sodium chloride', 'Hydrogen gas'], 'Carbonates are insoluble (except sodium, potassium, ammonium).', { m: 1 }),
    Q(3, 'How do you get a pure, dry sample of an insoluble salt?', 'Mix two solutions, filter, wash the solid with distilled water, then dry it', ['Evaporate the mixture to dryness', 'Crystallise from the filtrate', 'Use electrolysis'], 'Washing removes soluble impurities.', { m: 2 })
  ]);
  const SOL = [['sodium chloride', true], ['potassium carbonate', true], ['ammonium sulfate', true], ['lead nitrate', true], ['copper nitrate', true], ['silver chloride', false], ['lead chloride', false],
    ['barium sulfate', false], ['calcium sulfate', false], ['lead sulfate', false], ['copper carbonate', false], ['calcium carbonate', false], ['iron hydroxide', false], ['magnesium hydroxide', false],
    ['copper sulfate', true], ['zinc chloride', true], ['sodium hydroxide', true], ['potassium hydroxide', true], ['zinc sulfate', true], ['magnesium chloride', true]];
  const solQ = calc('salt-sol', 2, () => { const [n, s] = pick(SOL), ans = s ? 'Soluble' : 'Insoluble';
    return mc(`Using the solubility rules, is ${n} soluble or insoluble in water?`, ans, [s ? 'Insoluble' : 'Soluble', 'Only soluble when heated', 'Reacts with water to form hydrogen'],
      ['Soluble: all sodium, potassium, ammonium salts; all nitrates; most chlorides (not silver, lead); most sulfates (not lead, barium, calcium).', 'Insoluble: most carbonates and hydroxides (not sodium, potassium, ammonium).', `${n}: ${ans.toLowerCase()}`]); });
  const salts = T({ id: 'sc-salts', pmt: ['c3'], title: 'Making Salts & Solubility', grade: '3–8', spec: ['C3.15', 'C3.16', 'C3.17', 'C3.18', 'C3.19', 'C3.20', 'C3.21'],
    blurb: 'Soluble salts from bases and alkalis, the copper sulfate core practical and precipitates.',
    videos: [V('vcxlISVJ6Os', 'Neutralisation and reactions of acids', ['salt-1', 'salt-2'])],
    cards: [['Naming salts', 'Hydrochloric acid → chloride.', 'Sulfuric acid → sulfate.', 'Nitric acid → nitrate.'],
      ['Solubility rules', 'Soluble: all Na⁺, K⁺, NH₄⁺ salts; all nitrates.', 'Chlorides soluble except Ag, Pb.', 'Sulfates soluble except Pb, Ba, Ca.', 'Carbonates, hydroxides insoluble except Na⁺, K⁺, NH₄⁺.'],
      ['Soluble salt (insoluble base)', 'Excess base + acid, filter, evaporate, crystallise.', 'Core practical 3.17: CuO + H₂SO₄ → CuSO₄.'],
      ['Soluble salt (alkali)', 'Titration for exact volumes, then crystallise.'],
      ['Insoluble salt', 'Mix two solutions → precipitate.', 'Filter, wash with distilled water, dry.']],
    flash: [['Always-soluble salts', 'Nitrates; Na, K and ammonium salts'], ['Insoluble chlorides', 'Silver, lead'], ['Insoluble sulfates', 'Lead, barium, calcium'], ['Why excess base?', 'All the acid reacts'], ['Acid + alkali salt method', 'Titration']],
    gens: [...saltB, solQ],
    learn: { read: ['Salts are named after the metal and the acid: hydrochloric → chlorides, sulfuric → sulfates, nitric → nitrates.',
      'To make a soluble salt from an insoluble base (e.g. copper oxide): warm the acid, add the base until no more reacts (excess), filter off the extra base, evaporate some water, then leave to crystallise. With an alkali, use a titration to find exactly how much is needed, then repeat without indicator and crystallise.',
      'Solubility rules: all sodium, potassium and ammonium salts and all nitrates are soluble. Chlorides are soluble except silver and lead. Sulfates are soluble except lead, barium and calcium. Carbonates and hydroxides are insoluble except sodium, potassium and ammonium.',
      'An insoluble salt is made by mixing two solutions to form a precipitate, then filtering, washing with distilled water and drying.'],
      ex: ['Will mixing silver nitrate and sodium chloride solutions give a precipitate?', ['Products: silver chloride + sodium nitrate.', 'Silver chloride is insoluble.'], 'Yes — silver chloride (white)'],
      tip: 'Don\'t heat crystals to dryness in the core practical — leave the solution to crystallise slowly.' } });

  /* ============ C3.22–3.31 Electrolysis ============ */
  const elB = bank('el', [
    Q(1, 'What is an electrolyte?', 'An ionic compound that is molten or dissolved in water', ['A metal wire', 'A solid ionic compound', 'A covalent liquid'], 'The ions must be free to move.'),
    Q(1, 'Which electrode is the cathode?', 'The negative electrode', ['The positive electrode', 'The electrode made of copper', 'The electrode where oxygen forms'], 'Positive ions (cations) go to the cathode.'),
    Q(1, 'In molten lead bromide, what forms at the cathode?', 'Lead', ['Bromine', 'Hydrogen', 'Oxygen'], 'Molten binary compound: metal at the cathode, non-metal at the anode.'),
    Q(2, 'Why does electrolysis need direct current (d.c.)?', 'So one electrode stays negative and the other positive', ['To heat the electrolyte', 'Because a.c. is too dangerous', 'To make the ions neutral'], 'Ions must keep moving in one direction.'),
    Q(2, 'During electrolysis of sodium chloride solution, what forms at the cathode?', 'Hydrogen', ['Sodium', 'Chlorine', 'Oxygen'], 'Sodium is more reactive than hydrogen, so H₂ forms instead.'),
    Q(2, 'During electrolysis of sodium sulfate solution, what forms at the anode?', 'Oxygen', ['Sulfur', 'Hydrogen', 'Sodium'], 'No halide ions, so OH⁻ from water is discharged as oxygen.'),
    Q(2, 'What does OIL RIG stand for?', 'Oxidation Is Loss (of electrons), Reduction Is Gain', ['Oxygen Is Lost, Reduction Is Gained', 'Oxidation Is Light, Reduction Is Gas', 'Only Ions Leave, Reactions Involve Gas'], 'Reduction happens at the cathode; oxidation at the anode.'),
    Q(3, 'Which half equation happens at the cathode when copper sulfate solution is electrolysed?', 'Cu²⁺ + 2e⁻ → Cu', ['Cu → Cu²⁺ + 2e⁻', '2Cl⁻ → Cl₂ + 2e⁻', '4OH⁻ → O₂ + 2H₂O + 4e⁻'], 'Copper ions gain electrons: reduction.', { m: 1 }),
    Q(3, 'Which half equation happens at the anode in molten sodium chloride?', '2Cl⁻ → Cl₂ + 2e⁻', ['Na⁺ + e⁻ → Na', 'Cl₂ + 2e⁻ → 2Cl⁻', '2H⁺ + 2e⁻ → H₂'], 'Chloride ions lose electrons: oxidation.', { m: 1 }),
    Q(3, 'Copper sulfate is electrolysed with COPPER electrodes. What happens to the electrodes?', 'The anode loses mass and the cathode gains mass', ['Both gain mass', 'The anode gains mass and the cathode loses mass', 'Neither changes'], 'Copper dissolves from the anode and is deposited on the cathode — used to purify copper.', { m: 2 }),
    Q(3, 'In core practical 3.31, why are the electrodes washed and dried before reweighing?', 'So the mass measured is only copper, not leftover solution', ['To make them react faster', 'To remove the copper', 'To stop them rusting'], 'Rinse with distilled water and dry with propanone or gentle heat.', { m: 1 })
  ]);
  const AQ = [['copper chloride', 'Copper', 'Chlorine'], ['sodium chloride', 'Hydrogen', 'Chlorine'], ['sodium sulfate', 'Hydrogen', 'Oxygen'], ['copper sulfate', 'Copper', 'Oxygen'], ['potassium bromide', 'Hydrogen', 'Bromine'], ['dilute sulfuric acid', 'Hydrogen', 'Oxygen'], ['potassium nitrate', 'Hydrogen', 'Oxygen']];
  const elProd = calc('el-prod', 3, () => { const [n, cat, an] = pick(AQ), which = pick(['cathode', 'anode']), ans = which === 'cathode' ? cat : an;
    const opts = ['Hydrogen', 'Oxygen', 'Chlorine', 'Copper', 'Bromine', 'Sodium', 'Potassium', 'Zinc', 'Sulfur'].filter(x => x !== ans);
    return mc(`A solution of ${n} is electrolysed with inert electrodes. What is produced at the ${which}?`, ans, shuffle(opts),
      [which === 'cathode' ? 'Cathode: the metal forms only if it is less reactive than hydrogen; otherwise hydrogen forms.' : 'Anode: a halogen forms if halide ions are present; otherwise oxygen forms.', `So: ${ans.toLowerCase()}`], { marks: 1 }); });
  const electro = T({ id: 'sc-electro', pmt: ['c3'], title: 'Electrolysis', grade: '3–9', spec: ['C3.22', 'C3.23', 'C3.24', 'C3.25', 'C3.26', 'C3.27', 'C3.28', 'C3.29', 'C3.30', 'C3.31'],
    blurb: 'Molten and aqueous electrolysis, half equations, OIL RIG and purifying copper.',
    videos: [V('RAEm-kJ_QkU', 'Electrolysis 1: molten compounds', ['el-1', 'el-2']), V('me19WmGg8Dw', 'Electrolysis 3: aqueous solutions', ['el-2', 'el-prod', 'el-3'])],
    cards: [['Basics', 'Electrolyte: molten or dissolved ionic compound.', 'd.c. supply.', 'Cations → cathode (−). Anions → anode (+).'],
      ['Molten', 'Metal at cathode, non-metal at anode.', 'E.g. PbBr₂ → lead + bromine.'],
      ['Aqueous (inert electrodes)', 'Cathode: metal if less reactive than H, else hydrogen.', 'Anode: halogen if halide present, else oxygen.'],
      ['Half equations', 'Cathode: Cu²⁺ + 2e⁻ → Cu (reduction).', 'Anode: 2Cl⁻ → Cl₂ + 2e⁻ (oxidation).', 'OIL RIG.'],
      ['Copper electrodes', 'Anode loses copper; cathode gains copper.', 'Purifies copper. Core practical 3.31.']],
    flash: [['Cathode', 'Negative electrode — reduction'], ['Anode', 'Positive electrode — oxidation'], ['OIL RIG', 'Oxidation Is Loss, Reduction Is Gain (of electrons)'], ['NaCl(aq) cathode product', 'Hydrogen'], ['CuSO₄(aq) anode product (inert)', 'Oxygen'], ['Copper anode in CuSO₄', 'Loses mass']],
    gens: [...elB, elProd],
    learn: { read: ['Electrolysis uses direct current to break down an electrolyte — an ionic compound that is molten or dissolved. Positive ions (cations) move to the negative cathode; negative ions (anions) move to the positive anode.',
      'Molten binary compounds give the metal at the cathode and the non-metal at the anode. In solutions there are also H⁺ and OH⁻ ions from water. At the cathode, the metal forms only if it is less reactive than hydrogen; otherwise hydrogen forms. At the anode, a halogen forms if there are halide ions; otherwise oxygen forms.',
      'Half equations: at the cathode ions gain electrons (reduction), e.g. Cu²⁺ + 2e⁻ → Cu. At the anode ions lose electrons (oxidation), e.g. 2Cl⁻ → Cl₂ + 2e⁻. OIL RIG.',
      'With copper electrodes in copper sulfate, the anode dissolves and pure copper builds up on the cathode — this purifies copper. Core practical: weigh the electrodes before and after.'],
      ex: ['What forms at each electrode when potassium bromide solution is electrolysed?', ['Cathode: potassium is more reactive than hydrogen → hydrogen.', 'Anode: bromide ions present → bromine.'], 'Hydrogen (cathode), bromine (anode)'],
      tip: 'PANIC: Positive Anode, Negative Is Cathode.' } });

  register('s7', [acids, salts, electro]);
})();
