/* Mario's Universe — Computer Science Regions 5–6: Network security (1.4), Systems software (1.5), Ethical, legal, cultural & environmental impacts (1.6). */
(function () {
  const { V, Q, bank, ids, register } = window.CSQ;
  const L = window.MU_LEARN = window.MU_LEARN || {};
  const learn = (id, read, example, watch) => { L[id] = { read, example, watch }; };

  /* ================= 1.4.1 Threats ================= */
  const attack = bank('thr-att', [
    Q(1, 'What is malware?', 'Software written to damage, disrupt or steal from a computer system', ['Software that finds and removes viruses from a computer system', 'A program that speeds a computer up by tidying its files away', 'Hardware that blocks unwanted traffic coming into a network'], 'Malware = malicious software: viruses, worms, trojans, ransomware, spyware.'),
    Q(1, 'What does ransomware do?', 'Encrypts the user\'s files and demands payment to unlock them', ['Records every key the user presses and sends it on', 'Pretends to be a useful program so it gets installed', 'Floods a web server with requests until it crashes'], 'Paying is no guarantee the files come back.'),
    Q(1, 'What is a brute-force attack?', 'Trying every possible password until the right one is found', ['Tricking a person into giving away their password', 'Flooding a server with so many requests it can\'t cope', 'Typing database code into a website\'s login box'], 'Long, complex passwords and lockouts defeat it.'),
    Q(2, 'What is a trojan?', 'Malware disguised as useful software so the user installs it', ['Malware that copies itself across networks on its own', 'Malware that encrypts files and demands a ransom', 'Software that secretly records what the user types'], 'Named after the Trojan horse.'),
    Q(2, 'How is a worm different from a virus?', 'A worm spreads on its own across networks; a virus needs a file to be run', ['A worm is harmless, while a virus always deletes every file it can', 'A worm only affects phones, while a virus only affects computers', 'A worm needs a user to open it, while a virus spreads by itself'], 'Viruses attach to files; worms self-replicate.'),
    Q(2, 'What is spyware?', 'Malware that secretly records what the user does, e.g. keystrokes', ['Malware that floods a website so real users can\'t reach it', 'Software that scans the network for security weaknesses', 'An email pretending to be from a bank to get details'], 'It sends the stolen data back to the attacker.'),
    Q(2, 'What is a denial of service (DoS) attack?', 'Flooding a server with requests so real users can\'t access it', ['Guessing a user\'s password by trying every combination', 'Secretly recording a user\'s keystrokes as they type', 'Stealing data packets as they travel across a network'], 'A DDoS uses many infected computers (a botnet) at once.'),
    Q(2, 'What is SQL injection?', 'Typing database commands into an input box so the database runs them', ['Sending a fake email to trick someone into clicking a link', 'Installing a program that records every keystroke', 'Trying thousands of passwords until one works'], 'It can reveal, change or delete data in the database.'),
    Q(2, 'What is data interception?', 'Capturing data packets as they travel across a network', ['Flooding a network with traffic until it crashes', 'Guessing passwords by trying every combination', 'Tricking a user into installing a fake program'], 'e.g. using a packet sniffer on unencrypted Wi-Fi.'),
    Q(3, 'A website suddenly becomes unreachable because thousands of computers are sending it requests. What attack is this?', 'A distributed denial of service (DDoS) attack', ['A brute-force attack on the admin password', 'An SQL injection attack on the database', 'A phishing attack on the website\'s users'], 'Many computers flooding one server = DDoS.'),
    Q(3, 'A login form receives: \' OR 1=1 -- . What kind of attack is this?', 'SQL injection', ['Brute force', 'Phishing', 'Denial of service'], 'The input is SQL code designed to trick the database into letting the attacker in.')
  ]);
  const social = bank('thr-soc', [
    Q(1, 'What is social engineering?', 'Tricking people into giving away information or access', ['Building a network for a social media company', 'Writing code that spreads across a network', 'Testing a system for weaknesses with permission'], 'It targets people — the weakest link — rather than computers.'),
    Q(1, 'What is phishing?', 'Fake emails or websites that trick people into giving personal details', ['Trying every possible password until one of them works', 'Flooding a web server with far too many requests', 'Typing SQL commands into a website\'s login box'], 'They often look like they come from a bank or a well-known company.'),
    Q(2, 'Which is a common sign of a phishing email?', 'An urgent request to click a link and confirm your password', ['It is sent by someone who is already in your contacts', 'It contains your full name, spelled correctly', 'It has no links, attachments or requests at all'], 'Also: spelling mistakes, generic greetings, odd sender addresses.'),
    Q(2, 'Someone phones pretending to be from IT support and asks for your password. What is this?', 'Social engineering', ['A brute-force attack', 'A denial of service attack', 'SQL injection'], 'Pretending to be someone trusted to get information is called blagging or pretexting.'),
    Q(3, 'Why is social engineering often more successful than hacking the system directly?', 'People can be tricked more easily than strong security can be broken', ['Social engineering uses faster computers than hacking does', 'It is legal, so attackers can\'t be punished for it', 'Firewalls automatically allow social engineering'], 'Staff training is the main defence.')
  ]);
  const threats = {
    id: 'cs-threats', title: 'Threats to Systems & Networks', grade: '3–6', spec: ['1.4.1'],
    blurb: 'Malware, phishing, brute force, DoS, interception and SQL injection.',
    videos: [V('4f05t8ppJfk', 'Forms of attack', ids(attack)), V('jlvvek8n5g8', 'Threats to networks', ids(social))],
    cards: [
      { title: 'Malware', lines: ['Virus: attaches to files, spreads when run.', 'Worm: copies itself across networks.', 'Trojan: disguised as useful software.', 'Ransomware: encrypts files, demands payment.', 'Spyware: secretly records activity.'] },
      { title: 'Social engineering', lines: ['Tricks PEOPLE into giving access.', 'Phishing: fake emails and websites.', 'Blagging: phoning pretending to be someone trusted.'] },
      { title: 'Brute force', lines: ['Tries every password combination.', 'Stopped by strong passwords and lockouts.'] },
      { title: 'Denial of service', lines: ['Floods a server with requests.', 'Real users can\'t get in.', 'DDoS: from many computers (a botnet).'] },
      { title: 'Interception & SQL injection', lines: ['Interception: capturing packets in transit.', 'SQL injection: database code typed into an input box.'] }
    ],
    flash: [{ f: 'Malware', b: 'Malicious software that damages, disrupts or steals' }, { f: 'Phishing', b: 'Fake emails/websites to steal details' }, { f: 'Brute-force attack', b: 'Trying every password combination' },
      { f: 'DoS attack', b: 'Flooding a server so users can\'t access it' }, { f: 'SQL injection', b: 'SQL code typed into an input field' }, { f: 'Ransomware', b: 'Encrypts files and demands payment' }, { f: 'Social engineering', b: 'Manipulating people to get access or data' }],
    gens: [...attack, ...social]
  };
  learn('cs-threats', [
    'Malware is software written to cause harm. A virus attaches itself to files and spreads when they are opened. A worm copies itself across a network on its own. A trojan pretends to be useful software. Ransomware encrypts your files and demands payment. Spyware secretly records what you do, such as your keystrokes.',
    'Social engineering targets people instead of computers. Phishing uses fake emails or websites to trick people into giving away passwords or bank details. Attackers may also phone pretending to be someone trusted, like IT support.',
    'A brute-force attack tries every possible password. A denial of service attack floods a server with requests so real users can\'t reach it. Data interception means capturing data as it travels across a network. SQL injection means typing database commands into an input box, such as a login form, so the database runs them.'
  ], { q: 'An email says "Your account is locked — click here and enter your password". What is it, and what should you do?', steps: ['It is trying to trick you into giving your password: phishing.', 'Don\'t click. Go to the real website yourself, and report the email.'], a: 'Phishing — don\'t click, report it' },
  'For each threat, know HOW it is done and WHAT the attacker wants (the purpose).');

  /* ================= 1.4.2 Preventing vulnerabilities ================= */
  const prev = bank('prev', [
    Q(1, 'What does a firewall do?', 'Checks network traffic and blocks anything that breaks its rules', ['Scans files and removes viruses it finds on the disk', 'Scrambles data so it can\'t be understood if stolen', 'Stops people physically entering the server room'], 'Firewalls sit between a network and the internet.'),
    Q(1, 'What does anti-malware software do?', 'Scans for known malware and removes or quarantines it', ['Blocks every connection coming from the internet', 'Stops users from choosing weak passwords', 'Tests the network by attacking it with permission'], 'It compares files against a database of known malware.'),
    Q(1, 'What is penetration testing?', 'Authorised, simulated attacks to find weaknesses before criminals do', ['A criminal hacker breaking into a system to steal data', 'Software that scans files and removes any viruses found', 'A rule that forces users to change passwords every month'], 'Pen testers are hired by the organisation itself.'),
    Q(2, 'Why must anti-malware software be updated regularly?', 'New malware appears all the time and must be added to its database', ['Old versions slow the CPU down to half of its normal speed', 'Each update makes the firewall\'s rules stronger as well', 'Without updates, the software starts deleting users\' files'], 'It can only find malware it knows about.'),
    Q(2, 'What are user access levels?', 'Giving each user access only to the files and settings they need', ['Making every user an administrator to save time setting up', 'Letting each user choose any password that they would like', 'The speed of the internet connection each user is given'], 'If an account is attacked, less damage can be done.'),
    Q(2, 'Which is an example of physical security?', 'Locking the server room and using ID card entry', ['Using a firewall to block internet traffic', 'Encrypting the files on a server', 'Installing anti-malware on every computer'], 'Also: CCTV, biometric locks, security guards.'),
    Q(2, 'How does encryption protect stolen data?', 'The data is unreadable without the decryption key', ['It deletes the data once it has been stolen', 'It stops the data from being copied at all', 'It sends an alert to the police automatically'], 'Encryption doesn\'t prevent theft — it makes the stolen data useless.'),
    Q(2, 'Which makes a password strong?', 'Long, with a mix of letters, numbers and symbols', ['Your pet\'s name followed by your birth year', 'A common word that is easy to remember', 'Exactly the same as your other passwords'], 'Long and complex = far too many combinations to brute-force.'),
    Q(3, 'Which method best defends against SQL injection?', 'Validating and sanitising all input before it reaches the database', ['Giving the database a much longer administrator password', 'Locking the door of the room where the server is kept', 'Buying a faster web server that can handle more requests'], 'Stop the dangerous characters ever reaching the database.'),
    Q(3, 'Which method best defends against a brute-force attack?', 'Locking an account after several failed login attempts', ['Installing more RAM in the web server', 'Using a star network topology instead', 'Compressing the file that stores passwords'], 'Plus strong passwords and two-factor authentication.'),
    Q(3, 'A school wants to stop students changing the network settings. Best method?', 'User access levels — students get read-only access to settings', ['Penetration testing — it changes settings back each night', 'Encryption — it stops students seeing the settings menu', 'Anti-malware — it removes students\' accounts'], 'Access levels limit what each type of user can do.')
  ]);
  const prevention = {
    id: 'cs-prevention', title: 'Preventing Vulnerabilities', grade: '3–6', spec: ['1.4.2'],
    blurb: 'Penetration testing, anti-malware, firewalls, access levels, passwords, encryption, physical security.',
    videos: [V('XJEjQN-CEDk', 'Preventing vulnerabilities', ids(prev))],
    cards: [
      { title: 'Penetration testing', lines: ['Authorised, simulated attacks.', 'Finds weaknesses before criminals do.'] },
      { title: 'Anti-malware & firewalls', lines: ['Anti-malware: scans for known malware, removes it. Keep it updated.', 'Firewall: checks traffic in and out, blocks what breaks the rules.'] },
      { title: 'Access levels & passwords', lines: ['Users only get access to what they need.', 'Strong passwords: long, mixed characters.', 'Lockout after failed attempts.'] },
      { title: 'Encryption & physical security', lines: ['Encryption: stolen data is unreadable without the key.', 'Physical: locks, ID cards, biometrics, CCTV.'] }
    ],
    flash: [{ f: 'Firewall', b: 'Monitors traffic and blocks anything that breaks the rules' }, { f: 'Penetration testing', b: 'Authorised simulated attacks to find weaknesses' }, { f: 'Anti-malware', b: 'Detects and removes known malware' },
      { f: 'User access levels', b: 'Users only access what they need' }, { f: 'Stops brute force', b: 'Strong passwords + lockouts' }, { f: 'Stops SQL injection', b: 'Input validation / sanitisation' }, { f: 'Physical security examples', b: 'Locks, ID cards, biometrics, CCTV' }],
    gens: prev
  };
  learn('cs-prevention', [
    'Penetration testing means hiring experts to attack your own system, with permission, so weaknesses are found and fixed before criminals find them.',
    'Anti-malware software scans files and compares them with known malware, then removes or quarantines anything it finds — so it must be kept up to date. A firewall checks the traffic coming into and out of a network and blocks anything that breaks its rules.',
    'User access levels mean each person can only reach what they need, which limits damage if an account is attacked. Strong passwords and account lockouts stop brute-force attacks. Encryption makes stolen data unreadable without the key. Physical security — locks, ID cards, biometrics, CCTV — stops people reaching the hardware.'
  ], { q: 'Explain how a firewall protects a school network.', steps: ['It sits between the school network and the internet.', 'It checks traffic against rules and blocks anything not allowed.'], a: 'Blocks unauthorised traffic in and out' },
  'Match the defence to the threat: brute force → lockouts; SQL injection → validation; interception → encryption.');

  /* ================= 1.5.1 Operating systems ================= */
  const osB = bank('os', [
    Q(1, 'What is the overall purpose of an operating system?', 'To manage the hardware and provide a platform for software to run', ['To scan the computer for viruses and remove any that it finds', 'To translate high-level program code into machine code', 'To compress files so they take up less storage space'], 'e.g. Windows, macOS, iOS, Android, Linux.'),
    Q(1, 'Which of these is an operating system?', 'Android', ['Google Chrome', 'Microsoft Word', 'Spotify'], 'The others are applications that run on an operating system.'),
    Q(1, 'Which is a type of user interface?', 'Graphical user interface (GUI)', ['Peripheral driver interface', 'Fetch-execute interface', 'Packet switching interface'], 'GUIs use windows, icons, menus and a pointer. There are also command-line interfaces.'),
    Q(2, 'What does the OS do in memory management?', 'Decides where programs go in RAM and keeps them separate', ['Deletes programs from RAM every few minutes', 'Moves all programs into ROM when they are closed', 'Stops more than one program from running at a time'], 'It also moves data to virtual memory when RAM is full.'),
    Q(2, 'How does an operating system multitask?', 'It switches the CPU between programs very quickly', ['It runs every program on a different computer', 'It stores every program in the CPU\'s cache', 'It closes each program before opening the next'], 'It switches so fast that programs seem to run at once.'),
    Q(2, 'What is a device driver?', 'Software that lets the OS communicate with a piece of hardware', ['A cable used to connect a printer or scanner to a computer', 'A program that removes viruses from USB sticks when plugged in', 'The technician who installs new hardware for the users'], 'Each printer, graphics card or webcam needs a driver.'),
    Q(2, 'Which is part of user management?', 'Creating accounts and setting each user\'s access rights', ['Choosing the colour scheme and wallpaper of the desktop', 'Deciding where each running program is placed in RAM', 'Translating program code into machine code instructions'], 'Also logins and passwords to keep accounts secure.'),
    Q(2, 'Which is part of file management?', 'Naming, saving, moving and organising files into folders', ['Allocating CPU time to each program that is running', 'Checking network traffic against a set of security rules', 'Converting images and sounds into binary data to store'], 'The OS keeps track of where every file is stored.'),
    Q(3, 'A user plugs in a new webcam and it works straight away. Which OS function made this possible?', 'Peripheral management, using a driver', ['User management, using access rights', 'File management, using folders', 'Memory management, using virtual memory'], 'The OS loaded the right driver for the device.'),
    Q(3, 'Why are drivers needed?', 'Each device works differently, and the driver translates OS instructions for it', ['Drivers raise the CPU\'s clock speed so that the hardware can keep up', 'Drivers encrypt all the data that is sent to and from the device', 'Drivers stop the device from being infected by viruses and worms'], 'The OS can use any hardware that has a driver.')
  ]);
  const os = {
    id: 'cs-os', title: 'Operating Systems', grade: '3–6', spec: ['1.5.1'],
    blurb: 'User interface, memory, peripherals, users and files.',
    videos: [V('tArQQD4SZ7Q', 'The purpose of operating systems', ids(osB)), V('dX9zhaBLJ7w', 'Operating systems 1', ids(osB)), V('feECP9Q21Ow', 'Operating systems 2', ids(osB))],
    cards: [
      { title: 'Operating system', lines: ['Manages the hardware.', 'Runs applications.', 'e.g. Windows, macOS, Android, iOS.'] },
      { title: 'User interface', lines: ['GUI: windows, icons, menus, pointer.', 'Command line: typed commands.'] },
      { title: 'Memory & multitasking', lines: ['Allocates RAM to programs.', 'Uses virtual memory when RAM is full.', 'Switches the CPU between programs.'] },
      { title: 'Peripherals & drivers', lines: ['Manages input/output devices.', 'Drivers translate OS instructions for each device.'] },
      { title: 'Users & files', lines: ['Users: accounts, passwords, access rights.', 'Files: naming, folders, moving, saving.'] }
    ],
    flash: [{ f: 'Five OS functions', b: 'User interface, memory/multitasking, peripherals/drivers, user management, file management' }, { f: 'Device driver', b: 'Lets the OS communicate with hardware' },
      { f: 'Multitasking', b: 'Switching the CPU rapidly between programs' }, { f: 'GUI', b: 'Graphical user interface: windows, icons, menus, pointer' }, { f: 'User management', b: 'Accounts, logins and access rights' }],
    gens: osB
  };
  learn('cs-os', [
    'The operating system (OS) manages the computer\'s hardware and lets applications run. Windows, macOS, Linux, Android and iOS are operating systems.',
    'It provides the user interface — usually a GUI with windows, icons and menus, or a command line. It manages memory: it decides where each program goes in RAM and uses virtual memory when RAM is full. It multitasks by switching the CPU between programs very quickly.',
    'It manages peripherals (printers, keyboards, webcams) using drivers — small programs that translate the OS\'s instructions for each device. It manages users with accounts, passwords and access rights. And it manages files: naming, saving, moving and organising them into folders.'
  ], { q: 'Name the OS function that stops one user opening another user\'s files.', steps: ['It\'s about who is allowed to access what.'], a: 'User management (access rights)' },
  'Learn all five functions by name — exams often ask you to identify one from a description.');

  /* ================= 1.5.2 Utility software ================= */
  const utilB = bank('util', [
    Q(1, 'What is utility software?', 'Software that helps maintain or look after the computer', ['Software for making documents and presentations', 'The hardware that holds the operating system', 'A web browser used to visit websites'], 'Housekeeping tasks: defragmentation, compression, encryption…'),
    Q(1, 'What does encryption software do?', 'Scrambles files so only people with the key can read them', ['Rearranges files on the disk so they load faster', 'Makes files smaller so they use less storage space', 'Copies every file to another drive each night'], 'Protects data if a laptop or drive is stolen.'),
    Q(1, 'What does compression software do?', 'Makes files smaller', ['Makes files unreadable without a key', 'Puts file pieces back next to each other', 'Scans files for viruses'], 'Smaller files save space and send faster.'),
    Q(2, 'What does defragmentation do?', 'Moves the pieces of each file on a hard disk so they sit together', ['Deletes files that haven\'t been used for a long time', 'Scrambles files so hackers can\'t read them', 'Shrinks files by removing repeated data'], 'Fragmented files are spread over the disk, so reading them is slow.'),
    Q(2, 'Why does defragmentation speed up a hard disk drive?', 'The read head moves less, because each file\'s pieces are together', ['It adds extra storage space to the disk by removing gaps', 'It makes the disk spin twice as fast as it did before', 'It moves all the files into RAM, which is faster to read'], 'Less moving around = faster reading.'),
    Q(3, 'Why should you NOT defragment an SSD?', 'SSDs have no moving parts, so it gives no speed gain and wears the drive', ['SSDs always keep their files perfectly organised already', 'Defragmenting an SSD would encrypt all of the files on it', 'SSDs can only be defragmented by their original manufacturer'], 'SSDs access every location equally fast, and extra writes shorten their life.'),
    Q(3, 'Why do files become fragmented on a hard disk?', 'Files are saved, deleted and grow, leaving gaps that new data fills in pieces', ['Viruses deliberately split files into pieces to hide themselves', 'The operating system splits every file into exactly eight pieces', 'Files are compressed each time they are saved, which breaks them up'], 'Over time, files end up scattered across the disk.')
  ]);
  const utility = {
    id: 'cs-utility', title: 'Utility Software', grade: '3–6', spec: ['1.5.2'],
    blurb: 'Encryption, defragmentation and compression — the housekeeping tools.',
    videos: [V('PW_T3UtaMgw', 'Utility system software', ids(utilB))],
    cards: [
      { title: 'Utility software', lines: ['Housekeeping tools that keep a computer running well.'] },
      { title: 'Encryption software', lines: ['Scrambles files using a key.', 'Stolen data is unreadable.'] },
      { title: 'Defragmentation', lines: ['Over time, files on an HDD get split up.', 'Defrag puts each file\'s pieces together.', 'Faster reading. Not needed for SSDs.'] },
      { title: 'Compression software', lines: ['Makes files smaller.', 'Saves space, faster to send.'] }
    ],
    flash: [{ f: 'Utility software', b: 'Software that maintains the computer' }, { f: 'Defragmentation', b: 'Puts the pieces of each file back together on an HDD' }, { f: 'Why defrag?', b: 'Faster file access — less head movement' },
      { f: 'Defrag an SSD?', b: 'No — no benefit, extra wear' }, { f: 'Encryption software', b: 'Scrambles data so only key holders can read it' }],
    gens: utilB
  };
  learn('cs-utility', [
    'Utility software does housekeeping jobs that keep a computer secure and running well.',
    'Encryption software scrambles files so they can only be read by someone with the key. Compression software makes files smaller to save space and make them quicker to send.',
    'Over time, as files are saved, deleted and grow, a hard disk ends up with each file split into pieces in different places (fragmentation). Reading it means the read head has to jump about, which is slow. Defragmentation moves the pieces so each file is stored together and free space is together too. SSDs don\'t need it — they have no moving parts, and extra writing wears them out.'
  ], { q: 'Why does a 5-year-old laptop with a hard disk get faster after defragmenting?', steps: ['Files had become fragmented across the disk.', 'Defragmenting puts each file\'s pieces together, so the head moves less.'], a: 'Files are stored in one place, so they load faster' },
  'Defragmentation does NOT create more space. It reorganises files.');

  register('c5', [threats, prevention, os, utility]);

  /* ================= 1.6.1 Ethics & privacy ================= */
  const issuesB = bank('eth', [
    Q(1, 'What is an ethical issue?', 'Whether something is right or wrong to do', ['Whether something breaks the law', 'How something affects the planet', 'How something changes people\'s traditions'], 'Ethical = morals. Legal = the law. Cultural = society and traditions. Environmental = the planet.'),
    Q(1, 'What is a legal issue?', 'Whether something breaks the law', ['Whether something is morally right or wrong', 'How something affects energy use', 'How something changes the way people live'], 'e.g. hacking, copying software, misusing personal data.'),
    Q(2, 'A company uses AI to decide who gets a job interview, and it rejects more women. What kind of issue is this mainly?', 'Ethical — it is unfair, even if no law is broken', ['Environmental — it uses too much electricity', 'Legal — every use of AI is illegal', 'Cultural — it changes the way people dress'], 'Bias and fairness are ethical concerns (it could also be illegal discrimination).'),
    Q(2, 'Which is a stakeholder?', 'Anyone affected by a technology, e.g. users, staff, the public', ['Only the programmer who wrote the software', 'Only the people who own shares in the company', 'The computer hardware the software runs on'], 'Exam answers should consider different stakeholders\' views.'),
    Q(3, 'Self-driving cars must be programmed to react in a crash. Which issue does this raise most?', 'Ethical — who should the car protect, and who is responsible?', ['Environmental — the cars produce too much e-waste', 'Cultural — people will stop learning to drive at all', 'Legal — cars are not allowed to contain computers'], 'Decisions about harm and blame are ethical.')
  ]);
  const privB = bank('priv', [
    Q(1, 'What is a privacy issue?', 'Personal data being collected, shared or seen without people\'s consent', ['A computer running out of storage space for new files and apps', 'A website loading slowly on an old phone with a weak signal', 'Old computers and phones being thrown into landfill sites'], 'e.g. location tracking, CCTV, social media data.'),
    Q(2, 'Which is an example of a privacy concern?', 'An app tracking your location even when it isn\'t being used', ['A game that needs a fast graphics card to run smoothly', 'A website that is only available in the English language', 'A laptop that uses a lot of electricity when charging'], 'Companies can build detailed profiles from location data.'),
    Q(2, 'Why do companies collect so much personal data?', 'To target adverts and sell data, which makes them money', ['Because the law says they must collect all of it', 'To make their websites load much faster for users', 'Because storing more data improves phone battery life'], 'Personal data is very valuable.'),
    Q(2, 'Which helps protect your privacy online?', 'Checking app permissions and privacy settings', ['Using the same password everywhere', 'Accepting every cookie on every site', 'Posting your address on social media'], 'Limit what you share and who can see it.'),
    Q(3, 'Facial-recognition CCTV can find criminals but watches everyone. What is the main concern?', 'Loss of privacy — innocent people are tracked without consent', ['E-waste — the cameras contain toxic metals when thrown away', 'Cost — the cameras are too cheap to work properly', 'Digital divide — only rich people are filmed by the cameras'], 'Weigh security benefits against privacy.')
  ]);
  const ethics = {
    id: 'cs-ethics', title: 'Ethics & Privacy', grade: '3–6', spec: ['1.6.1'],
    blurb: 'Ethical, legal, cultural and environmental issues, and privacy.',
    videos: [V('NSFjAaGeJfY', 'Investigating technologies', ids(issuesB)), V('6zTOHgTT9qw', 'Privacy issues', ids(privB))],
    cards: [
      { title: 'Four kinds of issue', lines: ['Ethical: right or wrong?', 'Legal: does it break the law?', 'Cultural: how does it change society and how people live?', 'Environmental: how does it affect the planet?'] },
      { title: 'Stakeholders', lines: ['Everyone affected: users, staff, owners, the public.', 'Good answers consider several of them.'] },
      { title: 'Privacy', lines: ['Data collected about us: location, browsing, CCTV, social media.', 'Used for adverts, sold on, or leaked.', 'Protect it: settings, permissions, think before posting.'] }
    ],
    flash: [{ f: 'Ethical issue', b: 'Is it morally right or wrong?' }, { f: 'Legal issue', b: 'Does it break the law?' }, { f: 'Cultural issue', b: 'How it changes society and the way people live' },
      { f: 'Environmental issue', b: 'Impact on the planet' }, { f: 'Stakeholder', b: 'Anyone affected by the technology' }, { f: 'Privacy issue', b: 'Personal data collected or shared without consent' }],
    gens: [...issuesB, ...privB]
  };
  learn('cs-ethics', [
    'New technology raises four kinds of issue. Ethical: is it right or wrong? Legal: does it break the law? Cultural: how does it change society and the way people live? Environmental: how does it affect the planet?',
    'A stakeholder is anyone affected — users, employees, owners, the public. Strong exam answers look at the issue from more than one stakeholder\'s point of view, give both sides, and reach a conclusion.',
    'Privacy is a big concern. Apps, websites, phones and CCTV collect huge amounts of personal data — where we go, what we search, who we talk to. Companies use it for targeted adverts or sell it, and it can be leaked. You can protect yourself with privacy settings, app permissions and by thinking before you post.'
  ], { q: 'A supermarket loyalty card records everything you buy. Give one benefit and one privacy concern.', steps: ['Benefit: personalised discounts.', 'Concern: the shop builds a profile of your habits and may share it.'], a: 'Discounts vs. a detailed profile of your life' },
  'In the long "discuss" question, cover several issue types and stakeholders, then conclude.');

  /* ================= Culture, environment & society ================= */
  const cultB = bank('cult', [
    Q(1, 'What is the digital divide?', 'The gap between people who have access to technology and those who don\'t', ['The split between people who use Windows and people who use Macs', 'The difference between counting in binary and counting in denary', 'The boundary between a local area network and a wide area network'], 'Caused by cost, location, age, skills or disability.'),
    Q(2, 'Which is a cause of the digital divide?', 'Some people can\'t afford devices or fast internet', ['Everyone owns too many phones and tablets', 'Websites are written in hexadecimal code', 'Broadband is too fast in rural areas'], 'Rural areas often have slower connections too.'),
    Q(2, 'Which is a cultural impact of technology?', 'People communicate more through social media than face to face', ['Data centres use huge amounts of electricity every day', 'Old phones contain toxic metals that pollute the soil', 'Hacking into a computer is against the law in the UK'], 'Cultural = how society and the way we live change.'),
    Q(3, 'A bank closes branches and moves everything online. Who is most affected by the digital divide?', 'Older people without internet skills or access', ['Teenagers who use banking apps every day', 'The bank\'s web developers', 'People with fast broadband at home'], 'People without access or skills get left behind.')
  ]);
  const envB = bank('env', [
    Q(1, 'What is e-waste?', 'Thrown-away electronic devices, like old phones and computers', ['Emails that are deleted without ever being read', 'Electricity used up when data is sent over the internet', 'Spam messages that fill up an email inbox'], 'Much of it ends up in landfill or is shipped abroad.'),
    Q(2, 'Why is e-waste harmful to the environment?', 'Devices contain toxic materials that can leak into soil and water', ['Old phones give off dangerous radio waves for ever', 'E-waste makes the internet slower all around the world', 'It uses up IP addresses that can then never be reused'], 'e.g. lead, mercury and other heavy metals.'),
    Q(2, 'Which is a negative environmental impact of technology?', 'Data centres use large amounts of energy', ['Video calls mean people travel less', 'Smart thermostats cut heating waste', 'Online documents save paper'], 'Energy often comes from burning fossil fuels.'),
    Q(2, 'Which is a positive environmental impact of technology?', 'Video calls and remote working mean less travel', ['Phones are replaced every year', 'Mining metals for new devices', 'Leaving devices on standby all the time'], 'Fewer journeys = less pollution.'),
    Q(3, 'Which would most reduce the environmental impact of a school\'s computers?', 'Recycling old devices responsibly and keeping devices longer', ['Buying brand-new computers for every room each year', 'Leaving all the computers switched on overnight', 'Printing every document twice in case one is lost'], 'Reuse, repair and recycle.')
  ]);
  const socB = bank('soc', [
    Q(1, 'Which is a negative impact of technology on employment?', 'Some jobs are replaced by automation and robots', ['More people are needed to make phone calls by hand', 'Every job now needs fewer skills', 'Shops need more staff for every till'], 'Self-service tills, robots in factories, chatbots…'),
    Q(2, 'Which is a positive impact of technology on employment?', 'New jobs are created, e.g. app developers and cyber security', ['Every worker is now able to retire at the age of 30', 'No one ever needs to learn any new skills at work', 'All jobs can now be done without using a computer'], 'Technology also lets people work from home.'),
    Q(2, 'Which is a health concern linked to heavy technology use?', 'Eye strain and poor posture from long screen time', ['Stronger eyesight from looking at screens', 'Faster reaction times from typing', 'Lower stress from constant notifications'], 'Also sleep problems and less exercise.'),
    Q(3, 'Online abuse and the spread of fake news are examples of…', 'Negative impacts of technology on society', ['Environmental impacts of data centres', 'Benefits of social media for democracy', 'Legal requirements of the Computer Misuse Act'], 'Social media can spread harm quickly to millions of people.')
  ]);
  const society = {
    id: 'cs-society', title: 'Culture, Environment & Society', grade: '3–6', spec: ['1.6.1'],
    blurb: 'The digital divide, e-waste, energy, jobs and wellbeing.',
    videos: [V('fHOHOqIdhh8', 'Cultural issues', ids(cultB)), V('g91-xCNv8-E', 'Environmental issues', ids(envB)), V('X_NKAJ9j2Qs', 'Impacts of technology on society', ids(socB))],
    cards: [
      { title: 'Cultural', lines: ['Digital divide: those with vs without technology.', 'Causes: cost, location, age, skills.', 'Changes in communication, shopping, work.'] },
      { title: 'Environmental — bad', lines: ['E-waste with toxic materials.', 'Mining for raw materials.', 'Energy used by devices and data centres.'] },
      { title: 'Environmental — good', lines: ['Less travel (video calls, remote work).', 'Smart tech saves energy.', 'Less paper.'] },
      { title: 'Society', lines: ['Jobs lost to automation, new jobs created.', 'Health: screen time, posture, sleep.', 'Online abuse, fake news, addiction.'] }
    ],
    flash: [{ f: 'Digital divide', b: 'Gap between those with and without access to technology' }, { f: 'E-waste', b: 'Discarded electronic devices' }, { f: 'Why is e-waste harmful?', b: 'Toxic materials leak into soil and water' },
      { f: 'Positive environmental impact', b: 'Less travel through video calls/remote work' }, { f: 'Impact on jobs', b: 'Some replaced by automation; new tech jobs created' }],
    gens: [...cultB, ...envB, ...socB]
  };
  learn('cs-society', [
    'Cultural issues are about how technology changes society. The digital divide is the gap between people who have access to technology and the skills to use it, and those who don\'t — because of cost, where they live, age or disability. As more services move online, people on the wrong side of the divide get left behind.',
    'Environmental issues: making devices uses raw materials and energy; data centres use huge amounts of electricity; and e-waste — thrown-away devices — contains toxic materials that can pollute soil and water. Technology can also help, by cutting travel through video calls and saving energy with smart systems.',
    'Society: automation replaces some jobs but creates new ones. Heavy screen use can cause eye strain, poor posture and sleep problems. Social media can spread online abuse and fake news very quickly.'
  ], { q: 'Give one positive and one negative environmental impact of smartphones.', steps: ['Positive: replace other devices (camera, sat-nav), and less paper.', 'Negative: mining materials, and e-waste when replaced.'], a: 'Fewer devices and less paper vs mining and e-waste' },
  'Always give a specific example, not just "it is bad for the environment".');

  /* ================= Legislation & licences ================= */
  const lawB = bank('law', [
    Q(1, 'Which law protects personal data held by organisations?', 'Data Protection Act 2018', ['Computer Misuse Act 1990', 'Copyright, Designs and Patents Act 1988', 'Freedom of Information Act 2000'], 'It controls how personal data is collected, stored and used.'),
    Q(1, 'Which law makes hacking illegal?', 'Computer Misuse Act 1990', ['Data Protection Act 2018', 'Copyright, Designs and Patents Act 1988', 'Consumer Rights Act 2015'], 'Unauthorised access to computer material is a crime.'),
    Q(1, 'Which law protects people\'s creative work, like music, films and software, from being copied?', 'Copyright, Designs and Patents Act 1988', ['Computer Misuse Act 1990', 'Data Protection Act 2018', 'Equality Act 2010'], 'Copyright applies automatically when the work is created.'),
    Q(2, 'Which is one of the principles of the Data Protection Act 2018?', 'Data must be kept accurate and up to date', ['Data can be kept forever, just in case', 'Data can be used for any purpose at all', 'Data only needs protecting if it is printed'], 'Also: used fairly and lawfully, for a specific purpose, only what\'s needed, not kept longer than needed, kept secure.'),
    Q(2, 'Under the Data Protection Act, what right does a person have?', 'To see the data an organisation holds about them', ['To see the data held about any other person', 'To have a company delete all its customers\' data', 'To read the company\'s source code'], 'This is called a subject access request.'),
    Q(2, 'Which is an offence under the Computer Misuse Act 1990?', 'Unauthorised modification of computer material, e.g. spreading a virus', ['Collecting more personal data about customers than is needed', 'Copying a film and selling copies of it on a market stall', 'Throwing an old laptop away in a landfill site with toxic parts'], 'The three offences: unauthorised access; access with intent to commit further crimes; unauthorised modification.'),
    Q(2, 'Which is an offence under the Copyright, Designs and Patents Act?', 'Copying and sharing a song without permission', ['Guessing a friend\'s password to read their email', 'Keeping customers\' data for longer than needed', 'Hacking into a school network to change grades'], 'Illegal copying and distribution of protected work.'),
    Q(3, 'A student logs into a teacher\'s account using a password they saw, then changes their grades. Which law, and which offences?', 'Computer Misuse Act — unauthorised access and unauthorised modification', ['Data Protection Act — keeping data for too long', 'Copyright Act — copying the teacher\'s work', 'Computer Misuse Act — only the access, as changing grades is allowed'], 'Logging in without permission is access; changing data is modification.'),
    Q(3, 'A company keeps customer records for 20 years "just in case" and doesn\'t protect them. Which law does it break?', 'Data Protection Act 2018', ['Computer Misuse Act 1990', 'Copyright, Designs and Patents Act 1988', 'No law — the data belongs to the company'], 'Data must be kept no longer than necessary and must be kept secure.')
  ]);
  const licB = bank('lic', [
    Q(1, 'What is open-source software?', 'Software whose source code anyone can see and change', ['Software sold in a box from a shop', 'Software that can never be changed by anyone', 'Software that only runs on open networks'], 'Usually free, e.g. Linux, Firefox, LibreOffice.'),
    Q(1, 'What is proprietary software?', 'Software whose source code is kept secret by the company that owns it', ['Software that anyone is allowed to view, modify and share freely', 'Software that is always completely free of charge to download', 'Software written by volunteers for everyone in the community'], 'e.g. Microsoft Office, Adobe Photoshop.'),
    Q(2, 'Which is an advantage of open-source software?', 'It is usually free and can be changed to suit your needs', ['It always comes with a dedicated support team', 'Nobody else is allowed to see how it works', 'It is guaranteed to have no bugs at all'], 'A community of users can also fix and improve it.'),
    Q(2, 'Which is an advantage of proprietary software?', 'It is usually well tested and comes with official support', ['You are free to view and change the source code', 'It is always completely free to download and use', 'Anyone can copy it and give it to all their friends'], 'You pay for a licence, and the company maintains it.'),
    Q(2, 'Which is a disadvantage of open-source software?', 'There may be no official support if something goes wrong', ['You have to pay a large licence fee every year', 'You are not allowed to see the source code', 'It can only be used by large companies'], 'Support comes from the community, which can be less reliable.'),
    Q(2, 'What does a software licence do?', 'Sets out what the user is and isn\'t allowed to do with the software', ['Makes the software run faster on a computer with less RAM', 'Translates the program\'s source code into machine code', 'Proves that the software doesn\'t contain any viruses'], 'e.g. how many devices you may install it on.'),
    Q(3, 'A start-up with little money wants an office suite it can customise. Which licence type?', 'Open source — free, and the code can be modified', ['Proprietary — the code can be modified freely', 'Proprietary — it is always the cheapest option', 'Open source — it comes with guaranteed support'], 'Low cost and the freedom to change it.'),
    Q(3, 'A hospital needs reliable software with guaranteed support for its records. Which licence type?', 'Proprietary — tested, with professional support and updates', ['Open source — anyone can change it, so it is safest', 'Open source — support is always guaranteed by law', 'Proprietary — the hospital can edit the source code'], 'Reliability and support matter most here.')
  ]);
  const law = {
    id: 'cs-law', title: 'Legislation & Software Licences', grade: '4–7', spec: ['1.6.1'],
    blurb: 'Data Protection Act, Computer Misuse Act, Copyright Act, open source vs proprietary.',
    videos: [V('fT_jls9bsoI', 'Legislation', ids(lawB)), V('49IVvPiiGP4', 'Open source vs proprietary', ids(licB))],
    cards: [
      { title: 'Data Protection Act 2018', lines: ['Personal data must be:', 'used fairly, lawfully and transparently;', 'for a specific purpose; only what\'s needed;', 'accurate; kept no longer than needed; kept secure.', 'People can see the data held about them.'] },
      { title: 'Computer Misuse Act 1990', lines: ['1. Unauthorised access to computer material.', '2. … with intent to commit further offences.', '3. Unauthorised modification (e.g. viruses, deleting files).'] },
      { title: 'Copyright, Designs and Patents Act 1988', lines: ['Protects creative work: software, music, films, images.', 'Illegal to copy, share or sell it without permission.'] },
      { title: 'Open source', lines: ['Source code available — can be changed.', '+ Usually free, customisable.', '− Support from the community only.'] },
      { title: 'Proprietary', lines: ['Source code hidden — can\'t be changed or copied.', '+ Tested, official support and updates.', '− Usually costs money.'] }
    ],
    flash: [{ f: 'Law against hacking', b: 'Computer Misuse Act 1990' }, { f: 'Law protecting personal data', b: 'Data Protection Act 2018' }, { f: 'Law protecting creative work', b: 'Copyright, Designs and Patents Act 1988' },
      { f: 'Three CMA offences', b: 'Unauthorised access; with intent to commit further offences; unauthorised modification' }, { f: 'Open source', b: 'Source code available to view and modify' }, { f: 'Proprietary', b: 'Source code hidden; usually paid, with support' }],
    gens: [...lawB, ...licB]
  };
  learn('cs-law', [
    'The Data Protection Act 2018 controls how organisations use personal data. Data must be used fairly, lawfully and openly, only for the stated purpose, limited to what is needed, accurate, not kept longer than necessary, and kept secure. People have the right to see the data held about them.',
    'The Computer Misuse Act 1990 makes three things illegal: unauthorised access to computer material (hacking); unauthorised access with intent to commit further crimes; and unauthorised modification of computer material, such as spreading a virus or deleting files. The Copyright, Designs and Patents Act 1988 protects creative work — software, music, films, images — from being copied or shared without permission.',
    'A software licence says what you may do with software. Open-source software lets anyone see and change the source code and is usually free, but support comes from the community. Proprietary software keeps its code secret; you usually pay for it, but it is tested and comes with official support.'
  ], { q: 'Someone downloads a paid game for free from a pirate site. Which law is broken?', steps: ['The game is someone\'s creative work.', 'It has been copied without permission.'], a: 'Copyright, Designs and Patents Act 1988' },
  'Use the FULL names of the Acts in exams, with the year.');

  register('c6', [ethics, society, law]);
})();
