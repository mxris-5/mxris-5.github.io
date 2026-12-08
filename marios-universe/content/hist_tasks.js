/* Chronos · Essay studio — timed 8, 12 and 16-mark answers for all three papers, in the 2025 Pearson 1HI0 format.
   Each task: planning scaffold, timer, self-marking checklist (in plain words, written for this app — not the mark scheme)
   and a grade 9 model answer written for this app. Opens in the shared writing-studio screens. */
(function () {
  const PLAN = {
    why: [`Cause 1 (a stimulus point or your own) — the precise detail you will use`, `Cause 2 — precise detail`, `Cause 3 — YOUR OWN point, with detail`, `For each: how did it lead to the outcome? (your "so…" sentence)`, `Which cause mattered most, or how do they link?`],
    far: [`Your overall answer in one line — your line of argument`, `FOR the statement: two precise examples`, `AGAINST: another factor or point — precise examples`, `AGAINST: a second factor or point — precise examples`, `Range: examples from across the whole period in the question`, `Your criterion for judging (e.g. longest-lasting, most widespread, made the others possible)`, `Conclusion: how far, and why`],
    narr: [`The starting point — what set it off`, `Event 2 — and how it led on`, `Event 3 (beyond the stimulus points) — and how it led on`, `The outcome — how it ended`, `Linking phrases you will use (this led to… as a result… in response…)`],
    imp: [`Which two events you chose`, `Event 1: what it changed for the topic in the question`, `Event 1: precise detail`, `Event 2: what it changed`, `Event 2: precise detail`],
    int: [`What Interpretation 2 argues, in one line`, `Own knowledge that SUPPORTS Interpretation 2`, `Own knowledge that CHALLENGES it (use Interpretation 1)`, `How Interpretation 2 makes its case — emphasis, word choice, what it leaves out`, `Your judgement: how far do you agree, and why?`]
  };
  const C12 = [[`I explained at least three different causes (at least one of my own, beyond the stimulus points)`, 3], [`Each cause has accurate, specific detail — dates, names, figures`, 3], [`Every paragraph explains HOW or WHY the cause led to the outcome — not just a description`, 3], [`I linked causes together, or showed which mattered most, with a reason`, 2], [`I stayed on the exact question and its dates`, 1]];
  const C16 = [[`My introduction gives a clear line of argument`, 1], [`I explained the point in the statement with precise, accurate detail`, 3], [`I explained at least two other points or factors with precise detail`, 3], [`My knowledge covers the whole period in the question`, 2], [`Each paragraph analyses — it says how the point supports or challenges the statement`, 3], [`I weighed the factors against each other — more or less important, and why`, 2], [`My conclusion gives a justified judgement on "how far", using a clear criterion`, 2]];
  const SPAG = [[`SPaG: spelling of specialist terms and names is accurate`, 1], [`SPaG: punctuation and grammar are accurate throughout`, 1], [`SPaG: I used a wide range of specialist terms accurately`, 2]];
  const C8N = [[`My account is in clear time order, from a starting point to an outcome`, 2], [`I covered at least three linked events, including at least one beyond the stimulus points`, 2], [`I showed how each event led to the next (this led to… as a result…)`, 2], [`My detail is accurate and specific — dates, names, terms`, 2]];
  const C16I = [[`Event 1: I explained what it changed for the topic in the question`, 3], [`Event 1: accurate, specific detail`, 2], [`Event 1: I showed WHY it mattered — its importance, not just what happened`, 3], [`Event 2: I explained what it changed for the topic in the question`, 3], [`Event 2: accurate, specific detail`, 2], [`Event 2: I showed WHY it mattered — its importance, not just what happened`, 3]];
  const C3D = [[`I explained the view in Interpretation 2 accurately`, 2], [`I used details from BOTH interpretations`, 2], [`I used my own knowledge to SUPPORT Interpretation 2`, 3], [`I used my own knowledge to CHALLENGE Interpretation 2`, 3], [`I commented on how the interpretation makes its case (emphasis, tone, what it leaves out)`, 2], [`I reached a clear, justified judgement on how far I agree`, 4]];

  const T = (id, group, kind, title, prompt, bullets, o) => Object.assign({ id, group, kind, title, prompt, bullets }, o);
  const why = (model) => ({ mins: 16, planMins: 3, marks: 12, minWords: 100, words: 300, plan: PLAN.why, check: C12, model });
  const far = (model, spag) => ({ mins: 25, planMins: 4, marks: spag ? 20 : 16, minWords: 150, words: 450, plan: PLAN.far, check: spag ? C16.concat(SPAG) : C16, model });
  const INT = window.HIST_INT || [], ib = (id) => { const p = INT.find(x => x.id === id); return p ? `Interpretation 1 — ${p.i1.who}\n${p.i1.text}\n\nInterpretation 2 — ${p.i2.who}\n${p.i2.text}` : ''; };

  window.HIST_TASKS = [
    /* ---------- Paper 1 ---------- */
    T('h-p1-why-med', 'Paper 1 · Medicine in Britain', 'Q4 · Explain why (12)', 'Little progress in medieval medicine', 'Explain why there was little progress in medicine in the years c1250–c1500. (12 marks)', ['You may use the following in your answer: the Church; the theory of the four humours.', 'You must also use information of your own.'], why(
`The main reason for slow progress was the Church's control of learning, because it decided what doctors could think. Physicians trained at universities run by the Church, studying Galen's books rather than human bodies. Galen's idea of a body designed with a purpose fitted Christian teaching, so challenging him looked like challenging God, and mistakes stayed uncorrected.

The theory of the four humours also held back progress, because it gave a complete explanation that seemed to work. If illness was an imbalance of blood, phlegm, yellow and black bile, then bloodletting, purging and Galen's Theory of Opposites made sense. Because the theory explained every illness, doctors had no reason to look for other causes, and treatments continued for centuries.

A third reason was the lack of science and technology. Without microscopes, nobody could see the microbes that actually caused disease, so the Black Death of 1348 was blamed on God, the planets or miasma. Responses such as flagellation and carrying herbs could not work, and their failure taught doctors nothing new.

These causes reinforced each other. The Church encouraged respect for ancient authority, which protected the humours, and the lack of technology meant there was no evidence to challenge either. Most important was the Church, because it shaped the attitude that the answers were already known.`)),
    T('h-p1-why-surgery', 'Paper 1 · Medicine in Britain', 'Q4 · Explain why (12)', 'Rapid progress in surgery, c1840–c1900', 'Explain why there was rapid progress in surgery in the years c1840–c1900. (12 marks)', ['You may use the following in your answer: chloroform; carbolic acid.', 'You must also use information of your own.'], why(
`Surgery advanced because three old problems were tackled one after another, and each solution made the next possible. First, chloroform solved pain. James Simpson discovered its effect in November 1847, and after Queen Victoria used it in childbirth in 1853 it became accepted. Patients no longer had to be held down, so surgeons could work more carefully on deeper operations.

Yet longer operations caused more infection — the "black period" — and the second breakthrough, antiseptics, solved this. Joseph Lister read Pasteur's germ theory (1861) and from 1865 used carbolic acid on wounds, dressings and instruments. Death rates among his patients fell sharply, because germs were being killed before they could infect wounds.

My own third reason is the move to aseptic surgery, driven by science and technology. By the 1890s steam sterilisers, surgical gowns and rubber gloves kept germs out of the operating theatre altogether, so surgeons no longer needed Lister's stinging spray.

These factors were linked: individuals such as Simpson and Lister made the breakthroughs, but germ theory gave them the scientific reason their methods worked, which is why surgeons eventually accepted them. Science was therefore the most important factor, because it turned individual experiments into accepted practice.`)),
    T('h-p1-far-ind', 'Paper 1 · Medicine in Britain', 'Q5 · How far do you agree? (16 + 4 SPaG)', 'Individuals and progress, c1700–c1900', '"Individuals were the main reason for progress in medicine in the years c1700–c1900." How far do you agree? Explain your answer. (16 marks, plus 4 for SPaG and specialist terminology)', ['You may use the following in your answer: Edward Jenner; the Public Health Act 1875.', 'You must also use information of your own.'], far(
`Individuals made the key breakthroughs of this period, but they only changed medicine when science, government and attitudes allowed their ideas to spread, so I only partly agree.

Individuals were clearly vital. Edward Jenner's vaccination of James Phipps in 1796 created the first protection against smallpox. Louis Pasteur's germ theory (1861) and Robert Koch's identification of specific bacteria transformed ideas about the cause of disease. Simpson's chloroform (1847) and Lister's carbolic acid (1865) made surgery painless and safer. Without these people, the turning points would not have happened when they did.

However, science and technology were just as important. Koch's work depended on agar, dyes and improved microscopes, and Lister's methods only made sense once germ theory provided the evidence. Rivalry between France and Germany after 1871, and state funding, pushed both scientists' teams forward.

Government action also drove progress, especially in prevention. Snow showed in 1854 that cholera spread through water, but deaths only fell once the state acted: Bazalgette's sewers followed the Great Stink of 1858, and the Public Health Act of 1875 forced councils to provide clean water, sewers and a Medical Officer of Health. This happened because attitudes changed: laissez-faire weakened, and working men gained the vote in 1867.

Finally, attitudes slowed individuals down. Jenner faced ridicule and opposition from inoculators, and surgeons resisted Lister's spray.

Overall, individuals were the spark, but government and science decided how far and how fast their ideas spread. Judged by impact on ordinary people's health, government action — especially the 1875 Act — mattered more.`, true)),
    T('h-p1-far-nhs', 'Paper 1 · Medicine in Britain', 'Q6 · How far do you agree? (16 + 4 SPaG)', 'Government and medicine since 1900', '"The government has been the most important factor in improving health in Britain since 1900." How far do you agree? Explain your answer. (16 marks, plus 4 for SPaG and specialist terminology)', ['You may use the following in your answer: the NHS (1948); penicillin.', 'You must also use information of your own.'], far(
`Government has been the most important factor in improving the health of most people, because it turned scientific discoveries into care available to everyone, though science created those discoveries in the first place.

Government action has shaped health throughout the period. The Liberal reforms brought free school meals (1906) and National Insurance (1911). Most importantly, the NHS, launched by Aneurin Bevan on 5 July 1948, made care free at the point of use, so new treatments reached the whole population. Government has also led prevention, from mass vaccination such as MMR (1988) to lifestyle laws such as the 2007 smoking ban and campaigns like Change4Life (2009).

Science and technology, however, produced the breakthroughs. Magic bullets such as Salvarsan 606 (1909), antibiotics, the discovery of DNA (1953) and diagnostic technology such as CT scans (1971) transformed what doctors could do.

Penicillin shows the factors working together. Fleming noticed it by chance in 1928 and Florey and Chain proved it worked in 1940–41, but mass production depended on war and on government: the US government paid firms to produce it, so millions of doses were ready by D-Day in 1944.

Individuals mattered too, from Fleming to Bevan, but their impact depended on institutions to spread it.

Overall, science made improvement possible, but government decided who benefited and how quickly. Judged by its effect on the whole population, government — above all the NHS — has been the most important factor.`, true)),
    /* ---------- Paper 2 · Booklet P ---------- */
    T('h-p2-narr-berlin', 'Paper 2 · Cold War (Booklet P)', 'Q2 · Narrative account (8)', 'The Berlin crisis, 1958–61', 'Write a narrative account analysing the key events of the Berlin crisis in the years 1958–61. (8 marks)', ['You may use the following in your answer: the refugee problem; the Vienna summit (1961).', 'You must also use information of your own.'],
      { mins: 10, planMins: 2, marks: 8, minWords: 70, words: 250, plan: PLAN.narr, check: C8N, model:
`The crisis grew out of the refugee problem. By 1958 more than two million East Germans had fled west since 1949, many through the open border in Berlin, which drained the GDR of skilled workers and embarrassed communism. To close this escape route, Khrushchev issued an ultimatum on 27 November 1958, demanding that the West leave Berlin within six months.

The West refused, and so the two sides turned to talks. Khrushchev visited the USA in September 1959 for talks at Camp David, and the deadline quietly passed. But in May 1960 the Soviets shot down an American U-2 spy plane, and as a result the Paris summit collapsed.

When Khrushchev met Kennedy at Vienna in June 1961, he judged the young president weak and renewed his demands. Kennedy responded by increasing US military strength, which convinced Khrushchev that he could not force the West out.

Instead, he turned to a physical solution. On 13 August 1961 East Germany sealed the border, and the Berlin Wall followed. The refugee flow stopped, and although US and Soviet tanks faced each other at Checkpoint Charlie in October 1961, the immediate crisis ended.` }),
    T('h-p2-narr-cuba', 'Paper 2 · Cold War (Booklet P)', 'Q2 · Narrative account (8)', 'The Cuban Missile Crisis, 1962', 'Write a narrative account analysing the key events of the Cuban Missile Crisis, 1962. (8 marks)', ['You may use the following in your answer: U-2 spy planes; the naval blockade.', 'You must also use information of your own.'],
      { mins: 10, planMins: 2, marks: 8, minWords: 70, words: 250, plan: PLAN.narr, check: C8N, model:
`The crisis began with Khrushchev's decision in 1962 to place nuclear missiles in Cuba, to protect Castro after the Bay of Pigs and to answer the US missiles in Turkey. On 14 October 1962 a U-2 spy plane photographed the missile sites, and when Kennedy saw the evidence he formed a committee to decide his response.

Rejecting an air strike that might start a war, Kennedy announced a naval blockade, or "quarantine", on 22 October. This forced Khrushchev to choose between confrontation at sea and retreat, and Soviet ships heading for Cuba turned back.

Tension peaked on 27 October, "Black Saturday", when a U-2 was shot down over Cuba and a second letter from Khrushchev demanded the removal of US missiles from Turkey. Kennedy replied publicly to the first letter, which had offered to remove the missiles if the USA promised not to invade Cuba, while secretly agreeing to remove the missiles from Turkey.

As a result, Khrushchev agreed on 28 October to remove the missiles. Both sides had seen how close they came to nuclear war, which led to the hotline in 1963.` }),
    T('h-p2-imp-origins', 'Paper 2 · Cold War (Booklet P)', 'Q3 · Explain the importance of two (16)', 'Importance: 1947–56', 'Explain TWO of the following: the importance of the Truman Doctrine (1947) for relations between the USA and the USSR; the importance of the Berlin Blockade (1948–49) for the development of the Cold War; the importance of the Hungarian Uprising (1956) for Soviet control of Eastern Europe. (16 marks)', ['Choose two. 8 marks each.'],
      { mins: 22, planMins: 3, marks: 16, minWords: 150, words: 450, plan: PLAN.imp, check: C16I, model:
`The Truman Doctrine was important because it turned the USA's suspicion of the USSR into an open, worldwide policy of containment. Announced on 12 March 1947, it promised support to free peoples resisting communism, beginning with $400 million of aid to Greece and Turkey. It divided the world into two camps and committed the USA to resisting Soviet expansion anywhere. Stalin saw it as aggression, so it pushed him to tighten control of Eastern Europe through Cominform (1947). It also led directly to the Marshall Plan, which deepened the division of Europe.

The Berlin Blockade was important because it turned rivalry over Germany into the first open confrontation of the Cold War, with lasting consequences. Stalin cut off West Berlin in June 1948 after the West introduced the Deutschmark, but the Berlin Airlift supplied the city until he gave up in May 1949. As a result the West formed NATO in April 1949, committing the USA to the defence of Western Europe, and Germany was divided into two states, the FRG and the GDR. Berlin became a symbol and a flashpoint for the next forty years.` }),
    T('h-p2-imp-end', 'Paper 2 · Cold War (Booklet P)', 'Q3 · Explain the importance of two (16)', 'Importance: 1979–89', 'Explain TWO of the following: the importance of the Soviet invasion of Afghanistan (1979) for détente; the importance of SDI (1983) for relations between the superpowers; the importance of Gorbachev\'s "new thinking" for Soviet control of Eastern Europe. (16 marks)', ['Choose two. 8 marks each.'],
      { mins: 22, planMins: 3, marks: 16, minWords: 150, words: 450, plan: PLAN.imp, check: C16I, model:
`The Soviet invasion of Afghanistan in December 1979 was important because it ended détente. The USA saw it as Soviet expansion towards the oil of the Persian Gulf, so in January 1980 Carter announced the Carter Doctrine, threatening force to defend US interests there. SALT 2, signed only months earlier, was never ratified by the Senate, grain sales were stopped, and the USA led a boycott of the Moscow Olympics. The invasion therefore opened the "Second Cold War" and trapped the USSR in a costly war that later pushed Gorbachev towards reform.

Gorbachev's "new thinking" was important because it removed the threat of force that had kept Eastern Europe communist since 1945. Facing economic crisis, he cut defence spending, withdrew from Afghanistan and, in December 1988, told the UN he would reduce Soviet forces. Above all he abandoned the Brezhnev Doctrine. Without the fear of Soviet tanks, people acted: Hungary opened its border, Solidarity won elections in Poland, and on 9 November 1989 the Berlin Wall was opened. Within two years Germany was reunited and the Warsaw Pact had dissolved.` }),
    /* ---------- Paper 2 · Booklet B ---------- */
    T('h-p2-why-wolsey', 'Paper 2 · Henry VIII (Booklet B)', 'Q2 · Explain why (12)', 'The fall of Wolsey', 'Explain why Wolsey fell from power in 1529. (12 marks)', ['You may use the following in your answer: the annulment; Anne Boleyn.', 'You must also use information of your own.'], why(
`The most important reason for Wolsey's fall was his failure to obtain the annulment, because it was the one thing Henry most wanted. Henry needed a male heir, and Catherine's only surviving child was Mary. Wolsey arranged a secret court in 1527 and the legatine court at Blackfriars in 1529, but in July 1529 Campeggio adjourned the case without a verdict. Wolsey's whole value to Henry rested on getting results, so this failure left him exposed.

His failure gave his enemies their chance. Anne Boleyn blamed Wolsey for the delay, and the Boleyn faction, including her uncle the Duke of Norfolk, turned Henry against him. Many nobles already resented a butcher's son who held so much power and wealth, so they were eager to bring him down.

My own third reason is foreign policy. Wolsey's diplomacy had left the Pope under the control of Charles V after the Sack of Rome in 1527, which is why the annulment was blocked. Then in August 1529 the Treaty of Cambrai made peace between France and Charles V without England, showing Wolsey's policy had failed.

These causes were linked: foreign-policy failure explains the annulment failure, which let faction destroy him. In October 1529 he was charged with praemunire and lost the Great Seal.`)),
    T('h-p2-why-pog', 'Paper 2 · Henry VIII (Booklet B)', 'Q2 · Explain why (12)', 'Causes of the Pilgrimage of Grace', 'Explain why the Pilgrimage of Grace broke out in 1536. (12 marks)', ['You may use the following in your answer: the dissolution of the monasteries; taxation.', 'You must also use information of your own.'], why(
`The main reason the north rose was religious change, above all the dissolution of the monasteries. The 1536 Act closed the smaller monasteries, those worth under £200 a year, and many in the north were among them. Rumours spread that parish churches would lose their treasures and that holy days would be cut. Because people saw these changes as an attack on their faith, the rebels called their rising a "pilgrimage" and marched under the banner of the Five Wounds of Christ.

Economic grievances made the anger worse. Henry's government had demanded taxes in peacetime, and there had been a poor harvest. Northern monasteries had given alms, hospitality and work, so their closure was an economic blow as well as a religious one.

Political grievances also mattered. The pilgrims blamed "evil councillors" such as Cromwell, a low-born minister, and heretical bishops such as Cranmer. Some also objected that Princess Mary had been declared illegitimate. This let them claim loyalty to the King while attacking his policies.

These causes combined: the dissolution was religious, economic and political all at once, which is why it united nobles, gentry and commons. Robert Aske led about 30,000 rebels who took York on 16 October 1536.`)),
    T('h-p2-far-foreign', 'Paper 2 · Henry VIII (Booklet B)', 'Q3 · How far do you agree? (16)', 'Wolsey\'s foreign policy', '"Wolsey\'s foreign policy was a failure." How far do you agree? Explain your answer. (16 marks)', ['You may use the following in your answer: the Treaty of London (1518); the Amicable Grant (1525).', 'You must also use information of your own.'], far(
`Wolsey's foreign policy won England prestige far beyond its real power, but judged by results rather than show, it ended in failure, so I largely agree.

There were real successes. The Treaty of London in October 1518 was a non-aggression pact signed by leading European states, and Wolsey placed Henry at its centre as Europe's peacemaker. The Field of the Cloth of Gold in June 1520 displayed Henry's magnificence to Francis I. For a small kingdom, this was remarkable influence.

However, the successes were about image, not gains. The secret Treaty of Bruges (1521) tied England to Charles V and brought expensive wars in 1522–23 with almost nothing won. When Charles crushed France at Pavia in 1525, Henry hoped to seize French lands, but the Amicable Grant, demanded without Parliament, provoked a revolt and was abandoned. Wolsey had to make peace with France in the Treaty of the More.

Most damaging, his policy collapsed when it mattered most. After the Sack of Rome in 1527, the Pope was in Charles V's power, which made the annulment almost impossible. Then in 1529 the Treaty of Cambrai made peace between France and Charles without England.

Overall, Wolsey achieved prestige in 1518–20, but by 1529 England was isolated and the King's Great Matter was blocked. Judged by results, his policy failed.`)),
    T('h-p2-far-diss', 'Paper 2 · Henry VIII (Booklet B)', 'Q4 · How far do you agree? (16)', 'Why the monasteries were dissolved', '"The main reason for the dissolution of the monasteries was Henry VIII\'s need for money." How far do you agree? Explain your answer. (16 marks)', ['You may use the following in your answer: the Valor Ecclesiasticus (1535); the Court of Augmentations.', 'You must also use information of your own.'], far(
`Money was the main reason for the dissolution, but the break with Rome made it possible and religious arguments made it acceptable, so I mostly agree.

The evidence for money is strong. Henry was short of funds, and the Valor Ecclesiasticus of 1535 showed the enormous wealth of the Church. The dissolution followed straight after, in 1536 and 1539, and the Court of Augmentations was created in 1536 specifically to manage the land and income. Much land was later sold to pay for wars, showing that the Crown valued the cash.

However, power was also a reason. Monks owed loyalty to the Pope, so after the Act of Supremacy of 1534 they were a potential source of opposition. Closing them removed that threat — and the Pilgrimage of Grace in 1536 showed how strongly people could defend them.

Religion mattered too. Cromwell sympathised with reformers who saw relics and pilgrimages as superstition, and his visitors reported abuses to justify closure, even if their reports were exaggerated. Selling land to nobles and gentry also gave them a stake in the Reformation.

Overall, money explains the timing and scale of the dissolution, which is why I agree it was the main reason; but without the break with Rome it could not have happened, and religious arguments helped justify it.`)),
    /* ---------- Paper 3 ---------- */
    T('h-p3-why-challenges', 'Paper 3 · Weimar and Nazi Germany', 'Q2 · Explain why (12)', 'Challenges to Weimar, 1919–23', 'Explain why the Weimar Republic faced challenges in the years 1919–23. (12 marks)', ['You may use the following in your answer: the Treaty of Versailles; the occupation of the Ruhr.', 'You must also use information of your own.'], why(
`The Treaty of Versailles was the root of the Republic's problems, because it linked democracy with defeat and humiliation. Germany lost about 13% of its territory, its army was cut to 100,000 men, and Article 231 blamed it for the war. Because the Republic's politicians had signed the armistice and the treaty, nationalists called them the "November criminals" and spread the myth of the "stab in the back".

This anger fuelled violent challenges from both extremes. From the left, the Spartacists tried to seize Berlin in January 1919. From the right, the Freikorps marched on Berlin in the Kapp Putsch of March 1920; the army refused to stop them, and only a general strike saved the government. Right-wing extremists murdered politicians such as Walther Rathenau in 1922.

Economic crisis followed. When Germany missed reparations payments, France and Belgium occupied the Ruhr in January 1923. The government paid striking workers by printing money, causing hyperinflation: a loaf cost 200,000 million marks by November. Savings were wiped out, and many middle-class Germans lost faith in the Republic.

These challenges were connected: reparations from the treaty led to the Ruhr crisis, and the humiliation of Versailles fed the extremists. Versailles was therefore the most important cause.`)),
    T('h-p3-why-chancellor', 'Paper 3 · Weimar and Nazi Germany', 'Q2 · Explain why (12)', 'How Hitler became chancellor', 'Explain why Hitler was able to become chancellor in January 1933. (12 marks)', ['You may use the following in your answer: the Depression; von Papen.', 'You must also use information of your own.'], why(
`The Depression was the essential precondition, because it turned the Nazis into a mass party. After the Wall Street Crash in October 1929, American loans were recalled and unemployment rose to about six million by 1932. Desperate voters turned to the Nazis' promises of "work and bread", and Nazi seats rose from 12 in 1928 to 230 in July 1932, making them the largest party.

Nazi methods turned despair into votes. Goebbels' propaganda offered something to every group, Hitler appeared as a strong leader, and the SA made the party look disciplined while fighting communists. The growth of the Communists frightened business leaders and the middle classes, who saw Hitler as a barrier against revolution.

Yet votes alone did not make Hitler chancellor: Nazi seats actually fell to 196 in November 1932. The decisive step was the intrigue of the conservative elite. Papen had little Reichstag support, and Schleicher also failed to govern. In January 1933 Papen made a deal with Hitler and persuaded President Hindenburg that Hitler could be controlled, with Papen as vice-chancellor and few Nazis in the cabinet.

So the Depression gave Hitler mass support, but it was Papen's miscalculation that put him in power on 30 January 1933.`)),
    T('h-p3-int-rise', 'Paper 3 · Weimar and Nazi Germany', 'Q3d · How far do you agree with Interpretation 2? (16 + 4 SPaG)', 'Why Nazi support grew, 1929–32', 'How far do you agree with Interpretation 2 about the reasons for the growth in Nazi support in the years 1929–32? Explain your answer, using both interpretations and your knowledge of the historical context. (16 marks, plus 4 for SPaG and specialist terminology)', null,
      { mins: 25, planMins: 4, marks: 20, minWords: 150, words: 450, plan: PLAN.int, check: C3D.concat(SPAG), extract: ib('i-rise'), extractTitle: 'Practice interpretations written for this app', model:
`I partly agree with Interpretation 2: the Nazis exploited the crisis far better than their rivals, but without the Depression they would not have had a crisis to exploit.

Interpretation 2 argues that the Nazis "exploited it better than anyone", stressing propaganda, Hitler's leadership and the SA. My knowledge supports this. Goebbels designed propaganda for every group — farmers, workers, women and the middle class — and in 1932 Hitler flew from city to city to address vast rallies. The SA's marches and soup kitchens made the party look strong and caring, which other parties could not match.

However, Interpretation 1 is convincing that the Depression came first. Nazi seats rose from 12 in 1928 to 107 in 1930 and 230 in July 1932, rising with unemployment, which reached about six million. The Communists also grew, showing that economic despair drove voters to extremes generally. And when the economy began to recover, Nazi seats fell to 196 in November 1932.

Interpretation 2 also leaves out fear of communism. Business leaders and the middle classes backed the Nazis as a barrier against revolution, which was a reaction to the crisis rather than a product of Nazi skill.

Overall, the Depression was the necessary condition and Nazi methods were the means. Interpretation 2 explains why it was the Nazis, rather than another party, who benefited — but not why the opportunity existed. So I only partly agree.` }),
    T('h-p3-int-consent', 'Paper 3 · Weimar and Nazi Germany', 'Q3d · How far do you agree with Interpretation 2? (16 + 4 SPaG)', 'Why there was little opposition, 1933–39', 'How far do you agree with Interpretation 2 about why there was little opposition to the Nazi regime in the years 1933–39? Explain your answer, using both interpretations and your knowledge of the historical context. (16 marks, plus 4 for SPaG and specialist terminology)', null,
      { mins: 25, planMins: 4, marks: 20, minWords: 150, words: 450, plan: PLAN.int, check: C3D.concat(SPAG), extract: ib('i-consent'), extractTitle: 'Practice interpretations written for this app', model:
`I largely agree with Interpretation 2, because for most Germans the regime offered real benefits while its terror was aimed mainly at others — though consent and fear were closely linked.

Interpretation 2 argues that most Germans "did not want to resist" because the Nazis delivered jobs, order and pride. My knowledge supports this: unemployment fell from about six million in 1933 to under half a million by 1939, Strength Through Joy offered cheap holidays, and the 1936 Olympics boosted national pride. The 1934 plebiscite approving Hitler as Führer showed about 90% support.

Its claim that terror was aimed at minorities and committed opponents is also supported. The Gestapo was small and relied on ordinary people informing on others, which suggests cooperation rather than universal fear.

However, Interpretation 1 rightly stresses fear. Dachau opened in March 1933 for political opponents, trade unions and other parties were banned in 1933, and the Night of the Long Knives showed that even powerful Nazis could be murdered. When pastors such as Niemöller spoke out, they were arrested.

Interpretation 2's phrase "most Germans" is carefully chosen: it narrows its focus to ordinary citizens, so it can play down the terror felt by opponents and minorities.

Overall, I mostly agree with Interpretation 2: the regime's popularity explains why most Germans conformed, but fear meant that those who might have opposed it stayed silent.` })
  ];
})();
