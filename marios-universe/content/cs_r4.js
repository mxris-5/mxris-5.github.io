/* Mario's Universe — Computer Science Region 4: Networks (1.3.1 networks and topologies, 1.3.2 wired and wireless, protocols and layers). */
(function () {
  const { V, Q, bank, ids, register, ri, pick, shuffle, mc } = window.CSQ;
  const L = window.MU_LEARN = window.MU_LEARN || {};
  const learn = (id, read, example, watch, code) => { L[id] = { read, example, watch, code }; };

  /* ================= LANs, WANs & performance ================= */
  const lanwan = bank('net-type', [
    Q(1, 'What is a LAN?', 'A network covering a small area, such as one building', ['A network covering a whole country or the world', 'A single computer with no network connection', 'A cable that connects a computer to a printer'], 'LAN = Local Area Network.'),
    Q(1, 'What is a WAN?', 'A network covering a large geographical area', ['A network inside one room or building', 'A wireless network for a single home', 'A network made only of Bluetooth devices'], 'WAN = Wide Area Network. The internet is the biggest WAN.'),
    Q(1, 'Which is an example of a WAN?', 'The internet', ['A school\'s network', 'A home Wi-Fi network', 'An office network'], 'The internet connects networks all over the world.'),
    Q(2, 'Who usually owns the infrastructure (cables, equipment) of a LAN?', 'The organisation that uses it', ['A telecoms company it is rented from', 'The government', 'Nobody — it is free to use'], 'A LAN\'s hardware is owned and managed by the organisation.'),
    Q(2, 'How is a WAN usually connected?', 'Using lines leased from telecoms companies', ['Using cables owned by the organisation', 'Only using Bluetooth', 'Using one long USB cable'], 'WAN links (fibre, satellite, phone lines) are usually rented.'),
    Q(3, 'A business has offices in London and Leeds and wants them on one network. What does it need?', 'A WAN, linking the two LANs', ['A bigger LAN in each office only', 'A Bluetooth connection between offices', 'A peer-to-peer network in one office'], 'Different cities = large area, so the LANs are joined with a WAN.')
  ]);
  const perfB = bank('net-perf', [
    Q(1, 'What is bandwidth?', 'The amount of data that can be sent per second', ['The length of the network cable', 'The number of devices on the network', 'The distance a wireless signal can reach'], 'Bandwidth is measured in bits per second, e.g. Mbps.'),
    Q(2, 'Why does adding more devices to a network slow it down?', 'They share the bandwidth, and there are more collisions', ['Each device turns down the server\'s clock speed', 'More devices make the cables physically longer', 'Every device must be restarted when one joins'], 'More data traffic competing for the same capacity.'),
    Q(2, 'Which is likely to give a faster, more reliable connection?', 'A wired connection', ['A wireless connection through two walls', 'A wireless connection far from the router', 'A Bluetooth connection'], 'Wireless signals suffer from interference and distance.'),
    Q(2, 'Which of these does NOT affect network performance?', 'The colour of the network cables', ['The bandwidth available', 'The number of devices connected', 'Interference with the wireless signal'], 'Bandwidth, number of users, transmission media and interference all matter.'),
    Q(3, 'Everyone in a family streams video at 8 pm and it starts buffering. What is the most likely cause?', 'The bandwidth is shared between too many users', ['The video files are stored in RAM', 'The router has run out of storage', 'The streaming service uses lossless files'], 'Many high-bandwidth streams at once use up the available bandwidth.')
  ]);
  const nettype = {
    id: 'cs-nettype', title: 'LANs, WANs & Network Performance', grade: '2–4', spec: ['1.3.1'],
    blurb: 'Local and wide area networks, and what makes a network fast or slow.',
    videos: [V('KeN3H8_Jhbc', 'Types of networks', ids(lanwan)), V('E_9mlCpmnuk', 'Performance of networks', ids(perfB))],
    cards: [
      { title: 'LAN', lines: ['Local Area Network.', 'Small area: one building or site.', 'Hardware owned by the organisation.', 'e.g. a school or home network.'] },
      { title: 'WAN', lines: ['Wide Area Network.', 'Large area: cities, countries, the world.', 'Lines usually leased from telecoms companies.', 'The internet is the biggest WAN.'] },
      { title: 'Network performance', lines: ['Bandwidth: data sent per second.', 'Number of devices sharing it.', 'Wired vs wireless; interference.', 'Distance from the router.'] }
    ],
    flash: [{ f: 'LAN stands for…', b: 'Local Area Network' }, { f: 'WAN stands for…', b: 'Wide Area Network' }, { f: 'Biggest WAN?', b: 'The internet' }, { f: 'Bandwidth?', b: 'Amount of data that can be sent per second' },
      { f: 'Who owns a LAN\'s hardware?', b: 'The organisation itself' }, { f: 'Why do more users slow a network?', b: 'They share the bandwidth' }],
    gens: [...lanwan, ...perfB]
  };
  learn('cs-nettype', [
    'A network is two or more computers connected so they can share data and resources.',
    'A LAN (Local Area Network) covers a small area, such as a school or a home. The organisation owns its hardware. A WAN (Wide Area Network) covers a large area — cities or countries — and usually uses communication lines leased from telecoms companies. The internet is the largest WAN.',
    'Network performance depends on bandwidth (how much data can be sent per second), how many devices are sharing it, whether connections are wired or wireless, and interference. Wired connections are usually faster and more reliable than wireless.'
  ], { q: 'A café\'s Wi-Fi is slow when it is busy. Explain why.', steps: ['More customers = more devices on the network.', 'They all share the same bandwidth.'], a: 'Bandwidth is shared between more devices' },
  'LAN vs WAN is about geographical area and who owns the hardware — not the number of computers.');

  /* ================= Client-server & peer-to-peer ================= */
  const csB = bank('net-cs', [
    Q(1, 'In a client-server network, what does the server do?', 'Provides services and resources that clients request', ['Requests web pages and files from the other computers', 'Only prints documents for the person sitting at it', 'Connects wireless devices to the wired part of the network'], 'Servers store files, run websites, manage logins, handle email…'),
    Q(1, 'In a peer-to-peer network…', 'All computers are equal and share resources directly', ['One central server controls every computer', 'Only one computer can be switched on', 'Every computer must be in a different country'], 'Each peer acts as both client and server.'),
    Q(2, 'Which is an advantage of a client-server network?', 'Files, security and backups are managed centrally', ['It is cheaper because no server is needed', 'It keeps working if the server breaks', 'Each user must back up their own files'], 'Central control makes management and security easier.'),
    Q(2, 'Which is a disadvantage of a client-server network?', 'If the server fails, clients lose access to its services', ['Each computer must back up its own files separately', 'It can only ever connect two computers to each other', 'There is no way to control what each user can access'], 'The server is a single point of failure, and servers are expensive.'),
    Q(2, 'Which is an advantage of a peer-to-peer network?', 'Cheap and easy to set up, with no server needed', ['Backups are made centrally for everyone', 'Security is managed by one administrator', 'It works best with thousands of computers'], 'Good for small networks like a home.'),
    Q(3, 'A small family wants to share a printer and some photos between three laptops. Best network model?', 'Peer-to-peer — cheap, simple and no server needed', ['Client-server — needs a dedicated server for three devices', 'Peer-to-peer — because it has a central backup', 'Client-server — because peers can\'t share printers'], 'Few devices, low cost, little need for central control.'),
    Q(3, 'A school with 1,200 students needs logins and nightly backups. Best network model?', 'Client-server — central logins, security and backups', ['Peer-to-peer — every pupil backs up their own work', 'Peer-to-peer — no server can handle 1,200 users', 'Client-server — because it needs no network hardware'], 'Large numbers of users need central management.')
  ]);
  const cliserv = {
    id: 'cs-cliserv', title: 'Client-Server & Peer-to-Peer', grade: '3–5', spec: ['1.3.1'],
    blurb: 'The roles of computers in the two network models.',
    videos: [V('w_LyIDAh_bY', 'Client server, peer to peer', ids(csB))],
    cards: [
      { title: 'Client-server', lines: ['Server: provides services (files, web, email, logins).', 'Clients: request services from the server.', '+ Central security, backups, updates.', '− Server costly; if it fails, services stop.'] },
      { title: 'Peer-to-peer', lines: ['All computers are equal (peers).', 'Each shares its own files and resources.', '+ Cheap, simple, no server.', '− No central backup or security; hard to manage.'] },
      { title: 'Which to choose?', lines: ['Lots of users, sensitive data → client-server.', 'A few devices at home, low budget → peer-to-peer.'] }
    ],
    flash: [{ f: 'Server role', b: 'Provides services/resources to clients' }, { f: 'Client role', b: 'Requests services from a server' }, { f: 'Peer-to-peer?', b: 'All computers equal, sharing directly' },
      { f: 'Client-server advantage', b: 'Central management of security and backups' }, { f: 'Client-server disadvantage', b: 'Server fails → services stop; expensive' }, { f: 'Peer-to-peer advantage', b: 'Cheap, no server needed' }],
    gens: csB
  };
  learn('cs-cliserv', [
    'In a client-server network, a server provides services — storing files, running websites, handling email and logins — and clients request them. Everything is managed centrally, so security, updates and backups are easier. But servers are expensive, and if the server fails, clients lose its services.',
    'In a peer-to-peer network, every computer is equal. Each one shares its own files and resources directly with the others. It is cheap and simple, with no server to buy — but there are no central backups or security, and files can be hard to find. It suits small networks, like a home.'
  ], { q: 'Give one reason a hospital uses client-server rather than peer-to-peer.', steps: ['Lots of users and sensitive records.', 'Security and backups must be controlled in one place.'], a: 'Central security and backups' },
  'Peer-to-peer computers can still print and share files — the difference is there is no central server.');

  /* ================= Network hardware & the internet ================= */
  const hw = bank('net-hw', [
    Q(1, 'What does a NIC (network interface card) do?', 'Lets a device connect to a network', ['Translates domain names into IP addresses', 'Stores the network\'s files and backups', 'Connects a LAN to other networks'], 'Every networked device needs a NIC (wired or wireless). It has a MAC address.'),
    Q(1, 'What does a wireless access point (WAP) do?', 'Lets wireless devices connect to a wired network', ['Converts digital signals into pulses of light', 'Stores web pages so the internet can find them', 'Blocks unwanted traffic from entering the network'], 'It sends and receives Wi-Fi radio signals.'),
    Q(2, 'What does a switch do in a LAN?', 'Connects devices and sends data to the correct one using MAC addresses', ['Connects the LAN to the internet and forwards packets using IP addresses', 'Lets wireless devices join the network using radio signals', 'Turns web addresses into IP addresses so pages can be found'], 'A switch only forwards data to the device it is meant for.'),
    Q(2, 'What does a router do?', 'Forwards data packets between networks, e.g. a LAN and the internet', ['Connects devices inside one LAN, using their MAC addresses', 'Lets a single device connect to a network using a cable', 'Scans every incoming file for viruses and removes them'], 'Routers use IP addresses to send packets to other networks.'),
    Q(2, 'Which is an example of transmission media?', 'Fibre-optic cable', ['A network switch', 'A web browser', 'A router'], 'Transmission media carry the signal: copper cable, fibre optic, radio waves.'),
    Q(3, 'Which cable is best for very high bandwidth over long distances?', 'Fibre-optic cable', ['Copper (Ethernet) cable', 'A USB cable', 'Bluetooth'], 'Fibre carries data as light — fast over long distances, with no electrical interference.')
  ]);
  const inet = bank('net-inet', [
    Q(1, 'What is the internet?', 'A worldwide network of networks', ['A single giant computer in America', 'The collection of all web pages', 'A type of web browser'], 'The internet is the hardware connecting networks. The web is the pages you view over it.'),
    Q(1, 'What does DNS do?', 'Converts a domain name (URL) into an IP address', ['Encrypts data sent across the internet', 'Stores every website on one server', 'Blocks viruses from entering a network'], 'DNS = Domain Name System, like a phone book for the internet.'),
    Q(2, 'Why is DNS spread across many servers around the world?', 'No single server could hold every record or handle every request', ['So that websites can only be visited at certain times of day', 'Because every country uses a completely different internet', 'So that every website\'s IP address changes every few seconds'], 'If one DNS server doesn\'t know an address, it asks another.'),
    Q(2, 'What is web hosting?', 'Storing a website on a server that is connected to the internet', ['Visiting a website using a web browser such as Chrome', 'Turning a website\'s URL into its IP address using DNS', 'Splitting a web page into packets so it can be sent'], 'A hosting company keeps your site online on its web servers.'),
    Q(2, 'What is "the cloud"?', 'Storage, software and processing provided on remote servers over the internet', ['Files that are saved only on your own computer\'s hard drive', 'The wireless signal that is sent out by your home router', 'A type of solid state storage built into phones and tablets'], 'e.g. online storage, web-based apps, cloud computing power.'),
    Q(2, 'Which is an advantage of storing files in the cloud?', 'They can be accessed from anywhere with internet', ['They can be accessed without any internet', 'The user is fully in control of security', 'It is always free for any amount of data'], 'Also: automatic backups and easy sharing.'),
    Q(2, 'Which is a disadvantage of the cloud?', 'You need an internet connection to reach your files', ['Files can only be opened on the one device that saved them', 'Files can\'t be shared with anybody else at all', 'You must buy and look after your own servers to use it'], 'Also: security depends on the provider, and there may be ongoing fees.'),
    Q(3, 'You type www.example.com. What happens first so your browser can find the web server?', 'A DNS server looks up the IP address for the domain', ['The router stores the website in cache', 'The web server sends the page to every computer', 'The browser guesses the server\'s MAC address'], 'The browser needs the IP address before it can request the page.')
  ]);
  const hardware = {
    id: 'cs-nethw', title: 'Network Hardware & the Internet', grade: '3–6', spec: ['1.3.1'],
    blurb: 'NICs, switches, routers, WAPs, DNS, hosting and the cloud.',
    videos: [V('0VZz19fBOUQ', 'LAN hardware', ids(hw)), V('u0uPibV0JOw', 'The internet', ids(inet))],
    cards: [
      { title: 'NIC & WAP', lines: ['NIC: lets a device connect to a network.', 'WAP: lets wireless devices join a wired network.'] },
      { title: 'Switch & router', lines: ['Switch: connects devices in a LAN; uses MAC addresses.', 'Router: sends packets between networks; uses IP addresses.'] },
      { title: 'Transmission media', lines: ['Copper (Ethernet) cable.', 'Fibre optic: light, fast, long distance.', 'Radio waves (wireless).'] },
      { title: 'The internet & DNS', lines: ['Internet: a network of networks.', 'DNS turns a URL into an IP address.', 'Many DNS servers share the job.'] },
      { title: 'Hosting & the cloud', lines: ['Hosting: storing a site on a web server.', 'Cloud: remote storage, software, processing.', '+ Access anywhere, no maintenance.', '− Needs internet; security in someone else\'s hands.'] }
    ],
    flash: [{ f: 'Switch', b: 'Connects devices in a LAN; forwards data using MAC addresses' }, { f: 'Router', b: 'Forwards packets between networks using IP addresses' }, { f: 'WAP', b: 'Lets wireless devices connect to a wired network' },
      { f: 'NIC', b: 'Lets a device connect to a network' }, { f: 'DNS', b: 'Converts domain names into IP addresses' }, { f: 'The cloud', b: 'Remote servers providing storage, software and processing' }, { f: 'Web hosting', b: 'Storing a website on an internet-connected server' }],
    gens: [...hw, ...inet]
  };
  learn('cs-nethw', [
    'To connect to a network, each device needs a NIC (network interface card). A wireless access point lets wireless devices join a wired network. A switch connects the devices inside a LAN and sends data only to the device it is meant for, using MAC addresses. A router sends data packets between different networks — such as your LAN and the internet — using IP addresses.',
    'Transmission media carry the data: copper Ethernet cable, fibre-optic cable (light — very fast over long distances) or radio waves.',
    'The internet is a worldwide network of networks. When you type a web address, a DNS (Domain Name System) server turns it into the IP address of the web server. DNS is spread across many servers. Websites are hosted on web servers, and the cloud means using storage, software or processing on remote servers over the internet.'
  ], { q: 'State the job of a router.', steps: ['It works between networks, not inside one.', 'It uses IP addresses to forward packets.'], a: 'Forwards data packets between networks' },
  'Switch = inside a LAN (MAC). Router = between networks (IP). Exams test the difference.');

  /* ================= Star & mesh ================= */
  const topoB = bank('topo', [
    Q(1, 'In a star topology, what is at the centre?', 'A switch', ['A printer', 'A single long cable', 'A DNS server'], 'Every device has its own cable to the central switch.'),
    Q(1, 'In a full mesh topology…', 'Every device is connected to every other device', ['Every device connects to one central switch', 'All devices share one long cable', 'Only two devices can be connected'], 'Lots of connections = lots of routes for data.'),
    Q(2, 'Which is an advantage of a star topology?', 'If one cable fails, only that device is affected', ['If the switch fails, the network carries on', 'It uses less cable than any other layout', 'Every device is joined to every other device'], 'Also: easy to add new devices, and data goes only where it\'s needed.'),
    Q(2, 'Which is a disadvantage of a star topology?', 'If the central switch fails, the whole network fails', ['If one cable fails, every device is affected', 'Devices cannot be added once it is set up', 'Data always takes a very long route'], 'The switch is a single point of failure.'),
    Q(2, 'Which is an advantage of a mesh topology?', 'No single point of failure — data can take another route', ['It needs very little cabling, so it is cheap to set up', 'All data goes through one central switch, so it\'s simple', 'It can only be used by wired devices, so it is more secure'], 'If one link breaks, packets go a different way.'),
    Q(2, 'Which is a disadvantage of a wired mesh topology?', 'Lots of cabling makes it expensive and complex', ['A single failed device stops the network', 'Data has only one possible route', 'It cannot be connected to the internet'], 'Wireless mesh avoids the cabling problem.'),
    Q(3, 'A bank\'s network must keep working even if a link breaks. Which topology and why?', 'Mesh — data can be rerouted, so there is no single point of failure', ['Star — the central switch can never fail or break down', 'Star — it uses the most cable, so it is the most reliable', 'Mesh — it uses less cable than a star, so it is cheaper'], 'Reliability is the priority, and cost matters less.')
  ]);
  const topology = {
    id: 'cs-topology', title: 'Star & Mesh Topologies', grade: '3–5', spec: ['1.3.1'],
    blurb: 'How networks are laid out, and the pros and cons of each.',
    videos: [V('PR51Iu3DC88', 'Star and mesh networks', ids(topoB))],
    cards: [
      { title: 'Star', lines: ['Every device has its own cable to a central switch.', '+ One cable fails → only that device affected.', '+ Easy to add devices; fast.', '− Switch fails → whole network fails.', '− Lots of cable.'] },
      { title: 'Mesh', lines: ['Devices connect to each other (full mesh: to all).', '+ No single point of failure.', '+ Data can be rerouted.', '− Wired: lots of cable, expensive.'] },
      { title: 'Which to choose?', lines: ['Reliability most important → mesh.', 'Cheaper and easy to manage → star.', 'Most homes and schools use star.'] }
    ],
    flash: [{ f: 'Star: centre device', b: 'Switch' }, { f: 'Star weakness', b: 'Switch fails → whole network down' }, { f: 'Mesh strength', b: 'No single point of failure; rerouting' },
      { f: 'Mesh weakness (wired)', b: 'Lots of cable — expensive' }, { f: 'Full mesh means…', b: 'Every device connected to every other device' }],
    gens: topoB
  };
  learn('cs-topology', [
    'A topology is the layout of a network. In a star topology every device has its own cable to a central switch. If one cable breaks, only that device is affected, and it\'s easy to add devices. But if the switch fails, the whole network goes down, and it needs a lot of cable.',
    'In a mesh topology, devices are connected to each other — in a full mesh, every device connects to every other device. Data can take many routes, so there is no single point of failure. A wired mesh needs a huge amount of cable, so wireless mesh networks are common.'
  ], { q: 'Why might a home use a wireless mesh network?', steps: ['Several mesh units pass data between each other.', 'No extra cables, and signal reaches every room.'], a: 'Good coverage, no single point of failure, no cabling' },
  'For a "discuss" question, give advantages AND disadvantages, then make a recommendation.');

  /* ================= Wired, wireless & encryption ================= */
  const conn = bank('net-conn', [
    Q(1, 'Which connection uses cables?', 'Ethernet', ['Wi-Fi', 'Bluetooth', 'Radio waves'], 'Ethernet = wired networking.'),
    Q(1, 'Which wireless connection is designed for short-range links, like headphones to a phone?', 'Bluetooth', ['Ethernet', 'Fibre optic', 'Wi-Fi'], 'Bluetooth works over about 10 metres and pairs devices directly.'),
    Q(2, 'Which is an advantage of Ethernet over Wi-Fi?', 'Faster and more reliable, with less interference', ['Devices can be used anywhere in the house', 'No cables are needed', 'It works over a longer range with no cable'], 'Cables don\'t suffer from walls or radio interference.'),
    Q(2, 'Which is an advantage of Wi-Fi over Ethernet?', 'Devices can move around without cables', ['It is always faster than a cable', 'It is never affected by interference', 'It is impossible to intercept'], 'Mobility and convenience.'),
    Q(2, 'Which is a disadvantage of Bluetooth?', 'Short range and low bandwidth', ['It needs a long network cable', 'It can only connect two servers', 'It requires an internet connection'], 'Fine for headphones or a keyboard, not for big file transfers.'),
    Q(3, 'A gamer wants the fastest, most stable connection for online games on a desktop PC near the router. Recommend one.', 'Ethernet — high bandwidth and no wireless interference', ['Bluetooth — it has the lowest delay of all connections', 'Wi-Fi — it is always faster than any cable', 'Bluetooth — it connects straight to the internet'], 'The PC doesn\'t move and is near the router, so a cable is ideal.'),
    Q(3, 'Wireless headphones for a phone on the bus. Recommend a connection.', 'Bluetooth — short range, low power, pairs directly', ['Ethernet — fastest and most reliable', 'Wi-Fi — needs a wireless access point on the bus', 'Fibre optic — highest bandwidth'], 'Short distance, low data rate, battery-powered.')
  ]);
  const enc = bank('net-enc', [
    Q(1, 'What does encryption do to data?', 'Scrambles it so it can\'t be understood without the key', ['Deletes it as soon as it has been sent', 'Compresses it so it is sent across faster', 'Stops it from being intercepted by anyone'], 'Intercepted encrypted data is useless without the key.'),
    Q(2, 'Why is encryption especially important on wireless networks?', 'Radio signals can be picked up by anyone in range', ['Wireless data is always sent as plain paper', 'Cables can\'t carry encrypted data', 'It makes the Wi-Fi signal travel further'], 'Wireless data is easy to intercept, so it must be unreadable.'),
    Q(2, 'Data is encrypted and then intercepted by a hacker. What happens?', 'The hacker can\'t understand it without the key', ['The data is deleted automatically', 'The data is sent back to the sender', 'The hacker\'s computer is locked out'], 'Encryption doesn\'t stop interception; it stops understanding.'),
    Q(3, 'Which statement about encryption is TRUE?', 'It doesn\'t stop data being intercepted, only being understood', ['It stops anyone from being able to intercept the data', 'It makes data impossible to send over a Wi-Fi network', 'It checks the data for viruses before it is sent on'], 'That\'s why it\'s still essential on networks.', { m: 1 })
  ]);
  const wired = {
    id: 'cs-wired', title: 'Wired, Wireless & Encryption', grade: '3–6', spec: ['1.3.2'],
    blurb: 'Ethernet vs Wi-Fi vs Bluetooth, and why we encrypt.',
    videos: [V('MeKllP5f-R8', 'Modes of connection', ids(conn)), V('pe6Wbfl9qt4', 'Wireless encryption', ids(enc))],
    cards: [
      { title: 'Ethernet (wired)', lines: ['+ Fast, reliable, less interference.', '+ Harder to intercept.', '− Cables: less mobile, cost to install.'] },
      { title: 'Wi-Fi', lines: ['+ Move around freely, no cables.', '− Slower, interference, walls, range.', '− Easier to intercept → encrypt it.'] },
      { title: 'Bluetooth', lines: ['Short range (about 10 m), low bandwidth.', 'Pairs devices directly.', 'Headphones, keyboards, car hands-free.'] },
      { title: 'Encryption', lines: ['Scrambles data using a key.', 'Intercepted data can\'t be understood.', 'Wi-Fi uses WPA2/WPA3.'] }
    ],
    flash: [{ f: 'Ethernet advantage', b: 'Fast and reliable, little interference' }, { f: 'Wi-Fi advantage', b: 'Mobility — no cables' }, { f: 'Bluetooth limits', b: 'Short range, low bandwidth' },
      { f: 'Encryption?', b: 'Scrambling data so it can\'t be understood without the key' }, { f: 'Does encryption stop interception?', b: 'No — it stops the data being understood' }],
    gens: [...conn, ...enc]
  };
  learn('cs-wired', [
    'Ethernet is wired. It is fast and reliable with little interference, and it is harder to intercept — but devices are tied to cables.',
    'Wi-Fi is wireless. You can move around freely, but it is usually slower, suffers interference from walls and other signals, and has a limited range. Bluetooth is wireless over a very short range (about 10 m) with low bandwidth — good for pairing headphones or a keyboard.',
    'Anyone in range can pick up wireless signals, so data is encrypted: it is scrambled using a key, so if it is intercepted it can\'t be understood.'
  ], { q: 'Recommend a connection for a smart TV in a room far from the router.', steps: ['A cable would be long and awkward; Wi-Fi may be weak.', 'Weigh up: Wi-Fi for convenience, or Ethernet for a reliable stream.'], a: 'Either, with a reason: Ethernet for reliable streaming, or Wi-Fi for no cables' },
  'Recommendation questions want a choice AND a reason based on the scenario.');

  /* ================= IP & MAC addresses, standards ================= */
  const addrB = bank('net-addr', [
    Q(1, 'How many bits are in an IPv4 address?', '32', ['128', '48', '8'], 'Four numbers of 8 bits each.'),
    Q(1, 'How many bits are in an IPv6 address?', '128', ['32', '48', '64'], 'IPv6 was created because IPv4 was running out of addresses.'),
    Q(1, 'What is a MAC address?', 'A unique address given to a device\'s network card when it is made', ['An address that changes every time you join a new network', 'The web address of a website, like www.bbc.co.uk', 'The address of the next instruction in the CPU'], 'MAC = Media Access Control. It is "burnt into" the NIC.'),
    Q(2, 'How is a MAC address usually written?', '12 hexadecimal digits, e.g. 3C:22:FB:9A:01:7E', ['Four denary numbers, e.g. 192.168.0.1', 'Eight groups of hex, e.g. 2001:0db8:…', 'A word and a dot, e.g. example.com'], 'MAC addresses are 48 bits = 12 hex digits.'),
    Q(2, 'How is an IPv6 address written?', 'Eight groups of four hex digits separated by colons', ['Four denary numbers separated by dots', 'Six pairs of hex digits separated by colons', 'A domain name such as example.com'], 'e.g. 2001:0db8:85a3:0000:0000:8a2e:0370:7334'),
    Q(2, 'Why was IPv6 introduced?', 'IPv4 was running out of unique addresses', ['IPv4 was too fast for most devices', 'IPv4 could not be used on wireless networks', 'IPv4 addresses could only be used once a day'], '32 bits ≈ 4.3 billion addresses — not enough. 128 bits gives vastly more.'),
    Q(2, 'Which device uses MAC addresses to send data to the right device inside a LAN?', 'A switch', ['A DNS server', 'A web browser', 'A firewall'], 'Routers use IP addresses between networks; switches use MAC addresses inside a LAN.'),
    Q(3, 'Which statement is TRUE?', 'A MAC address is fixed to the device; an IP address can change', ['An IP address is fixed to the device; a MAC address changes', 'Both addresses change every time a device restarts', 'Neither address is needed to send data on a network'], 'The MAC is set at manufacture. A device gets an IP address from the network it joins.')
  ]);
  const stdB = bank('net-std', [
    Q(1, 'What is a standard (in computing)?', 'An agreed set of rules so products from different makers work together', ['A rule that only one company is allowed to make a product', 'The fastest speed a network can ever reach', 'A program that checks a network for viruses'], 'e.g. Wi-Fi standards mean any phone works with any router.'),
    Q(2, 'Why are standards important for networks?', 'Hardware and software from different manufacturers can work together', ['They make every device from every manufacturer the same price', 'They stop anyone without permission connecting to the internet', 'They let one company take control of all networks in a country'], 'Without standards, a Samsung phone might not work with a BT router.'),
    Q(3, 'Without agreed standards, what would most likely happen?', 'Devices from different manufacturers might not be able to communicate', ['Every network would automatically become faster than before', 'All devices would have to use Bluetooth to communicate', 'All files would have to be stored in hexadecimal instead'], 'Standards ensure compatibility.', { m: 1 })
  ]);
  const ipValid = { id: 'ip-valid', level: 2, make() {
    const ok = () => [ri(1, 223), ri(0, 255), ri(0, 255), ri(1, 254)].join('.');
    const badTypes = [() => [ri(1, 223), ri(256, 399), ri(0, 255), ri(1, 254)].join('.'), () => [ri(1, 223), ri(0, 255), ri(0, 255)].join('.'), () => [ri(1, 223), ri(0, 255), ri(0, 255), ri(1, 254), ri(1, 254)].join('.'),
      () => [ri(1, 223), ri(0, 255), ri(0, 255), ri(1, 254)].join(':'), () => [ri(1, 223), ri(0, 255), '1' + pick(['A', 'F', 'C']), ri(1, 254)].join('.')];
    const a = ok(), w = shuffle(badTypes).slice(0, 3).map(f => f());
    return mc('Which of these is a valid IPv4 address?', a, w, ['IPv4: four denary numbers, each 0–255, separated by dots.', `${a} — four numbers, all between 0 and 255.`, 'The others have a number over 255, the wrong number of parts, colons, or hex letters.']); } };
  const addressing = {
    id: 'cs-addressing', title: 'IP & MAC Addresses, Standards', grade: '3–6', spec: ['1.3.2'],
    blurb: 'IPv4, IPv6, MAC addresses and why standards matter.',
    videos: [V('p9D0Ca3VNpM', 'IP and MAC addressing', [...ids(addrB), 'ip-valid']), V('_xwKBxDs7aY', 'Standards', ids(stdB))],
    cards: [
      { title: 'IPv4', lines: ['32 bits.', 'Four denary numbers 0–255, with dots.', 'e.g. 192.168.1.20'] },
      { title: 'IPv6', lines: ['128 bits.', 'Eight groups of 4 hex digits, with colons.', 'Made because IPv4 ran out of addresses.'] },
      { title: 'MAC address', lines: ['48 bits = 12 hex digits.', 'Unique, set in the NIC at manufacture.', 'Used to find a device inside a LAN (switches).'] },
      { title: 'IP vs MAC', lines: ['IP: identifies a device on a network; can change.', 'MAC: identifies the hardware; fixed.'] },
      { title: 'Standards', lines: ['Agreed rules for hardware and software.', 'Products from different makers work together.'] }
    ],
    flash: [{ f: 'IPv4 bits', b: '32' }, { f: 'IPv6 bits', b: '128' }, { f: 'MAC address bits', b: '48 (12 hex digits)' }, { f: 'IPv4 format', b: 'Four numbers 0–255 separated by dots' },
      { f: 'Why IPv6?', b: 'IPv4 ran out of addresses' }, { f: 'Standards ensure…', b: 'Products from different manufacturers work together' }],
    gens: [...addrB, ...stdB, ipValid]
  };
  learn('cs-addressing', [
    'Every device on a network needs an address. An IP address identifies a device on a network so data can be routed to it. IPv4 addresses are 32 bits, written as four denary numbers from 0 to 255 separated by dots, like 192.168.1.20. IPv4 ran out of addresses, so IPv6 was created: 128 bits, written as eight groups of four hex digits separated by colons.',
    'A MAC address is a unique 48-bit address built into a device\'s network card when it is made, written as 12 hex digits. Switches use MAC addresses to send data to the correct device inside a LAN. A MAC address stays the same; an IP address can change when the device joins a different network.',
    'Standards are agreed rules for hardware and software, so products from different manufacturers can work together.'
  ], { q: 'Is 192.168.300.4 a valid IPv4 address?', steps: ['Each of the four numbers must be 0–255.', '300 is bigger than 255.'], a: 'No' },
  'Don\'t mix them up: IP is for networks (routers), MAC is for hardware (switches).');

  /* ================= Protocols & layers ================= */
  const protoB = bank('proto', [
    Q(1, 'What is a protocol?', 'A set of rules for how devices communicate', ['A cable that joins two networks', 'A piece of network hardware', 'A program that removes viruses'], 'Different jobs need different protocols.'),
    Q(1, 'Which protocol is used to SEND emails?', 'SMTP', ['POP', 'IMAP', 'FTP'], 'SMTP = Simple Mail Transfer Protocol.'),
    Q(1, 'Which protocol transfers web pages securely, using encryption?', 'HTTPS', ['HTTP', 'FTP', 'SMTP'], 'The S stands for Secure.'),
    Q(1, 'Which protocol is used to transfer files between a client and a server?', 'FTP', ['SMTP', 'IMAP', 'POP'], 'FTP = File Transfer Protocol, e.g. uploading a website.'),
    Q(2, 'What does HTTP do?', 'Transfers web pages between a web server and a browser', ['Sends emails between mail servers', 'Downloads emails and deletes them from the server', 'Converts domain names into IP addresses'], 'HTTP = HyperText Transfer Protocol.'),
    Q(2, 'What is the job of TCP?', 'Splits data into numbered packets and checks they all arrive', ['Gives each packet the address of the device it is going to', 'Sends emails from a client to a mail server', 'Encrypts web pages between a server and a browser'], 'TCP also reassembles the packets in order and asks for missing ones again.'),
    Q(2, 'What is the job of IP (Internet Protocol)?', 'Addresses packets and routes them across networks', ['Splits data into packets and checks for errors', 'Downloads emails and keeps them on the server', 'Transfers files from a client to a server'], 'IP gets each packet to the right destination.'),
    Q(2, 'Which email protocol downloads emails and usually deletes them from the server?', 'POP', ['IMAP', 'SMTP', 'HTTP'], 'POP = Post Office Protocol.'),
    Q(2, 'Which email protocol keeps emails on the server so they sync across devices?', 'IMAP', ['POP', 'SMTP', 'FTP'], 'IMAP = Internet Message Access Protocol.'),
    Q(3, 'Mario reads his email on his phone and laptop and wants both to show the same inbox. Which protocol?', 'IMAP — emails stay on the server and stay in sync', ['POP — emails are downloaded to one device only', 'SMTP — it sends emails to every device', 'FTP — it copies the inbox to both devices'], 'IMAP keeps the server as the master copy.'),
    Q(3, 'An online shop wants to protect customers\' card details on its website. Which protocol?', 'HTTPS — data between browser and server is encrypted', ['HTTP — it is the fastest web protocol', 'FTP — it moves the details as files', 'POP — it keeps the details on the server'], 'HTTPS encrypts the connection.')
  ]);
  const layerB = bank('layers', [
    Q(1, 'In networking, what is a layer?', 'A group of protocols that do one part of the job of communication', ['A physical piece of network cable hidden inside a wall', 'A thin sheet of glass inside a fibre-optic cable', 'A type of virus that hides inside network traffic'], 'Each layer has its own responsibility.'),
    Q(2, 'How many layers does the TCP/IP model have?', '4', ['7', '2', '3'], 'The TCP/IP stack has four layers.'),
    Q(2, 'Which is a benefit of using layers?', 'One layer can be changed without affecting the others', ['It means only one protocol is ever needed', 'It removes the need for any network hardware', 'It makes every packet arrive at the same time'], 'Each layer only talks to the layers directly above and below it.'),
    Q(2, 'Which is another benefit of layers?', 'Problems are easier to find and fix', ['Networks no longer need IP addresses', 'Data never needs to be split into packets', 'Encryption is no longer required'], 'Developers can focus on one layer at a time.'),
    Q(3, 'Why do layers help different companies make networking products?', 'Each company can build for one layer, knowing how it connects to the others', ['Layers force all companies to make identical products', 'Layers mean no rules need to be followed', 'Layers stop products from different companies working together'], 'Layers + standards = interoperability.', { m: 1 })
  ]);
  const protocols = {
    id: 'cs-protocols', title: 'Protocols & Layers', grade: '4–7', spec: ['1.3.2'],
    blurb: 'TCP/IP, HTTP, HTTPS, FTP, POP, IMAP, SMTP, and why we use layers.',
    videos: [V('ncGIs1Wnxn8', 'Common protocols', ids(protoB)), V('S6Kwx5ZJpxg', 'The concept of layers', ids(layerB))],
    cards: [
      { title: 'Protocol', lines: ['A set of rules for communication.', 'Different jobs need different protocols.'] },
      { title: 'TCP/IP', lines: ['TCP: splits data into numbered packets, checks they arrive, reorders them.', 'IP: addresses and routes packets.'] },
      { title: 'Web & files', lines: ['HTTP: web pages, server ↔ browser.', 'HTTPS: the same, but encrypted.', 'FTP: transfer files client ↔ server.'] },
      { title: 'Email', lines: ['SMTP: SENDS email.', 'POP: downloads, usually deletes from server.', 'IMAP: keeps on server, syncs devices.'] },
      { title: 'Layers', lines: ['Protocols grouped by job.', 'Change one layer without affecting others.', 'Easier to develop and fix.', 'TCP/IP model: 4 layers.'] }
    ],
    flash: [{ f: 'SMTP', b: 'Sends email' }, { f: 'IMAP', b: 'Retrieves email; keeps it on the server' }, { f: 'POP', b: 'Downloads email; usually deletes from the server' }, { f: 'HTTPS', b: 'Encrypted transfer of web pages' },
      { f: 'FTP', b: 'Transfers files between client and server' }, { f: 'TCP', b: 'Splits into packets, checks and reassembles' }, { f: 'IP', b: 'Addresses and routes packets' }, { f: 'Benefit of layers', b: 'Change one without affecting the others' }],
    gens: [...protoB, ...layerB]
  };
  learn('cs-protocols', [
    'A protocol is a set of rules that devices follow to communicate. TCP/IP is the main pair: TCP splits data into numbered packets, checks they all arrive and puts them back in order; IP addresses each packet and routes it across networks.',
    'HTTP transfers web pages between a web server and a browser; HTTPS does the same but encrypts the data. FTP transfers files between a client and a server. For email: SMTP sends it; POP downloads it and usually deletes it from the server; IMAP keeps it on the server so every device shows the same inbox.',
    'Protocols are organised into layers, each with its own job. A layer only deals with the layers next to it, so one layer can be changed without affecting the others, problems are easier to find, and different companies can make products for one layer. The TCP/IP model has four layers.'
  ], { q: 'Which protocol would you use to upload your website\'s files to a server?', steps: ['Moving files between a client and a server…'], a: 'FTP' },
  'SMTP is the only one of the three email protocols that SENDS. POP and IMAP both retrieve.');

  register('c4', [nettype, cliserv, hardware, topology, wired, addressing, protocols]);
})();
