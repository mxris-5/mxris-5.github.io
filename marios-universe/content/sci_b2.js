/* Atomos — Biology Paper 1, Regions 2–3: Genetics (Topic 3), Natural selection & GM (Topic 4), Health & disease (Topic 5). */
(function () {
  const { V, Q, bank, calc, ids, f, T, register, ri, pick, mc, num, shuffle, round } = window.SCQ;

  /* ============ B3.3–3.6 Meiosis and DNA ============ */
  const dnaB = bank('dna', [
    Q(1, 'What does meiosis produce?', 'Four genetically different haploid gametes', ['Two genetically identical diploid cells', 'Four genetically identical diploid cells', 'One haploid egg cell'], 'Meiosis makes sex cells with half the chromosome number, all different.'),
    Q(1, 'What is a gene?', 'A section of DNA that codes for a specific protein', ['The entire DNA of an organism', 'A type of cell division', 'A pair of chromosomes'], 'Genes are found on chromosomes and code for proteins.'),
    Q(1, 'What is a genome?', 'The entire DNA of an organism', ['A single gene', 'One chromosome', 'A type of protein'], 'Genome = all of the organism\'s genetic material.'),
    Q(2, 'What shape is a DNA molecule?', 'A double helix', ['A single straight strand', 'A ring', 'A triple helix'], 'Two strands twisted together.'),
    Q(2, 'Which bases pair together in DNA?', 'A with T, and C with G', ['A with C, and T with G', 'A with G, and C with T', 'A with A, and T with T'], 'Complementary base pairs: A–T and C–G.'),
    Q(2, 'What holds the two strands of DNA together?', 'Weak hydrogen bonds between complementary bases', ['Strong covalent bonds between sugars', 'Ionic bonds between phosphates', 'Peptide bonds'], 'The hydrogen bonds are weak, so the strands can separate when DNA is copied.'),
    Q(2, 'Why are gametes haploid?', 'So the zygote has the normal (diploid) number when two gametes fuse', ['So they can divide by mitosis', 'So they are genetically identical', 'So they are bigger'], 'Haploid + haploid = diploid at fertilisation.'),
    Q(3, 'What is a DNA nucleotide made of?', 'A sugar, a phosphate group and a base', ['An amino acid, a sugar and a base', 'Glucose, oxygen and a base', 'A phosphate, a fatty acid and glycerol'], 'DNA is a polymer of many nucleotides.', { m: 1 }),
    Q(3, 'In DNA extraction from fruit, why is detergent added?', 'To break down the cell and nuclear membranes', ['To make the DNA visible as white strands', 'To kill bacteria on the fruit', 'To digest the DNA'], 'Detergent breaks membranes, releasing DNA. Salt makes the DNA clump together.', { m: 1 }),
    Q(3, 'In DNA extraction, what does ice-cold ethanol do?', 'Makes the DNA come out of solution so it can be seen', ['Breaks down the cell walls', 'Speeds up the enzymes', 'Dissolves the DNA'], 'DNA is not soluble in cold ethanol, so it precipitates as white strands.', { m: 1 })
  ]);
  const dna = T({ id: 'sc-dna', pmt: ['b3'], title: 'Meiosis & DNA', grade: '2–6', spec: ['B3.3', 'B3.4', 'B3.5', 'B3.6'],
    blurb: 'Gametes, the double helix, genes vs genomes and extracting DNA from fruit.',
    videos: [V('nRAwve3OVp4', 'Meiosis', ['dna-1', 'dna-2']), V('T6_wKPAbf2k', 'What is DNA?', ['dna-2', 'dna-3']), V('fy2F8yFxqOI', 'Chromosomes and genome', ['dna-1'])],
    cards: [['Meiosis', 'Makes gametes (sex cells).', '4 cells, haploid, genetically different.'],
      ['DNA', 'Polymer of nucleotides (sugar + phosphate + base).', 'Double helix.', 'A–T and C–G joined by weak hydrogen bonds.'],
      ['Gene vs genome', 'Gene: section of DNA coding for one protein.', 'Genome: all the DNA of an organism.'],
      ['Extracting DNA (fruit)', 'Mash → detergent + salt → filter.', 'Add ice-cold ethanol.', 'DNA appears as white strands.']],
    flash: [['Meiosis makes', '4 genetically different haploid gametes'], ['Base pairs', 'A–T, C–G'], ['Gene', 'Section of DNA coding for a protein'], ['Genome', 'All of an organism\'s DNA'],
      ['Detergent in DNA extraction', 'Breaks membranes'], ['Cold ethanol in DNA extraction', 'Makes DNA precipitate']],
    gens: [...dnaB],
    learn: { read: ['Meiosis makes gametes. One diploid cell divides twice to make four haploid cells that are all genetically different. When two gametes fuse, the zygote is diploid again.',
      'DNA is a polymer made of nucleotides. Each nucleotide has a sugar, a phosphate and a base. Two strands twist into a double helix, held together by weak hydrogen bonds between complementary bases: A with T, C with G.',
      'A gene is a section of DNA that codes for a specific protein. The genome is the entire DNA of an organism.',
      'To extract DNA from fruit: mash it with detergent (breaks membranes) and salt, filter, then pour ice-cold ethanol on top. The DNA appears as white strands.'],
      ex: ['One strand of DNA reads ATCG. What is the complementary strand?', ['A pairs with T, T with A.', 'C pairs with G, G with C.'], 'TAGC'],
      tip: 'Don\'t mix up mitosis (2 identical diploid cells) and meiosis (4 different haploid cells).' } });

  /* ============ B3.12–3.16 Inheritance ============ */
  const inhB = bank('inh', [
    Q(1, 'What is an allele?', 'A different version of the same gene', ['A whole chromosome', 'A type of cell division', 'A sex cell'], 'E.g. the gene for eye colour has alleles for brown and blue.'),
    Q(1, 'What does homozygous mean?', 'Having two identical alleles for a gene', ['Having two different alleles for a gene', 'Having only one allele', 'Having no alleles'], 'E.g. BB or bb.'),
    Q(1, 'What does heterozygous mean?', 'Having two different alleles for a gene', ['Having two identical alleles', 'Having two recessive alleles', 'Having no dominant allele'], 'E.g. Bb.'),
    Q(1, 'Which sex chromosomes does a human male have?', 'XY', ['XX', 'YY', 'XXY'], 'Females are XX, males are XY.'),
    Q(2, 'What is a genotype?', 'The alleles an organism has, e.g. Bb', ['The characteristics you can see', 'The number of chromosomes', 'A type of gamete'], 'Genotype = alleles. Phenotype = the characteristic shown.'),
    Q(2, 'What is a phenotype?', 'The characteristic that is shown, e.g. brown eyes', ['The alleles an organism has', 'The DNA base sequence', 'A gene that is always hidden'], 'Phenotype depends on the genotype (and sometimes the environment).'),
    Q(2, 'A recessive characteristic is only shown when…', 'Two copies of the recessive allele are present', ['One copy of the recessive allele is present', 'A dominant allele is present', 'The person is male'], 'One dominant allele hides the recessive one.'),
    Q(3, 'What is the chance that a baby will be a boy?', '50%', ['25%', '75%', '100%'], ['The mother always passes on X. The father passes on X or Y.', 'XX : XY = 1 : 1, so 50%.'], { m: 1 }),
    Q(3, 'Which parent\'s gamete decides the sex of a baby?', 'The father\'s sperm (X or Y)', ['The mother\'s egg (X or Y)', 'Both gametes equally', 'Neither — it depends on the environment'], 'All eggs carry X; half of sperm carry X and half carry Y.', { m: 1 })
  ]);
  const L = ['A', 'B', 'D', 'E', 'F', 'G', 'R', 'T'];
  const gam = (g) => [g[0], g[1]];
  const kids = (p1, p2) => { const o = []; gam(p1).forEach(a => gam(p2).forEach(b => o.push(a < b ? a + b : b + a))); return o; };
  const cross = calc('inh-cross', 2, () => { const x = pick(L), d = x, r = x.toLowerCase(), G = [d + d, d + r, r + r];
    let p1, p2, k; do { p1 = pick(G); p2 = pick(G); } while (p1 === r + r && p2 === r + r);
    const ask = pick(['recessive', 'dominant', 'het']); k = kids(p1, p2);
    const cnt = k.filter(c => ask === 'recessive' ? c === r + r : ask === 'dominant' ? c !== r + r : c === d + r).length, pct = cnt / 4 * 100;
    const what = ask === 'recessive' ? 'show the recessive characteristic' : ask === 'dominant' ? 'show the dominant characteristic' : `be heterozygous (${d}${r})`;
    return num(`Allele ${d} is dominant and ${r} is recessive. Two parents with genotypes ${p1} and ${p2} have a child. What is the percentage chance the child will ${what}?`, pct,
      [`Gametes: ${p1[0]} or ${p1[1]} from one parent; ${p2[0]} or ${p2[1]} from the other.`, `Punnett square offspring: ${k.join(', ')}`, `${cnt} out of 4 → ${f(pct)}%`], { marks: 3 }); });
  const ratio = calc('inh-ratio', 3, () => { const x = pick(L), d = x, r = x.toLowerCase();
    const pairs = [[d + r, d + r], [d + r, r + r], [d + d, r + r], [d + d, d + r]], [p1, p2] = pick(pairs), k = kids(p1, p2);
    const dom = k.filter(c => c !== r + r).length, rec = 4 - dom, ans = rec === 0 ? 'All dominant' : `${dom} : ${rec}`;
    const wrong = ['3 : 1', '1 : 1', '1 : 3', '2 : 2', 'All dominant', 'All recessive', '1 : 2 : 1'].filter(w => w !== ans && !(w === '2 : 2' && ans === '1 : 1'));
    return mc(`${d} is dominant, ${r} is recessive. Parents ${p1} × ${p2}. What is the expected ratio of dominant : recessive phenotype in the offspring?`, ans, shuffle(wrong),
      [`Offspring: ${k.join(', ')}`, `Dominant phenotype (has at least one ${d}): ${dom}. Recessive (${r}${r}): ${rec}.`, `Ratio ${ans}`], { marks: 2 }); });
  const inherit = T({ id: 'sc-inherit', pmt: ['b3'], title: 'Inheritance & Punnett Squares', grade: '3–8', spec: ['B3.12', 'B3.13', 'B3.14', 'B3.15', 'B3.16'],
    blurb: 'Key genetics words, genetic diagrams, sex determination and working out probabilities.',
    videos: [V('zOIV9IrMPH4', 'Alleles, genotype and phenotype', ['inh-1', 'inh-2']), V('BtPo9F-nkho', 'Genetic diagrams and Punnett squares', ['inh-cross', 'inh-ratio', 'inh-3']), V('uhKqmNOiPR8', 'Family trees', ['inh-2', 'inh-cross'])],
    cards: [['Key words', 'Allele: version of a gene.', 'Dominant: shown with one copy (capital letter).', 'Recessive: only shown with two copies.'],
      ['More key words', 'Homozygous: BB or bb. Heterozygous: Bb.', 'Genotype: the alleles. Phenotype: what you see.'],
      ['Punnett square', 'Write each parent\'s gametes along the sides.', 'Fill in the 4 boxes.', 'Count: each box = 25%.'],
      ['Classic results', 'Bb × Bb → 3 : 1 (75% dominant).', 'Bb × bb → 1 : 1 (50%).', 'BB × bb → all Bb.'],
      ['Sex', 'XX = female, XY = male.', 'Chance of a boy = 50%.']],
    flash: [['Allele', 'Different version of a gene'], ['Homozygous', 'Two identical alleles'], ['Heterozygous', 'Two different alleles'], ['Genotype', 'Alleles present'], ['Phenotype', 'Characteristic shown'],
      ['Bb × Bb ratio', '3 : 1'], ['Female sex chromosomes', 'XX']],
    gens: [...inhB, cross, ratio],
    learn: { read: ['Genes come in different versions called alleles. A dominant allele (capital letter) shows even with one copy. A recessive allele (small letter) only shows with two copies.',
      'Homozygous means two identical alleles (BB or bb); heterozygous means two different alleles (Bb). Genotype is the alleles; phenotype is the characteristic you see.',
      'To predict offspring, draw a Punnett square: one parent\'s two gametes across the top, the other\'s down the side, and fill in the four boxes. Each box is a 1 in 4 (25%) chance.',
      'Sex is set by the sex chromosomes: XX is female, XY is male. Eggs always carry X; sperm carry X or Y, so the chance of a boy is 50%.'],
      ex: ['Two Bb parents. What % of children will be bb?', ['Gametes: B or b from each parent.', 'Boxes: BB, Bb, Bb, bb.', '1 out of 4 is bb.'], '25%'],
      tip: 'Always write the gametes clearly. Examiners give marks for the gametes even if the final answer is wrong.' } });

  /* ============ B3.19–3.23 Variation and mutation ============ */
  const varB = bank('var', [
    Q(1, 'Variation caused by the genes you inherit is called…', 'Genetic variation', ['Environmental variation', 'Continuous selection', 'Natural immunity'], 'E.g. natural eye colour or blood group.'),
    Q(1, 'Which is caused ONLY by the environment?', 'A scar', ['Blood group', 'Natural eye colour', 'Having cystic fibrosis'], 'Scars, tattoos and languages spoken are environmental.'),
    Q(1, 'What is a mutation?', 'A change in the DNA base sequence', ['A type of cell division', 'A change caused by exercise', 'A characteristic from the environment'], 'Mutations are the source of new alleles and genetic variation.'),
    Q(2, 'Most phenotypic features, such as height, are controlled by…', 'Many genes together, plus the environment', ['One gene only', 'The environment only', 'The sex chromosomes only'], 'Most characteristics are polygenic and also affected by environment.'),
    Q(2, 'Which is caused by BOTH genes and the environment?', 'Body mass', ['Blood group', 'A tattoo', 'Natural hair colour at birth'], 'Genes set a range; diet and exercise affect the actual mass.'),
    Q(2, 'What effect do most mutations have on the phenotype?', 'No effect', ['A large effect', 'They always cause disease', 'They always improve the organism'], 'Most have no effect; a few have small effects; rarely one has a big effect.'),
    Q(3, 'What was the Human Genome Project?', 'A project that worked out the sequence of all the bases in human DNA', ['A project to clone humans', 'A project to make vaccines', 'A treatment for cancer'], 'It mapped the whole human genome.', { m: 1 }),
    Q(3, 'Which is a medical use of the Human Genome Project?', 'Finding genes linked to diseases, leading to personalised medicine', ['Curing all genetic disorders straight away', 'Making antibiotics more effective', 'Stopping all mutations'], 'Knowing which alleles raise disease risk allows earlier diagnosis and treatments matched to a person\'s genes.', { m: 2 }),
    Q(3, 'Why are mutations important for evolution?', 'They create new alleles, which produce genetic variation', ['They always make organisms fitter', 'They stop organisms reproducing', 'They remove variation'], 'Natural selection acts on this variation.', { m: 1 })
  ]);
  const variation = T({ id: 'sc-variation', pmt: ['b3'], title: 'Variation & Mutation', grade: '2–6', spec: ['B3.19', 'B3.20', 'B3.21', 'B3.22', 'B3.23'],
    blurb: 'Genetic vs environmental variation, mutations and the Human Genome Project.',
    videos: [V('3jwDl7nYBPM', 'What are DNA mutations?', ['var-1', 'var-2']), V('4PtOgToaKP8', 'Variation and evolution', ['var-1', 'var-3'])],
    cards: [['Variation', 'Genetic: blood group, natural eye colour.', 'Environmental: scars, language.', 'Both: height, body mass.'],
      ['Many genes', 'Most features are controlled by several genes, not one.'],
      ['Mutations', 'Change in the DNA base sequence.', 'Most: no effect. Some: small. Rarely: large.', 'Source of new alleles.'],
      ['Human Genome Project', 'Sequenced all human DNA.', 'Finds disease genes → personalised medicine.']],
    flash: [['Mutation', 'Change in DNA base sequence'], ['Example of environmental variation', 'Scar'], ['Most mutations…', 'Have no effect on the phenotype'], ['Human Genome Project', 'Sequenced the whole human genome'],
      ['Use of HGP', 'Find disease-linked genes; personalised medicine']],
    gens: [...varB],
    learn: { read: ['Variation can be genetic (blood group), environmental (a scar) or both (height, body mass). Most features are controlled by many genes acting together, plus the environment.',
      'A mutation is a change in the DNA base sequence. Mutations create new alleles, so they are the source of genetic variation. Most have no effect on the phenotype, some have a small effect, and very few have a large effect.',
      'The Human Genome Project sequenced all the bases in human DNA. It helps scientists find genes linked to diseases, so people can be tested and given treatments suited to them (personalised medicine).'],
      ex: ['Identical twins have different body masses. Explain why.', ['Identical twins have the same genes.', 'So the difference must come from the environment, e.g. diet and exercise.'], 'Environmental variation'],
      tip: 'Identical twins are a classic exam context: any difference between them is environmental.' } });

  register('s2', [dna, inherit, variation]);

  /* ============ B4.2–4.5, 4.7 Evolution ============ */
  const evoB = bank('evo', [
    Q(1, 'Who proposed the theory of evolution by natural selection?', 'Charles Darwin', ['Gregor Mendel', 'Alexander Fleming', 'Louis Pasteur'], 'Darwin published "On the Origin of Species" in 1859.'),
    Q(1, 'In natural selection, which organisms are most likely to survive?', 'Those best adapted to their environment', ['The largest ones', 'The oldest ones', 'Those that move fastest'], '"Survival of the fittest" means best adapted, not strongest.'),
    Q(1, 'What are the three domains used to classify living things?', 'Archaea, Bacteria and Eukarya', ['Animals, Plants and Fungi', 'Vertebrates, Invertebrates and Plants', 'Kingdom, Phylum and Class'], 'Carl Woese proposed the three-domain system.'),
    Q(2, 'Put natural selection in order.', 'Variation → competition → best adapted survive and reproduce → alleles passed on', ['Competition → mutation → death → extinction', 'Reproduce → variation → competition → survive', 'Alleles passed on → survive → variation → competition'], 'Over many generations the advantageous allele becomes more common.'),
    Q(2, 'How do antibiotic-resistant bacteria arise?', 'A mutation makes some bacteria resistant; they survive the antibiotic and reproduce', ['The antibiotic changes the bacteria to make them resistant', 'Bacteria learn to avoid the antibiotic', 'Viruses give bacteria resistance'], 'This is natural selection happening fast, because bacteria reproduce so quickly.'),
    Q(2, 'Ardi, Lucy and Leakey\'s fossils are evidence for…', 'Human evolution', ['Antibiotic resistance', 'Selective breeding', 'Plate tectonics'], 'Ardi (4.4 million years), Lucy (3.2 million years) and Turkana Boy (1.6 million years) show changes such as brain size.'),
    Q(2, 'Which fossil is the oldest?', 'Ardi (about 4.4 million years old)', ['Lucy (about 3.2 million years old)', 'Turkana Boy (about 1.6 million years old)', 'They are all the same age'], 'Ardi → Lucy → Turkana Boy, oldest to youngest.'),
    Q(3, 'How can stone tools be dated?', 'From the rock layer they are found in — deeper layers are usually older', ['By counting the number of sharp edges', 'By measuring their mass', 'By looking at their colour'], 'Stratigraphy, plus carbon dating of material found in the same layer.', { m: 1 }),
    Q(3, 'How did stone tools change over time?', 'They became more complex and finely shaped', ['They became bigger and rougher', 'They did not change at all', 'They were replaced by metal straight away'], 'This suggests brain size and intelligence increased.', { m: 1 }),
    Q(3, 'Why was the three-domain system introduced?', 'Genetic analysis (of RNA/DNA) showed some "bacteria" are very different — the Archaea', ['Microscopes showed that plants have cell walls', 'Fossils showed that dinosaurs are reptiles', 'Darwin\'s theory said there were three groups'], 'New evidence from genetics changed how organisms are classified.', { m: 2 })
  ]);
  const evolution = T({ id: 'sc-evolution', pmt: ['b4'], title: 'Evolution & Classification', grade: '2–7', spec: ['B4.2', 'B4.3', 'B4.4', 'B4.5', 'B4.7'],
    blurb: 'Darwin, antibiotic resistance, human fossils and stone tools, and the three domains.',
    videos: [V('8NFk2WhG2eY', 'Antibiotic resistance', ['evo-1', 'evo-2']), V('_AkfWlXK20A', 'Fossils and extinction', ['evo-2', 'evo-3']), V('qRqa454ZIro', 'Classification systems', ['evo-1', 'evo-3'])],
    cards: [['Natural selection', 'Variation in a population.', 'Competition for resources.', 'Best adapted survive and reproduce.', 'Pass on advantageous alleles.'],
      ['Antibiotic resistance', 'Mutation → resistant bacterium.', 'Antibiotic kills the others.', 'Resistant ones reproduce → resistant population.'],
      ['Human fossils', 'Ardi: 4.4 million years.', 'Lucy: 3.2 million years.', 'Turkana Boy (Leakey): 1.6 million years.'],
      ['Stone tools', 'Older tools are simpler.', 'Dated by rock layer (deeper = older).'],
      ['Three domains', 'Archaea, Bacteria, Eukarya.', 'Based on genetic analysis (Woese).']],
    flash: [['Survival of the fittest means…', 'Best adapted survive'], ['Ardi age', '4.4 million years'], ['Lucy age', '3.2 million years'], ['Three domains', 'Archaea, Bacteria, Eukarya'],
      ['Why resistance spreads fast', 'Bacteria reproduce quickly'], ['Dating stone tools', 'Rock layers (stratigraphy)']],
    gens: [...evoB],
    learn: { read: ['Darwin\'s theory of evolution by natural selection: individuals vary; there is competition; those best adapted survive and reproduce; they pass on their advantageous alleles; over many generations the species changes.',
      'Antibiotic resistance is evidence. A mutation makes one bacterium resistant. The antibiotic kills the rest, so the resistant one reproduces and soon the population is resistant.',
      'Fossils show human evolution: Ardi (4.4 million years), Lucy (3.2 million years) and Turkana Boy found by Leakey\'s team (1.6 million years). Over time, brain size increased and walking upright improved. Stone tools became more complex; they are dated from the rock layers they are found in.',
      'Genetic analysis led to the three-domain system: Archaea, Bacteria and Eukarya.'],
      ex: ['Explain why a population of bacteria became resistant to an antibiotic. (4 marks)', ['Mutation gave some bacteria resistance.', 'The antibiotic killed non-resistant bacteria.', 'Resistant bacteria survived and reproduced.', 'They passed on the resistance allele, so the population became resistant.'], 'Mutation → survive → reproduce → pass on allele'],
      tip: 'Never say bacteria "become immune" or "get used to" antibiotics. It\'s a mutation plus natural selection.' } });

  /* ============ B4.8, 4.10, 4.11, 4.14 Selective breeding & GM ============ */
  const gmB = bank('gm', [
    Q(1, 'What is selective breeding?', 'Humans choosing parents with useful characteristics to breed together', ['Changing an organism\'s DNA in a lab', 'Animals choosing their own mates', 'Cloning an organism'], 'Repeated over many generations, e.g. high-yield wheat or dairy cows.'),
    Q(1, 'What is genetic engineering?', 'Changing an organism\'s genome by adding a gene from another organism', ['Breeding two animals with useful features', 'Growing plants from cuttings', 'Removing a tumour'], 'E.g. bacteria given the human insulin gene.'),
    Q(2, 'Which is a RISK of selective breeding?', 'Less genetic variation, so the population is more vulnerable to new diseases', ['It always produces new species', 'It is impossible to do with animals', 'It makes organisms bigger every time'], 'Inbreeding also raises the chance of inherited disorders.'),
    Q(2, 'What do restriction enzymes do in genetic engineering?', 'Cut DNA at specific places, leaving sticky ends', ['Join pieces of DNA together', 'Copy DNA', 'Make proteins'], 'The same enzyme cuts both the gene and the plasmid.'),
    Q(2, 'What does DNA ligase do?', 'Joins the gene into the plasmid', ['Cuts DNA at specific places', 'Breaks down proteins', 'Kills bacteria'], 'Ligase "glues" the sticky ends together.'),
    Q(3, 'What is a vector in genetic engineering?', 'Something that carries the gene into the target cell, e.g. a plasmid', ['The useful gene itself', 'The enzyme that cuts DNA', 'The organism that donates the gene'], 'Bacterial plasmids are common vectors.', { m: 1 }),
    Q(3, 'Why are sticky ends useful?', 'Their unpaired bases pair up with matching sticky ends on the plasmid', ['They stop the gene working', 'They make the DNA visible', 'They kill the bacterium'], 'Matching sticky ends let the gene slot into the plasmid.', { m: 1 }),
    Q(3, 'Which is a concern about growing GM crops?', 'Genes could spread to wild plants, and long-term effects are not fully known', ['GM crops always have lower yields', 'GM crops cannot be eaten', 'GM crops never resist pests'], 'Benefits include higher yields and pest resistance; risks include effects on ecosystems.', { m: 2 })
  ]);
  const gm = T({ id: 'sc-gm', pmt: ['b4'], title: 'Selective Breeding & Genetic Engineering', grade: '3–7', spec: ['B4.8', 'B4.10', 'B4.11', 'B4.14'],
    blurb: 'Breeding for useful traits, the steps of genetic engineering, and the pros and cons.',
    videos: [V('In6Rl3Q2THQ', 'Selective breeding', ['gm-1', 'gm-2']), V('4Wu86ACPTKY', 'Genetic engineering', ['gm-1', 'gm-2', 'gm-3'])],
    cards: [['Selective breeding', 'Choose parents with useful traits.', 'Breed them; repeat over generations.', 'Risk: less variation, inbreeding.'],
      ['Genetic engineering steps', 'Restriction enzyme cuts out the gene (sticky ends).', 'Same enzyme cuts the plasmid.', 'Ligase joins them.', 'Plasmid (vector) goes into the bacterium.'],
      ['GM pros and cons', '+ Higher yield, pest resistance, insulin.', '− Genes may spread to wild plants; unknown long-term effects.']],
    flash: [['Restriction enzyme', 'Cuts DNA leaving sticky ends'], ['Ligase', 'Joins DNA'], ['Vector', 'Carries the gene into the cell (e.g. plasmid)'], ['Risk of selective breeding', 'Reduced genetic variation'],
      ['Example of GM', 'Bacteria making human insulin']],
    gens: [...gmB],
    learn: { read: ['Selective breeding: humans choose parents with useful characteristics, breed them, and repeat over many generations. It gave us high-yield crops and dairy cows. The downside is less genetic variation, so populations are vulnerable to new diseases, and inbreeding can cause health problems.',
      'Genetic engineering: a restriction enzyme cuts the useful gene out, leaving sticky ends. The same enzyme cuts open a plasmid (the vector). DNA ligase joins the gene into the plasmid, which is put into a bacterium. The bacterium then makes the protein, e.g. human insulin.',
      'Benefits of GM: higher yields, pest and disease resistance, medicines. Risks: genes might spread to wild plants and long-term effects are not fully known.'],
      ex: ['Name the enzyme that joins a gene into a plasmid.', ['Restriction enzymes cut.', 'Ligase joins.'], 'DNA ligase'],
      tip: 'Restriction = cut, ligase = join. Many students swap them.' } });

  /* ============ B5.1–5.8 Health and communicable disease ============ */
  const disB = bank('dis', [
    Q(1, 'What is a pathogen?', 'A microorganism that causes disease', ['A cell that fights disease', 'A type of medicine', 'A disease that cannot spread'], 'Pathogens: bacteria, viruses, fungi and protists.'),
    Q(1, 'Which is a communicable disease?', 'Tuberculosis', ['Heart disease', 'Type 2 diabetes', 'Lung cancer from smoking'], 'Communicable diseases can spread from one person or organism to another.'),
    Q(1, 'What type of pathogen causes malaria?', 'A protist', ['A virus', 'A bacterium', 'A fungus'], 'The protist is carried by mosquitoes (the vector).'),
    Q(1, 'How is cholera spread?', 'In water contaminated with the bacteria', ['By mosquito bites', 'Through the air', 'By sexual contact'], 'Prevented by clean water supplies.'),
    Q(2, 'How does the WHO define health?', 'A state of complete physical, mental and social well-being, not just absence of disease', ['Not having any disease', 'Being physically fit', 'Having a healthy BMI'], 'Health is more than just not being ill.'),
    Q(2, 'How is tuberculosis (TB) spread?', 'Through the air when infected people cough', ['In contaminated water', 'By mosquito bites', 'Through cuts in the skin only'], 'TB is a bacterial disease that damages the lungs.'),
    Q(2, 'Which pathogen causes Chalara ash dieback?', 'A fungus', ['A bacterium', 'A virus', 'A protist'], 'Spread by wind; causes leaf loss and bark lesions. Infected trees are removed.'),
    Q(2, 'Which is a way to reduce the spread of malaria?', 'Using mosquito nets and insecticides', ['Boiling drinking water', 'Washing hands after the toilet', 'Wearing a face mask'], 'Stopping the vector (mosquito) stops the spread.'),
    Q(3, 'HIV is a virus that…', 'Destroys white blood cells, leading to AIDS', ['Causes stomach ulcers', 'Is spread by mosquitoes', 'Can be cured with antibiotics'], 'Spread by sexual fluids and blood. Antiretroviral drugs slow it down.', { m: 1 }),
    Q(3, 'How can the spread of chlamydia be reduced?', 'Using condoms and screening, then treating with antibiotics', ['Using mosquito nets', 'Vaccinating everyone at birth', 'Drinking clean water'], 'Chlamydia is a bacterial STI that can cause infertility.', { m: 2 }),
    Q(3, 'Why can having one disease make someone more likely to catch another?', 'Some diseases weaken the immune system, e.g. HIV makes TB more likely', ['Diseases always come in pairs', 'Antibiotics cause new diseases', 'Pathogens can only infect weak people'], 'A damaged immune system can\'t fight off other pathogens.', { m: 2 })
  ]);
  const disease = T({ id: 'sc-disease', pmt: ['b5'], title: 'Health & Communicable Disease', grade: '2–6', spec: ['B5.1', 'B5.2', 'B5.3', 'B5.4', 'B5.5', 'B5.6', 'B5.8'],
    blurb: 'What health means, pathogens, and how cholera, TB, malaria, ash dieback, HIV and chlamydia spread.',
    videos: [V('jRzIhanvvVU', 'Health and disease', ['dis-1', 'dis-2']), V('-30_21Juyek', 'Bacterial disease', ['dis-1', 'dis-2']), V('_DfTkFzQCG8', 'Protist and fungal disease', ['dis-1', 'dis-2']), V('RO1zgLcWCGI', 'Viruses', ['dis-1', 'dis-3'])],
    cards: [['Health (WHO)', 'Complete physical, mental and social well-being.', 'Not just absence of disease.'],
      ['Pathogens', 'Bacteria · viruses · fungi · protists.'],
      ['Bacterial', 'Cholera: dirty water → diarrhoea. Clean water.', 'TB: air (coughs) → lung damage. Antibiotics, isolation, vaccine.', 'Chlamydia: sexual contact. Condoms, screening.'],
      ['Others', 'Malaria (protist): mosquito vector. Nets, insecticide.', 'Ash dieback (fungus): wind. Remove infected trees.', 'HIV (virus): sex, blood → AIDS. Antiretrovirals.']],
    flash: [['Malaria pathogen', 'Protist (mosquito vector)'], ['Cholera spread by', 'Contaminated water'], ['TB spread by', 'Air — coughs and sneezes'], ['Ash dieback pathogen', 'Fungus'],
      ['HIV leads to', 'AIDS (immune system destroyed)'], ['Chlamydia prevention', 'Condoms, screening']],
    gens: [...disB],
    learn: { read: ['The WHO defines health as complete physical, mental and social well-being, not just the absence of disease. Communicable diseases are caused by pathogens and can spread; non-communicable ones cannot. One disease can make another more likely — e.g. HIV weakens the immune system, so TB is more likely.',
      'Pathogens are bacteria, viruses, fungi and protists. Cholera (bacterium) spreads in contaminated water. TB (bacterium) spreads through the air. Malaria (protist) is spread by mosquitoes. Chalara ash dieback (fungus) spreads on the wind.',
      'Sexually transmitted infections: chlamydia (bacterium) and HIV (virus). Reduce spread with condoms, screening, and treatment (antibiotics for chlamydia, antiretroviral drugs for HIV).'],
      ex: ['Suggest one way to reduce the spread of cholera.', ['Cholera spreads in contaminated water.', 'So stop people drinking dirty water.'], 'Provide clean, treated water'],
      tip: 'For each disease learn three things: the pathogen type, how it spreads, how to prevent it.' } });

  /* ============ B5.12–5.16, 5.20 Defence, immunity, medicines ============ */
  const immB = bank('imm', [
    Q(1, 'Which is a PHYSICAL barrier against pathogens?', 'Skin', ['Stomach acid', 'Lysozyme', 'Antibodies'], 'Skin, mucus and cilia physically block or trap pathogens.'),
    Q(1, 'Which is a CHEMICAL defence against pathogens?', 'Hydrochloric acid in the stomach', ['Skin', 'Cilia', 'Scabs'], 'Stomach acid kills pathogens; lysozyme in tears breaks down bacteria.'),
    Q(1, 'Why don\'t antibiotics work against viruses?', 'Antibiotics target bacterial cells, and viruses aren\'t cells', ['Viruses are too big', 'Antibiotics only work on fungi', 'Viruses live outside the body'], 'Viruses live inside our own cells, so antibiotics can\'t reach them without harming us.'),
    Q(2, 'What do lymphocytes produce?', 'Antibodies', ['Antibiotics', 'Antigens', 'Hormones'], 'Antibodies are specific to one antigen.'),
    Q(2, 'What is an antigen?', 'A protein on the surface of a pathogen', ['A chemical made by white blood cells', 'A type of medicine', 'A memory cell'], 'Antibodies fit specific antigens.'),
    Q(2, 'How does a vaccine work?', 'It contains an inactive form of the pathogen, so memory lymphocytes are made', ['It contains antibiotics that kill the pathogen', 'It kills all bacteria in the body', 'It gives you the full disease'], 'If the real pathogen arrives, the response is faster and stronger.'),
    Q(2, 'What is the role of cilia and mucus in the airways?', 'Mucus traps pathogens and cilia waft it to the throat', ['They produce antibodies', 'They digest bacteria with acid', 'They make lysozyme'], 'Physical barriers stop pathogens reaching the lungs.'),
    Q(3, 'Why is the secondary immune response faster than the first?', 'Memory lymphocytes recognise the antigen and quickly make lots of antibodies', ['The pathogen is weaker the second time', 'Antibiotics are already in the blood', 'The body makes more red blood cells'], 'You usually don\'t get ill the second time.', { m: 2 }),
    Q(3, 'In which order are new medicines tested?', 'Preclinical (cells, tissues, animals) → clinical trials on healthy volunteers → patients', ['Patients → animals → cells', 'Healthy volunteers → cells → animals', 'Straight to patients'], 'Low doses first, to check safety, then efficacy and dose.', { m: 2 }),
    Q(3, 'What is a double-blind trial?', 'Neither the patients nor the doctors know who gets the drug or the placebo', ['Only the doctors know who gets the placebo', 'Patients are blindfolded', 'Two drugs are tested at once'], 'This removes bias from the results.', { m: 1 })
  ]);
  const immunity = T({ id: 'sc-immunity', pmt: ['b5'], title: 'Immunity, Vaccines & Medicines', grade: '3–7', spec: ['B5.12', 'B5.13', 'B5.14', 'B5.16', 'B5.20'],
    blurb: 'Body defences, the immune response, vaccines, antibiotics and drug testing.',
    videos: [V('k1oCiR9Y2zQ', 'Immune system and defences', ['imm-1', 'imm-2']), V('Rz5RxEFo2CM', 'How vaccines work', ['imm-2', 'imm-3']), V('r_5GM3_u0Wo', 'Painkillers vs antibiotics', ['imm-1']), V('w3ykU52K-Hw', 'Drug development and clinical trials', ['imm-3'])],
    cards: [['Physical barriers', 'Skin, mucus, cilia.'], ['Chemical barriers', 'Stomach acid (HCl), lysozyme in tears.'],
      ['Immune response', 'Lymphocytes recognise antigens.', 'Make specific antibodies.', 'Memory lymphocytes remain.'],
      ['Vaccines', 'Inactive pathogen injected.', 'Memory cells made → fast secondary response.'],
      ['Antibiotics', 'Kill or stop bacteria.', 'Do NOT work on viruses.'],
      ['Drug testing', 'Preclinical: cells, tissues, animals.', 'Clinical: healthy volunteers (low dose), then patients.', 'Double-blind with a placebo.']],
    flash: [['Antigen', 'Protein on a pathogen\'s surface'], ['Antibody', 'Protein made by lymphocytes, specific to an antigen'], ['Vaccine contains', 'Inactive form of the pathogen'], ['Lysozyme', 'Enzyme in tears that kills bacteria'],
      ['Antibiotics don\'t work on…', 'Viruses'], ['Double-blind', 'Neither doctor nor patient knows who gets the placebo']],
    gens: [...immB],
    learn: { read: ['The body\'s first defences are physical (skin, mucus, cilia) and chemical (stomach acid, lysozyme in tears).',
      'If a pathogen gets in, lymphocytes recognise its antigens and make specific antibodies. Memory lymphocytes stay in the blood, so a second infection gets a faster, bigger response.',
      'A vaccine contains an inactive form of the pathogen. It makes your body produce memory lymphocytes without you getting ill.',
      'Antibiotics kill bacteria or stop them growing, without harming your cells. They don\'t work on viruses. New medicines are tested in stages: preclinical testing on cells, tissues and animals, then clinical trials on healthy volunteers and finally patients, often double-blind with a placebo.'],
      ex: ['Explain why a vaccinated person does not get ill when infected. (3 marks)', ['The vaccine made memory lymphocytes.', 'They recognise the antigen quickly.', 'Antibodies are made fast, in large amounts, before symptoms develop.'], 'Memory cells → fast antibody response'],
      tip: 'Antibodies ≠ antibiotics. Antibodies are made by your body; antibiotics are medicines.' } });

  /* ============ B5.23–5.25 Non-communicable disease ============ */
  const ncdB = bank('ncd', [
    Q(1, 'Which is a non-communicable disease?', 'Cardiovascular disease', ['Malaria', 'Cholera', 'Tuberculosis'], 'Non-communicable diseases cannot be passed from person to person.'),
    Q(1, 'Which organ is mainly damaged by drinking too much alcohol?', 'The liver', ['The lungs', 'The stomach only', 'The kidneys only'], 'Long-term alcohol use can cause liver disease (cirrhosis).'),
    Q(2, 'Smoking increases the risk of…', 'Cardiovascular disease', ['Malaria', 'Type 1 diabetes', 'Cholera'], 'Chemicals in smoke damage blood vessels.'),
    Q(2, 'What is the formula for BMI?', 'Mass (kg) ÷ height² (m²)', ['Height ÷ mass', 'Mass × height', 'Waist ÷ hip'], 'A BMI of 30 or more is classed as obese.'),
    Q(2, 'Which is a LIFESTYLE treatment for cardiovascular disease?', 'Eating less saturated fat and exercising more', ['A heart transplant', 'Fitting a stent', 'Taking statins'], 'Cheap and no side effects, but slow and the patient must stick to it.'),
    Q(3, 'What is a stent?', 'A mesh tube that holds a narrowed artery open', ['A drug that lowers cholesterol', 'A new heart valve', 'An artificial pacemaker'], 'Surgery has risks (infection, blood clots) but works quickly.', { m: 1 }),
    Q(3, 'Why do doctors use waist : hip ratio as well as BMI?', 'It shows where fat is stored — fat around the waist carries a higher health risk', ['BMI is always wrong', 'It measures height more accurately', 'It shows how fit the heart is'], 'BMI can be misleading for muscular people.', { m: 1 }),
    Q(3, 'Why are many non-communicable diseases described as "multifactorial"?', 'They are caused by several risk factors interacting', ['They are caused by many different pathogens', 'They affect many organs at once', 'They can be spread in many ways'], 'E.g. genes, diet, smoking and exercise all affect heart disease risk.', { m: 1 })
  ]);
  const bmi = calc('ncd-bmi', 2, () => { const h = pick([1.5, 1.6, 1.65, 1.7, 1.75, 1.8, 1.85, 1.9]), m = ri(50, 110), h2 = Number((h * h).toFixed(6)), b = round(Number((m / h2).toFixed(9)), 1);
    return num(`A person has a mass of ${m} kg and a height of ${f(h)} m. Calculate their BMI to 1 decimal place. (BMI = mass ÷ height²)`, b,
      ['BMI = mass ÷ height²', `height² = ${f(h)}² = ${f(h2)}`, `${m} ÷ ${f(h2)} = ${f(Number((m / h2).toFixed(4)))}…`, `To 1 d.p.: ${f(b)}`], { marks: 2 }); });
  const whr = calc('ncd-whr', 3, () => { const hip = pick([90, 95, 100, 104, 105, 110]), w = ri(70, 110), r = round(Number((w / hip).toFixed(9)), 2);
    return num(`A person's waist is ${w} cm and their hips are ${hip} cm. Calculate the waist : hip ratio to 2 decimal places.`, r,
      ['Ratio = waist ÷ hip', `${w} ÷ ${hip} = ${(w / hip).toFixed(5)}…`, `To 2 d.p.: ${f(r)}`], { marks: 2 }); });
  const ncd = T({ id: 'sc-ncd', pmt: ['b5'], title: 'Non-Communicable Disease', grade: '3–7', spec: ['B5.23', 'B5.24', 'B5.25'],
    blurb: 'Lifestyle risk factors, BMI and waist : hip ratio, and treating heart disease.',
    videos: [V('sz1ZckN2kJM', 'Risk factors for non-communicable disease', ['ncd-1', 'ncd-2', 'ncd-bmi']), V('XprmCVflDTY', 'Cardiovascular disease and treatments', ['ncd-2', 'ncd-3'])],
    cards: [['Risk factors', 'Alcohol → liver disease.', 'Smoking → cardiovascular disease.', 'Poor diet / obesity → CVD, type 2 diabetes.'],
      ['Measuring', 'BMI = mass (kg) ÷ height² (m²).', 'Waist : hip = waist ÷ hip.'],
      ['Treating CVD', 'Lifestyle: diet, exercise. Cheap, slow.', 'Medicines: e.g. statins. Side effects.', 'Surgery: stents, bypass, transplant. Risky but fast.']],
    flash: [['BMI formula', 'Mass ÷ height²'], ['Alcohol damages', 'The liver'], ['Smoking increases risk of', 'Cardiovascular disease'], ['Stent', 'Tube holding an artery open'], ['Multifactorial', 'Many interacting risk factors']],
    gens: [...ncdB, bmi, whr],
    learn: { read: ['Non-communicable diseases are not passed between people. Many are caused by several interacting factors: genes, alcohol (liver disease), smoking (cardiovascular disease) and diet.',
      'BMI = mass in kg ÷ (height in m)². Waist : hip ratio = waist ÷ hip; a higher ratio means more fat around the middle, which carries more risk.',
      'Cardiovascular disease can be treated by lifestyle changes (cheap, no side effects, slow), medicines such as statins (effective, but side effects) or surgery such as stents, bypasses and transplants (fast, but risky).'],
      ex: ['Mass 72 kg, height 1.6 m. Find the BMI.', ['1.6² = 2.56', '72 ÷ 2.56'], '28.125 → 28.1'],
      tip: 'Square the height BEFORE dividing. Press ÷ ( 1.6² ) on your calculator, or work out the square first.' } });

  register('s3', [evolution, gm, disease, immunity, ncd]);
})();
