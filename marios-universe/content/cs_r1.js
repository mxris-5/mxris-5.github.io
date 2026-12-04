/* Mario's Universe — Computer Science Regions 1–2: Systems architecture (1.1) and Memory & storage (1.2.1–1.2.2). */
(function () {
  const { V, Q, bank, ids, register, ri, pick, num } = window.CSQ;
  const L = window.MU_LEARN = window.MU_LEARN || {};
  const learn = (id, read, example, watch) => { L[id] = { read, example, watch }; };

  /* ================= 1.1.1 The CPU ================= */
  const fde = bank('cpu-fde', [
    Q(1, 'What is the main purpose of the CPU?', 'To process data and instructions', ['To store files when the power is off', 'To display images on the screen', 'To connect the computer to a network'], 'The CPU (Central Processing Unit) fetches, decodes and executes instructions — it processes data.'),
    Q(1, 'Which three stages does the CPU repeat over and over?', 'Fetch, decode, execute', ['Input, process, output', 'Fetch, store, delete', 'Decode, compile, run'], 'The fetch–decode–execute cycle runs continuously while the computer is on.'),
    Q(1, 'Where are the instructions that the CPU fetches held?', 'Main memory (RAM)', ['The monitor', 'The keyboard', 'The network card'], 'Running programs are loaded into RAM. The CPU fetches each instruction from there.'),
    Q(2, 'What happens in the FETCH stage?', 'The next instruction is copied from memory into the CPU', ['The control unit works out what the instruction means', 'The instruction is carried out', 'The result is saved to the hard drive'], 'Fetch = copy the next instruction from main memory into the CPU.'),
    Q(2, 'What happens in the DECODE stage?', 'The control unit works out what the instruction means', ['The next instruction is copied from memory into the CPU', 'The ALU stores the result in RAM', 'The program is saved to secondary storage'], 'Decode = the control unit interprets the instruction so the CPU knows what to do.'),
    Q(2, 'What happens in the EXECUTE stage?', 'The instruction is carried out', ['The instruction is copied into the CPU', 'The instruction is translated into binary', 'The computer is switched off'], 'Execute = do it: e.g. a calculation in the ALU, or loading or storing data.'),
    Q(2, 'How often does the CPU carry out the fetch–execute cycle?', 'Continuously — billions of times a second', ['Once, each time the computer is switched on', 'Only when the user presses a key or clicks', 'Once for every program that is opened'], 'A 3 GHz CPU has 3 billion clock cycles every second, and the cycle repeats non-stop.'),
    Q(3, 'Which register holds the address of the next instruction to be fetched?', 'Program Counter (PC)', ['Accumulator', 'Memory Data Register (MDR)', 'Cache'], 'The Program Counter always points to the next instruction in memory.', { m: 1 }),
    Q(3, 'After an instruction is fetched, what happens to the Program Counter?', 'It goes up by 1 to point to the next instruction', ['It is reset to 0', 'It stores the result of the calculation', 'It is copied into the accumulator'], 'The PC is incremented so the next fetch gets the following instruction.', { m: 1 })
  ]);
  const comp = bank('cpu-comp', [
    Q(1, 'What does ALU stand for?', 'Arithmetic Logic Unit', ['Automatic Logic Unit', 'Arithmetic Load Unit', 'Advanced Logic Utility'], 'ALU = Arithmetic Logic Unit.'),
    Q(1, 'What does CU stand for (part of the CPU)?', 'Control Unit', ['Central Unit', 'Calculation Unit', 'Cache Unit'], 'CU = Control Unit.'),
    Q(1, 'Which part of the CPU does calculations and logical comparisons?', 'Arithmetic Logic Unit (ALU)', ['Control Unit (CU)', 'Cache memory', 'Memory Address Register (MAR)'], 'The ALU does arithmetic (add, subtract) and logic (compare, AND, OR).'),
    Q(2, 'What is the job of the control unit?', 'It decodes instructions and sends signals to control the CPU', ['It carries out every calculation and comparison in the CPU', 'It keeps program data safe when the power is switched off', 'It stores the address of the next instruction to be fetched'], 'The CU decodes instructions and coordinates (controls) the other parts of the CPU.'),
    Q(2, 'What is cache?', 'Small, very fast memory in the CPU for frequently used data', ['Large, slow storage that keeps files when the power is off', 'A register that holds the result of the last sum', 'The part of the CPU that decodes instructions'], 'Cache holds frequently used data and instructions so the CPU does not have to wait for RAM.'),
    Q(2, 'Why can the CPU get data from cache faster than from RAM?', 'Cache is inside the CPU and uses faster memory', ['Cache is much bigger than RAM', 'Cache is stored on the hard drive', 'Cache keeps its data when the power is off'], 'Cache is physically closer (on the CPU chip) and is built from faster memory than RAM.'),
    Q(2, 'What are registers?', 'Tiny, super-fast memory locations inside the CPU', ['Large memory chips plugged into the motherboard', 'Files that store the user\'s settings and passwords', 'Sections of the hard drive used as extra memory'], 'Registers each hold one value the CPU is working with right now.'),
    Q(3, 'Which of these is a LOGICAL operation done by the ALU?', 'Comparing two numbers to see which is bigger', ['Fetching the next instruction from RAM', 'Decoding an instruction', 'Saving a file to the SSD'], 'Logical operations include comparisons (>, <, =) and AND/OR/NOT.', { m: 1 }),
    Q(3, 'Cache is split into levels. Which statement is true?', 'Level 1 is the smallest and fastest', ['Level 3 is the smallest and fastest', 'All levels are on the hard drive', 'Level 1 is the largest and slowest'], 'L1 cache is tiny and very fast; L2 and L3 are bigger but slower.', { m: 1 })
  ]);
  const vn = bank('cpu-vn', [
    Q(1, 'In Von Neumann architecture, where are data and instructions stored?', 'Together in the same memory', ['In two separate memories', 'Instructions in the CPU, data on the hard drive', 'Only in the cache'], 'Von Neumann: one memory holds both the program instructions and the data.'),
    Q(1, 'Which of these is NOT a register?', 'ALU', ['MAR', 'MDR', 'Program Counter'], 'The ALU is a processing unit. MAR, MDR, PC and the accumulator are registers.'),
    Q(2, 'What does the MAR (Memory Address Register) hold?', 'The address of the memory location being read or written', ['The data that has just been fetched from memory', 'The result of the last calculation', 'Every instruction in the program'], 'MAR = an ADDRESS: where in memory to read from or write to.'),
    Q(2, 'What does the MDR (Memory Data Register) hold?', 'The data or instruction fetched from, or going to, memory', ['The address of the memory location being read or written', 'The address of the next instruction to be fetched', 'The number of clock cycles completed so far'], 'MDR = DATA: whatever has just been read from memory, or is about to be written.'),
    Q(2, 'What does the accumulator hold?', 'The result of calculations done by the ALU', ['The address of the next instruction', 'The address of the location being accessed', 'The boot-up instructions'], 'The accumulator stores the results of the ALU\'s calculations.'),
    Q(2, 'What does the Program Counter hold?', 'The address of the next instruction to be fetched', ['The result of the last calculation done by the ALU', 'The data that has just been fetched from memory', 'The number of programs currently running'], 'PC = the ADDRESS of the next instruction.'),
    Q(3, 'Which TWO registers hold memory ADDRESSES?', 'MAR and Program Counter', ['MDR and accumulator', 'MAR and MDR', 'Accumulator and Program Counter'], ['MAR: address being read or written.', 'PC: address of the next instruction.', 'MDR and accumulator hold data.']),
    Q(3, 'Which TWO registers hold DATA (not addresses)?', 'MDR and accumulator', ['MAR and Program Counter', 'MAR and accumulator', 'MDR and Program Counter'], ['MDR: data read from or written to memory.', 'Accumulator: results from the ALU.']),
    Q(3, 'A program\'s instructions and its data are both kept in RAM and fetched one at a time. This design is called…', 'Von Neumann architecture', ['Client-server architecture', 'Peer-to-peer architecture', 'Star architecture'], 'Stored program in the same memory as data = Von Neumann.', { m: 1 })
  ]);
  const cpu = {
    id: 'cs-cpu', title: 'The CPU & Fetch–Execute Cycle', grade: '2–5', spec: ['1.1.1'],
    blurb: 'What the CPU does, its parts, and the four Von Neumann registers.',
    videos: [V('7Up7DIPkTzo', 'The purpose of the CPU — the fetch-execute cycle', ids(fde)), V('hk9LPXzYeT0', 'CPU components and their function', ids(comp)), V('KBmoqwVt4Qg', 'Von Neumann architecture', ids(vn))],
    cards: [
      { title: 'The CPU', lines: ['Central Processing Unit.', 'It processes data and instructions.', 'It repeats: FETCH → DECODE → EXECUTE.'] },
      { title: 'Fetch, decode, execute', lines: ['Fetch: copy the next instruction from RAM.', 'Decode: the CU works out what it means.', 'Execute: carry it out.'] },
      { title: 'ALU and CU', lines: ['ALU: arithmetic and logic (compare, AND, OR).', 'CU: decodes instructions, controls the CPU.'] },
      { title: 'Cache', lines: ['Tiny, very fast memory inside the CPU.', 'Holds frequently used data and instructions.', 'L1 smallest and fastest → L3 biggest and slowest.'] },
      { title: 'Registers that hold ADDRESSES', lines: ['PC: address of the NEXT instruction.', 'MAR: address being read or written.'] },
      { title: 'Registers that hold DATA', lines: ['MDR: data fetched from / sent to memory.', 'Accumulator: results of ALU calculations.'] },
      { title: 'Von Neumann', lines: ['Data AND instructions in the SAME memory.', 'Stored program concept.'] }
    ],
    flash: [
      { f: 'Three stages of the CPU cycle', b: 'Fetch, decode, execute' }, { f: 'ALU does…', b: 'Arithmetic and logical operations' }, { f: 'CU does…', b: 'Decodes instructions and controls the CPU' },
      { f: 'Cache is…', b: 'Small, fast memory in the CPU for frequently used data' }, { f: 'Program Counter holds…', b: 'Address of the next instruction' }, { f: 'MAR holds…', b: 'Address of the memory location being accessed' },
      { f: 'MDR holds…', b: 'Data read from or written to memory' }, { f: 'Accumulator holds…', b: 'Results of ALU calculations' }, { f: 'Von Neumann means…', b: 'Data and instructions stored together in the same memory' }
    ],
    gens: [...fde, ...comp, ...vn]
  };
  learn('cs-cpu', [
    'The CPU (Central Processing Unit) is the part of the computer that processes data and instructions. It does this by repeating the fetch–decode–execute cycle billions of times a second.',
    'Fetch: the next instruction is copied from main memory (RAM) into the CPU. Decode: the control unit works out what the instruction means. Execute: the instruction is carried out — for example, the ALU does a calculation.',
    'Inside the CPU: the ALU (Arithmetic Logic Unit) does maths and comparisons. The CU (Control Unit) decodes instructions and controls everything else. Cache is a tiny, very fast memory that keeps frequently used data close to the CPU. Registers are tiny memory locations for the values being worked on right now.',
    'Von Neumann architecture stores data and instructions together in the same memory. It uses four key registers. Two hold ADDRESSES: the Program Counter (address of the next instruction) and the MAR (address being read or written). Two hold DATA: the MDR (data going to or from memory) and the accumulator (results of calculations).'
  ], { q: 'Which register holds the address of the next instruction, and what happens to it after a fetch?', steps: ['The next instruction\'s address is in the Program Counter.', 'Once that instruction is fetched, the PC goes up by 1.'], a: 'Program Counter — it is incremented by 1' },
  'Exams often ask whether a register holds DATA or an ADDRESS. PC and MAR = address. MDR and accumulator = data.');

  /* ================= 1.1.2 CPU performance ================= */
  const perfB = bank('perf', [
    Q(1, 'What does clock speed measure?', 'How many fetch–execute cycles happen per second', ['How much data the CPU\'s cache is able to store', 'How many cores the CPU is able to use at once', 'How fast the data on the hard drive can be read'], 'Clock speed = cycles per second. 1 Hz = 1 cycle per second.'),
    Q(1, 'Clock speed is measured in…', 'Hertz (e.g. GHz)', ['Bytes (e.g. GB)', 'Pixels', 'Bits per sample'], 'GHz = gigahertz = billions of cycles per second.'),
    Q(1, 'What is a core?', 'A processing unit that can fetch, decode and execute on its own', ['A small, fast memory that stores frequently used instructions', 'A register that holds the address of the next instruction', 'A memory chip on the motherboard that holds running programs'], 'A quad-core CPU has four cores, so it can work on four instructions at once.'),
    Q(2, 'Why does a bigger cache usually improve performance?', 'More data can be kept close to the CPU, so it waits on RAM less', ['The clock speed automatically goes up when cache is added', 'Extra cache adds more cores, so more tasks run at once', 'A bigger cache makes the RAM larger, so less VM is needed'], 'Fewer slow trips to RAM = faster processing.'),
    Q(2, 'Why does doubling the number of cores NOT always double performance?', 'Some programs can\'t be split into tasks that run at the same time', ['Each core has to run at half speed when more cores are added', 'Adding extra cores switches the CPU\'s cache off completely', 'Operating systems are only ever able to use one core at a time'], 'If a program has to run step by step, the extra cores sit idle.'),
    Q(2, 'Which change makes a CPU execute more instructions per second on a single task?', 'Increasing the clock speed', ['Adding more secondary storage', 'Using a larger monitor', 'Installing a faster network card'], 'Higher clock speed = more cycles each second.'),
    Q(3, 'CPU A: 4 cores, 3.0 GHz. CPU B: 4 cores, 3.6 GHz. Same cache. Which is likely faster?', 'CPU B — it carries out more cycles each second', ['CPU A — a lower clock speed means fewer errors', 'Neither — only the cache affects speed', 'CPU A — it has more cores'], ['Cores and cache are the same, so clock speed decides.', '3.6 GHz = 3.6 billion cycles per second, more than 3.0 billion.']),
    Q(3, 'Why can a very high clock speed cause problems?', 'The CPU gets hotter and needs better cooling', ['It shrinks the cache, so more trips to RAM are needed', 'It stops the computer from running more than one program', 'It makes the RAM non-volatile, so data cannot be changed'], 'Overclocking makes more heat, which can make the CPU unstable.'),
    Q(3, 'A program can only run one step at a time. Which CPU will usually run it faster?', '1 core at 4 GHz', ['2 cores at 2 GHz', '4 cores at 1 GHz', 'They will all be exactly the same'], ['The program can only use one core.', 'So the core with the highest clock speed wins: 4 GHz.'])
  ]);
  const clk = { id: 'perf-hz', level: 2, make() { const g = ri(12, 48) / 10, cyc = Math.round(g * 10) * 1e8;
    return num(`A CPU has a clock speed of ${g} GHz. How many clock cycles is that per second? (1 GHz = 1,000,000,000 Hz)`, cyc,
      [`Hz = cycles per second. Giga = 1,000,000,000.`, `${g} × 1,000,000,000 = ${cyc.toLocaleString('en-GB')}`]); } };
  const perf = {
    id: 'cs-perf', title: 'CPU Performance', grade: '3–5', spec: ['1.1.2'],
    blurb: 'Clock speed, cache size and number of cores.',
    videos: [V('pZs_jfoxNLA', 'Characteristics of CPUs', [...ids(perfB), 'perf-hz'])],
    cards: [
      { title: 'Clock speed', lines: ['Number of fetch–execute cycles per second.', 'Measured in Hz. 3 GHz = 3 billion per second.', 'Higher → more instructions per second.'] },
      { title: 'Cache size', lines: ['Bigger cache → more data kept close to the CPU.', 'Fewer slow trips to RAM → faster.'] },
      { title: 'Number of cores', lines: ['Each core processes instructions on its own.', 'More cores → more tasks at the same time.', 'Only helps if the program can be split up.'] },
      { title: 'Comparing CPUs', lines: ['Change one thing at a time.', 'Same cores and cache? Higher GHz wins.', 'Watch out: more heat at high clock speeds.'] }
    ],
    flash: [{ f: 'Clock speed is…', b: 'Number of cycles per second (Hz)' }, { f: '2.5 GHz =', b: '2,500,000,000 cycles per second' }, { f: 'Why does more cache help?', b: 'Less waiting for slower RAM' },
      { f: 'Why don\'t more cores always help?', b: 'Not all programs can be split into parallel tasks' }, { f: 'A core is…', b: 'An independent processing unit' }, { f: 'Downside of high clock speed', b: 'More heat' }],
    gens: [...perfB, clk]
  };
  learn('cs-perf', [
    'Three things affect how fast a CPU works: clock speed, cache size and the number of cores.',
    'Clock speed is the number of fetch–execute cycles each second, measured in hertz. A 3.5 GHz CPU does 3.5 billion cycles a second. A higher clock speed means more instructions per second, but also more heat.',
    'Cache is fast memory inside the CPU. A bigger cache can hold more of the data and instructions the CPU needs, so it waits on slower RAM less often.',
    'Each core can fetch, decode and execute instructions on its own, so a quad-core CPU can work on four things at once. But more cores only help if the program can be split into parts that run at the same time.'
  ], { q: 'A CPU runs at 2.8 GHz. How many cycles is that per second?', steps: ['Giga means 1,000,000,000.', '2.8 × 1,000,000,000'], a: '2,800,000,000' },
  'When comparing two CPUs in an exam, explain the effect: say what the difference allows the CPU to do, not just "it is faster".');

  /* ================= 1.1.3 Embedded systems ================= */
  const embB = bank('emb', [
    Q(1, 'What is an embedded system?', 'A computer built into a larger device to do one dedicated job', ['A general-purpose computer, such as a laptop or desktop PC', 'A computer that can run any app the user chooses to install', 'A group of computers connected together to share resources'], 'Embedded = inside another device, with one specific job.'),
    Q(1, 'Which of these is an example of an embedded system?', 'The controller in a washing machine', ['A desktop PC', 'A laptop', 'A tablet that runs many apps'], 'Washing machines, microwaves and car engine controllers contain embedded systems.'),
    Q(1, 'Which device most likely contains an embedded system?', 'A digital central-heating thermostat', ['A wooden kitchen chair', 'A paper notebook and pen', 'A printed road map'], 'A thermostat has a small computer that does one job: control the heating.'),
    Q(2, 'Which is a typical characteristic of an embedded system?', 'Low power use and small size', ['Runs any software the user installs', 'Needs a large monitor and keyboard', 'Uses lots of power and large storage'], 'Embedded systems are small, cheap, low-power and dedicated.'),
    Q(2, 'Why are embedded systems usually very reliable?', 'They do one task, so their software can be tested thoroughly', ['They have lots of cores, so one can take over if one fails', 'Their programs are kept on removable USB drives for backups', 'Their users install new updates for them every single day'], 'One simple, dedicated job = easier to test and less to go wrong.'),
    Q(2, 'Where is the program in an embedded system usually stored?', 'In ROM or flash memory', ['On a DVD', 'Only in cache', 'In virtual memory'], 'The program is fixed, so it is kept in non-volatile ROM or flash.'),
    Q(3, 'Why is a smartphone NOT usually called an embedded system?', 'It is general purpose — users can install apps for many tasks', ['It has no CPU inside it, so it cannot process instructions', 'It cannot connect to the internet without a separate router', 'It has no memory, so it cannot store any programs or data'], 'Embedded systems do one dedicated job. A smartphone does many.'),
    Q(3, 'Why would a car maker use embedded systems to control the brakes?', 'They are small, cheap to mass-produce and reliable at one job', ['They let drivers install new games and apps on the car\'s brakes', 'They need a large screen and keyboard to work, so drivers can type', 'They use lots of power, which makes the braking much stronger'], 'Small size, low cost, low power and reliability are why devices use embedded systems.')
  ]);
  const embedded = {
    id: 'cs-embedded', title: 'Embedded Systems', grade: '2–4', spec: ['1.1.3'],
    blurb: 'Small computers inside bigger devices, built for one job.',
    videos: [V('WR242RfnsIo', 'Embedded systems', ids(embB))],
    cards: [
      { title: 'Embedded system', lines: ['A computer inside a larger device.', 'Does ONE dedicated job.'] },
      { title: 'Examples', lines: ['Washing machine, microwave, dishwasher.', 'Car engine management, anti-lock brakes.', 'Thermostat, traffic lights, smart TV remote.'] },
      { title: 'Characteristics', lines: ['Small and low power.', 'Cheap to mass-produce.', 'Very reliable.', 'Program kept in ROM / flash.'] },
      { title: 'NOT embedded', lines: ['General-purpose computers: PCs, laptops, phones.', 'You can install lots of different software on them.'] }
    ],
    flash: [{ f: 'Embedded system?', b: 'A computer inside a larger device with one dedicated function' }, { f: 'Two examples', b: 'Washing machine, car brakes (also microwave, thermostat)' },
      { f: 'Why reliable?', b: 'One task, so it can be thoroughly tested' }, { f: 'Typical features', b: 'Small, low power, low cost' }, { f: 'Where is the program stored?', b: 'ROM / flash memory' }, { f: 'Is a laptop embedded?', b: 'No — it is general purpose' }],
    gens: embB
  };
  learn('cs-embedded', [
    'An embedded system is a computer built into a larger device to do one dedicated job. Washing machines, microwaves, central-heating thermostats and the systems that control a car\'s engine and brakes all contain one.',
    'Because they only do one job, embedded systems are usually small, cheap to make in large numbers, low power and very reliable — their software can be tested thoroughly. Their program is usually stored in ROM or flash memory.',
    'A laptop or smartphone is NOT an embedded system: it is general purpose, because you can install software to do many different things.'
  ], { q: 'Give two reasons a microwave uses an embedded system.', steps: ['It only needs to do one job, so a small cheap computer is enough.', 'It must be reliable and use little power.'], a: 'Small and cheap; reliable and low power' },
  'For "explain" questions, link the feature to the device: e.g. "low power, so it is cheap to run all day".');

  register('c1', [cpu, perf, embedded]);

  /* ================= 1.2.1 Primary storage ================= */
  const needP = bank('prim-need', [
    Q(1, 'Why does a computer need primary storage?', 'To hold the data and instructions in use so the CPU can reach them quickly', ['To keep files and programs permanently when the power is switched off', 'To connect the computer to the internet and other devices on a network', 'To hold a copy of every file in case the hard drive stops working'], 'The CPU can only work on data held in primary storage (memory).'),
    Q(1, 'Primary storage is usually made up of…', 'RAM and ROM', ['HDD and SSD', 'DVD and Blu-ray', 'USB and SD card'], 'Primary storage = main memory: RAM and ROM.'),
    Q(2, 'Why can\'t the CPU run programs straight from secondary storage?', 'Secondary storage is far too slow for the CPU', ['Secondary storage is volatile', 'Secondary storage is inside the CPU', 'Secondary storage cannot store programs'], 'Programs are copied into fast RAM first, so the CPU is not kept waiting.'),
    Q(2, 'Which is the fastest for the CPU to access?', 'Registers', ['RAM', 'Solid state drive', 'Hard disk drive'], 'Speed order: registers → cache → RAM → secondary storage.')
  ]);
  const ramrom = bank('prim-ram', [
    Q(1, 'RAM is volatile. What does that mean?', 'It loses its contents when the power is turned off', ['It keeps all its contents even with the power off', 'It can only be read, and can never be written to', 'It is a part of the hard drive used as extra memory'], 'Volatile = needs power to keep its data.'),
    Q(1, 'What does ROM stand for?', 'Read Only Memory', ['Random Only Memory', 'Read Online Memory', 'Rapid Operating Memory'], 'ROM = Read Only Memory.'),
    Q(1, 'What does RAM stand for?', 'Random Access Memory', ['Read Access Memory', 'Rapid Active Memory', 'Random Application Memory'], 'RAM = Random Access Memory.'),
    Q(2, 'What is stored in ROM?', 'The start-up (boot) instructions, e.g. the BIOS', ['The documents you are currently working on', 'The programs that are open and running right now', 'Your photos, music and other saved files'], 'ROM holds the instructions the computer needs to start up.'),
    Q(2, 'What is stored in RAM?', 'The operating system, programs and data currently in use', ['The BIOS instructions needed to start the computer up', 'Files you have saved to look at again next week', 'Only the computer\'s serial number and model name'], 'RAM holds whatever is running right now.'),
    Q(2, 'Which describes ROM?', 'Non-volatile and read-only', ['Volatile and read-write', 'Non-volatile and read-write', 'Volatile and read-only'], 'ROM keeps its contents without power, and you cannot change them.'),
    Q(2, 'Which describes RAM?', 'Volatile and read-write', ['Non-volatile and read-only', 'Non-volatile and read-write', 'Volatile and read-only'], 'RAM loses data without power, and data can be written to it and read from it.'),
    Q(3, 'Why does adding more RAM often make a computer faster?', 'More programs and data fit in RAM, so less virtual memory is used', ['More RAM increases the CPU\'s clock speed, so it runs faster', 'More RAM gives the CPU extra cores to share the work between', 'More RAM makes the hard drive spin faster, so files load quicker'], 'With more RAM, less data has to be swapped to slow secondary storage.')
  ]);
  const vm = bank('prim-vm', [
    Q(1, 'What is virtual memory?', 'Part of secondary storage used as extra RAM when RAM is full', ['Extra RAM chips that are built into the CPU alongside the cache', 'Memory that only exists on a cloud server on the internet', 'A type of ROM that stores the start-up instructions'], 'Virtual memory borrows space on the HDD/SSD to act like RAM.'),
    Q(2, 'When is virtual memory used?', 'When RAM is full', ['When the computer starts up', 'When the internet is slow', 'When the hard drive is full'], 'If programs need more memory than the RAM has, virtual memory is used.'),
    Q(2, 'How does virtual memory work?', 'Data not needed right now is moved from RAM to secondary storage, then back when needed', ['The contents of RAM are copied into ROM so they can be read faster later on', 'All programs and data are moved into cache instead, which is much faster', 'Programs that are not in use are deleted from RAM permanently to free space'], 'Data is swapped between RAM and secondary storage.'),
    Q(3, 'Why does a computer slow down when it uses lots of virtual memory?', 'Secondary storage is much slower than RAM, so swapping takes time', ['Virtual memory uses up the CPU\'s cores, so fewer are free for programs', 'The clock speed is lowered to save power whenever virtual memory is used', 'Virtual memory deletes the cache, so every instruction must come from RAM'], 'Moving data to and from the disk is slow compared with RAM.'),
    Q(3, 'What is the best way to stop a computer relying on virtual memory?', 'Install more RAM', ['Install a bigger hard drive', 'Add a faster network card', 'Use a larger monitor'], 'More RAM means RAM fills up less often.')
  ]);
  const primary = {
    id: 'cs-primary', title: 'Primary Storage: RAM, ROM & Virtual Memory', grade: '2–5', spec: ['1.2.1'],
    blurb: 'Why memory is needed, RAM vs ROM, and how virtual memory works.',
    videos: [V('dhQOkkZXu5w', 'The need for primary storage', ids(needP)), V('Q2pzT6oYPWg', 'RAM and ROM', ids(ramrom)), V('M31SS70Od08', 'Virtual memory', ids(vm))],
    cards: [
      { title: 'Primary storage', lines: ['Main memory: RAM and ROM.', 'Holds what the CPU needs right now.', 'Much faster than secondary storage.'] },
      { title: 'RAM', lines: ['Random Access Memory.', 'Volatile — loses data without power.', 'Read AND write.', 'Holds the OS, programs and data in use.'] },
      { title: 'ROM', lines: ['Read Only Memory.', 'Non-volatile — keeps data without power.', 'Read only.', 'Holds the boot-up instructions (BIOS).'] },
      { title: 'Virtual memory', lines: ['Used when RAM is full.', 'Part of secondary storage acts as RAM.', 'Data not in use is swapped out, then back in.'] },
      { title: 'Why it\'s slow', lines: ['Secondary storage is much slower than RAM.', 'Lots of swapping = the computer slows down.', 'Fix: add more RAM.'] }
    ],
    flash: [{ f: 'Volatile means…', b: 'Loses its data when the power is off' }, { f: 'What is in ROM?', b: 'Boot-up instructions (BIOS)' }, { f: 'What is in RAM?', b: 'OS, programs and data currently in use' },
      { f: 'RAM: volatile or not?', b: 'Volatile' }, { f: 'ROM: volatile or not?', b: 'Non-volatile' }, { f: 'Virtual memory is…', b: 'Secondary storage used as RAM when RAM is full' }, { f: 'Why does VM slow things down?', b: 'Secondary storage is slower than RAM' }],
    gens: [...needP, ...ramrom, ...vm]
  };
  learn('cs-primary', [
    'Primary storage (main memory) holds the data and instructions the CPU is using right now. The CPU can\'t work directly from a hard drive — it is far too slow — so programs are copied into memory first. Primary storage is usually RAM and ROM.',
    'RAM (Random Access Memory) holds the operating system, the programs that are open and their data. It can be read and written, and it is volatile: everything in it is lost when the power goes off.',
    'ROM (Read Only Memory) holds the start-up instructions (the BIOS) the computer needs to boot. It is non-volatile, so it keeps its contents with no power, and it can\'t be changed.',
    'If RAM fills up, the computer uses virtual memory: part of secondary storage acts as extra RAM. Data that is not needed right now is moved out to the disk and swapped back when needed. Because the disk is much slower than RAM, heavy use of virtual memory makes the computer slow. The fix is more RAM.'
  ], { q: 'A computer slows down when lots of apps are open. Explain why.', steps: ['RAM is full, so virtual memory is used.', 'Data is swapped between RAM and secondary storage.', 'Secondary storage is much slower than RAM.'], a: 'Swapping to slow virtual memory' },
  'Don\'t say ROM is "used to store files". It only stores the start-up instructions.');

  /* ================= 1.2.2 Secondary storage ================= */
  const needS = bank('sec-need', [
    Q(1, 'Why is secondary storage needed?', 'To keep data and programs permanently, even with the power off', ['To hold the instructions the CPU is running at this moment', 'To make the CPU carry out more instructions each second', 'To connect devices together so they can share files'], 'Secondary storage is non-volatile, so files are still there next time.'),
    Q(1, 'Secondary storage is…', 'Non-volatile', ['Volatile', 'Inside the CPU', 'Faster than RAM'], 'It keeps data without power.'),
    Q(2, 'Which of these is NOT secondary storage?', 'RAM', ['Hard disk drive', 'USB flash drive', 'Blu-ray disc'], 'RAM is primary storage (main memory).')
  ]);
  const types = bank('sec-type', [
    Q(1, 'Which is an OPTICAL storage medium?', 'Blu-ray disc', ['Hard disk drive', 'USB flash drive', 'SD card'], 'Optical = read with a laser: CD, DVD, Blu-ray.'),
    Q(1, 'Which is a MAGNETIC storage device?', 'Hard disk drive (HDD)', ['Solid state drive (SSD)', 'DVD', 'SD card'], 'Magnetic: hard disk drives and magnetic tape.'),
    Q(1, 'Which is SOLID-STATE storage?', 'USB flash drive', ['Hard disk drive', 'CD', 'Magnetic tape'], 'Solid state (flash): SSD, USB stick, SD card.'),
    Q(2, 'Which type of storage has no moving parts?', 'Solid state', ['Magnetic hard disk', 'Optical disc drive', 'Magnetic tape drive'], 'Solid state uses flash memory chips, so nothing moves.'),
    Q(2, 'Main advantage of an SSD over an HDD?', 'Much faster access to data', ['Much cheaper per gigabyte', 'Bigger capacity for the same price', 'It is volatile'], 'No moving parts = very fast reading and writing.'),
    Q(2, 'Main advantage of an HDD over an SSD?', 'Lower cost per gigabyte', ['Faster access speed', 'More durable when dropped', 'No moving parts'], 'HDDs give lots of capacity cheaply.'),
    Q(2, 'Which describes optical discs?', 'Cheap and portable, but small capacity and easily scratched', ['Very fast to access, with a huge capacity for their price', 'Expensive, but impossible to scratch, bend or damage', 'Volatile, so all their data is lost when unpowered'], 'Great for handing out copies, poor for big or frequently changed data.')
  ]);
  const suit = bank('sec-suit', [
    Q(1, 'Which characteristic means "how much data a device can hold"?', 'Capacity', ['Durability', 'Portability', 'Reliability'], 'Capacity = amount of storage, e.g. 1 TB.'),
    Q(2, 'Which characteristic means "how well a device survives being dropped or knocked"?', 'Durability', ['Reliability', 'Capacity', 'Portability'], 'Durable = hard-wearing.'),
    Q(2, 'Which characteristic means "it keeps storing data correctly over many uses"?', 'Reliability', ['Durability', 'Capacity', 'Speed'], 'Reliable = it works properly every time, for a long time.'),
    Q(2, 'Which characteristic means "how easy it is to carry around"?', 'Portability', ['Capacity', 'Reliability', 'Cost'], 'Portable = small and light.'),
    Q(3, 'A photographer carries 200 GB of photos between clients and the drive gets knocked about. Best choice?', 'Portable SSD', ['Internal hard disk drive', 'Blu-ray discs', 'Magnetic tape'], ['Needs enough capacity (200 GB), portability and durability.', 'An SSD has no moving parts, so it survives knocks.']),
    Q(3, 'A business must back up 50 TB every night as cheaply as possible and keep it for years. Best choice?', 'Magnetic tape', ['Blu-ray discs', 'USB flash drives', 'Portable SSDs'], ['Huge capacity and the lowest cost per GB.', 'Speed is not important for an overnight backup.']),
    Q(3, 'A school wants to give every student a 4 GB video to take home, as cheaply as possible. Best choice?', 'DVD', ['Portable SSD', 'Internal hard disk drive', 'Magnetic tape'], ['A DVD holds about 4.7 GB and costs pennies.', 'Cheap and portable — ideal for handing out copies.']),
    Q(3, 'A laptop must start up quickly and survive bumps on the train. Best main drive?', 'SSD', ['HDD', 'DVD', 'Magnetic tape'], ['Fast access = fast start-up.', 'No moving parts = durable.']),
    Q(3, 'Why do many data centres still use hard disk drives?', 'Huge capacity at a low cost per gigabyte', ['They are faster than SSDs', 'They have no moving parts', 'They are the most portable option'], 'Cost per GB matters most when storing petabytes.')
  ]);
  const secondary = {
    id: 'cs-secondary', title: 'Secondary Storage', grade: '2–5', spec: ['1.2.2'],
    blurb: 'Magnetic, optical and solid state — and picking the right one.',
    videos: [V('FNwA-h_tfPo', 'The need for secondary storage', ids(needS)), V('qIy_wgo03Oo', 'Common types of storage', ids(types)), V('xfDwcdap5LA', 'Suitable storage devices', ids(suit))],
    cards: [
      { title: 'Why secondary storage?', lines: ['Non-volatile: keeps data with no power.', 'Stores the OS, programs and files long term.'] },
      { title: 'Magnetic', lines: ['Hard disk drive, magnetic tape.', '+ Huge capacity, cheap per GB.', '− Moving parts: slower, can break if dropped.'] },
      { title: 'Solid state', lines: ['SSD, USB stick, SD card.', '+ Very fast, durable, light, quiet.', '− More expensive per GB.'] },
      { title: 'Optical', lines: ['CD, DVD, Blu-ray (read by laser).', '+ Very cheap, portable.', '− Small capacity, scratches easily, slow.'] },
      { title: 'Choosing a device', lines: ['Capacity · Speed · Portability', 'Durability · Reliability · Cost', 'Match each to the scenario.'] }
    ],
    flash: [{ f: 'Three types of secondary storage', b: 'Magnetic, optical, solid state' }, { f: 'An example of optical', b: 'CD, DVD or Blu-ray' }, { f: 'An example of magnetic', b: 'Hard disk drive or tape' },
      { f: 'An example of solid state', b: 'SSD, USB stick or SD card' }, { f: 'SSD vs HDD: speed', b: 'SSD is faster' }, { f: 'SSD vs HDD: cost per GB', b: 'HDD is cheaper' }, { f: 'Durability means…', b: 'How well it survives knocks and drops' }],
    gens: [...needS, ...types, ...suit]
  };
  learn('cs-secondary', [
    'Secondary storage keeps data permanently. It is non-volatile, so the operating system, programs and your files are still there when you switch the computer back on.',
    'Magnetic storage (hard disk drives, magnetic tape) gives huge capacity cheaply, but it has moving parts, so it is slower and can be damaged if dropped.',
    'Solid state storage (SSDs, USB sticks, SD cards) uses flash memory with no moving parts. It is fast, durable, light and silent, but costs more per gigabyte.',
    'Optical discs (CD, DVD, Blu-ray) are read by a laser. They are very cheap and portable, but hold little and scratch easily. To choose a device, compare capacity, speed, portability, durability, reliability and cost against what the scenario needs.'
  ], { q: 'A delivery driver needs to store 30 GB of maps in a van that shakes a lot. Which storage, and why?', steps: ['Needs: about 30 GB, must survive vibration.', 'Solid state has no moving parts, so it is durable.'], a: 'Solid state (e.g. SSD or SD card) — durable, no moving parts' },
  'In scenario questions, always say WHY using the scenario\'s words — "no moving parts so it won\'t break when the van shakes".');

  register('c2', [primary, secondary]);
})();
