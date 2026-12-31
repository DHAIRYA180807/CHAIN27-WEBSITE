/* ==========================================================================
   KGP CHAIN'27 — Structured Event Data
   Separated from UI logic for easy updates & maintainability.
   ========================================================================== */

window.EVENT_DATA = {
  eventDateISO: '2027-03-20T09:00:00+05:30',
  eventEndISO: '2027-03-22T19:00:00+05:30',
  baseRegisteredCount: 942,
  totalCapacity: 1200,

  schedule: {
    day1: [
      {
        id: 'd1-checkin',
        time: '08:30',
        end: '09:30',
        title: 'Registration, Badge Pickup & Welcome Coffee',
        type: 'keynote',
        typeLabel: 'Check-In',
        venue: 'Kalidas Lobby',
        speaker: 'KBS Organizing Team',
        description:
          'Collect your symposium pass, swag kit, and connect with fellow builders before the opening ceremony.',
        trackValue: 'Full Symposium Pass (All 3 Days)'
      },
      {
        id: 'd1-keynote',
        time: '09:30',
        end: '10:45',
        title: 'Opening Keynote: Consensus Beyond Scale',
        type: 'keynote',
        typeLabel: 'Keynote',
        venue: 'Kalidas Auditorium',
        speaker: 'Dr. Aarav Sen',
        description:
          'Exploring finality trade-offs, data availability sampling, and how modular architectures reshape modern blockchains.',
        trackValue: 'Full Symposium Pass (All 3 Days)'
      },
      {
        id: 'd1-zk-lab',
        time: '11:15',
        end: '13:00',
        title: 'Zero-Knowledge Proof Bootcamp: Circuits to Verifiers',
        type: 'workshop',
        typeLabel: 'Workshop',
        venue: 'Nalanda NR-221',
        speaker: 'Meera Nair',
        description:
          'Build and verify a working Circom circuit, generate Groth16 proofs, and deploy an on-chain Solidity verifier live.',
        trackValue: 'Zero-Knowledge Proof Bootcamp'
      },
      {
        id: 'd1-lunch',
        time: '13:00',
        end: '14:15',
        title: 'Networking Lunch & Ecosystem Booths',
        type: 'panel',
        typeLabel: 'Community',
        venue: 'Nalanda Courtyard',
        speaker: 'Partners & Student Clubs',
        description:
          'Meet protocol teams, university chapters, and recruiters while grabbing lunch with registered participants.',
        trackValue: 'Full Symposium Pass (All 3 Days)'
      },
      {
        id: 'd1-rust-lab',
        time: '14:30',
        end: '16:30',
        title: 'Solana & Rust Systems Lab',
        type: 'workshop',
        typeLabel: 'Workshop',
        venue: 'Nalanda NR-224',
        speaker: 'Rohan Kulkarni',
        description:
          'Memory-safe high-throughput programs, account validation patterns, and avoiding common runtime pitfalls in Rust.',
        trackValue: 'Solana & Rust Systems Lab'
      },
      {
        id: 'd1-buildathon-kickoff',
        time: '18:00',
        end: '19:30',
        title: '36-Hour KGP Buildathon Kickoff & Problem Statements',
        type: 'competition',
        typeLabel: 'Competition',
        venue: 'Kalidas Auditorium',
        speaker: 'Jury & Track Mentors',
        description:
          'Unveiling of sponsor bounties, judging rubrics, team lock-in, and start of the overnight building sprint.',
        trackValue: '36-Hour KGP Buildathon'
      }
    ],

    day2: [
      {
        id: 'd2-keynote',
        time: '09:30',
        end: '10:30',
        title: 'Keynote: Verifiable Systems & Academic Research',
        type: 'keynote',
        typeLabel: 'Keynote',
        venue: 'Kalidas Auditorium',
        speaker: 'Prof. Kavita Deshmukh',
        description:
          'Bridging formal distributed-systems theory with real-world decentralized infrastructure deployed at scale.',
        trackValue: 'Full Symposium Pass (All 3 Days)'
      },
      {
        id: 'd2-ctf',
        time: '11:00',
        end: '14:00',
        title: 'Smart Contract CTF: Break the Vault',
        type: 'competition',
        typeLabel: 'Competition',
        venue: 'Nalanda Lab Complex',
        speaker: 'KBS Security Guild',
        description:
          'Race against the clock across 12 vulnerable DeFi and governance contracts covering reentrancy, precision loss, and oracle manipulation.',
        trackValue: 'Smart Contract CTF: Break the Vault'
      },
      {
        id: 'd2-mev',
        time: '14:30',
        end: '16:15',
        title: 'MEV & DeFi Economics Workshop',
        type: 'workshop',
        typeLabel: 'Workshop',
        venue: 'Nalanda NR-221',
        speaker: 'Dr. Aarav Sen',
        description:
          'Simulate arbitrage flows, sandwich dynamics, and intent-based orderflow auctions using live mempool datasets.',
        trackValue: 'MEV & DeFi Economics Workshop'
      },
      {
        id: 'd2-panel',
        time: '17:00',
        end: '18:15',
        title: 'Panel: Careers in Cryptography, Audits & Open Source',
        type: 'panel',
        typeLabel: 'Panel',
        venue: 'Kalidas Auditorium',
        speaker: 'All Featured Speakers',
        description:
          'Candid advice on contributing to core repos, landing security research fellowships, and evaluating early-stage teams.',
        trackValue: 'Full Symposium Pass (All 3 Days)'
      },
      {
        id: 'd2-midnight',
        time: '20:00',
        end: '23:59',
        title: 'Buildathon Checkpoint & Mentor Office Hours',
        type: 'competition',
        typeLabel: 'Competition',
        venue: 'Nalanda Main Hall',
        speaker: 'Protocol Mentors',
        description:
          'One-on-one architecture reviews, security sanity checks, and late-night coffee as teams polish their demos.',
        trackValue: '36-Hour KGP Buildathon'
      }
    ],

    day3: [
      {
        id: 'd3-submit',
        time: '08:00',
        end: '09:30',
        title: 'Buildathon Code Freeze & Submission Desk',
        type: 'competition',
        typeLabel: 'Competition',
        venue: 'Nalanda Main Hall',
        speaker: 'KBS Technical Desk',
        description:
          'Finalize GitHub repositories, live testnet deployments, and 3-minute pitch decks ahead of initial judging.',
        trackValue: '36-Hour KGP Buildathon'
      },
      {
        id: 'd3-judging',
        time: '10:00',
        end: '13:00',
        title: 'Science-Fair Judging & Live Technical Walkthroughs',
        type: 'competition',
        typeLabel: 'Competition',
        venue: 'Nalanda Courtyard',
        speaker: 'Jury Panel',
        description:
          'Top teams walk judges through architecture diagrams, live smart contracts, and threat models to earn finalist slots.',
        trackValue: 'Campus Demo Day & Office Hours'
      },
      {
        id: 'd3-panel-ai',
        time: '14:00',
        end: '15:15',
        title: 'Fireside Chat: Verifiable Compute & Open AI Agents',
        type: 'panel',
        typeLabel: 'Panel',
        venue: 'Kalidas Auditorium',
        speaker: 'Meera Nair & Rohan Kulkarni',
        description:
          'How zero-knowledge ML proofs and decentralized identity can bring accountability to autonomous software agents.',
        trackValue: 'Full Symposium Pass (All 3 Days)'
      },
      {
        id: 'd3-demoday',
        time: '15:45',
        end: '17:30',
        title: 'Campus Demo Day: Top 10 Finalist Pitches',
        type: 'competition',
        typeLabel: 'Competition',
        venue: 'Kalidas Auditorium',
        speaker: 'Finalist Teams & Founders',
        description:
          'Live stage demos on the big screen in front of the full symposium, alumni investors, and partner foundations.',
        trackValue: 'Campus Demo Day & Office Hours'
      },
      {
        id: 'd3-closing',
        time: '17:45',
        end: '19:00',
        title: 'Prize Distribution, Closing Note & Group Photo',
        type: 'keynote',
        typeLabel: 'Closing',
        venue: 'Kalidas Auditorium',
        speaker: 'KBS Organizing Team',
        description:
          'Awarding ₹5L+ across buildathon, CTF, and rookie builder tracks, followed by certificates and closing remarks.',
        trackValue: 'Full Symposium Pass (All 3 Days)'
      }
    ]
  },

  speakers: [
    {
      id: 'aarav-sen',
      name: 'Dr. Aarav Sen',
      role: 'Principal Protocol Researcher',
      org: 'Meridian Labs',
      talk: 'Consensus Beyond Scale',
      sessionSlot: 'Day 01 · 09:30 IST · Kalidas Auditorium',
      tag: 'Consensus & MEV',
      image: 'assets/images/speaker-1.jpg',
      bio:
        'Aarav leads research on single-slot finality and modular data availability at Meridian Labs. Previously a postdoctoral fellow in distributed computing, he has authored seven peer-reviewed papers on Byzantine fault tolerance and auction theory.',
      trackValue: 'MEV & DeFi Economics Workshop',
      links: { github: 'https://github.com', twitter: 'https://x.com' }
    },
    {
      id: 'meera-nair',
      name: 'Meera Nair',
      role: 'Lead Zero-Knowledge Engineer',
      org: 'Helios ZK Foundation',
      talk: 'Circuits to On-Chain Verifiers',
      sessionSlot: 'Day 01 · 11:15 IST · Nalanda NR-221',
      tag: 'ZK Cryptography',
      image: 'assets/images/speaker-2.jpg',
      bio:
        'Meera builds developer tooling and proof systems for privacy-preserving identity and rollup scaling. Before joining Helios ZK, she maintained open-source Circom libraries used across more than 40 production applications.',
      trackValue: 'Zero-Knowledge Proof Bootcamp',
      links: { github: 'https://github.com', twitter: 'https://x.com' }
    },
    {
      id: 'rohan-kulkarni',
      name: 'Rohan Kulkarni',
      role: 'Smart Contract Security Lead',
      org: 'Aegis Audits',
      talk: 'High-Throughput Rust & Audit Craft',
      sessionSlot: 'Day 01 · 14:30 IST · Nalanda NR-224',
      tag: 'Security & Rust',
      image: 'assets/images/speaker-3.jpg',
      bio:
        'Rohan has audited over 60 DeFi protocols, bridges, and Solana programs, uncovering critical vulnerabilities securing $1.8B+ in TVL. He regularly mentors student security guilds across India and designs live CTF arenas.',
      trackValue: 'Smart Contract CTF: Break the Vault',
      links: { github: 'https://github.com', twitter: 'https://x.com' }
    },
    {
      id: 'kavita-deshmukh',
      name: 'Prof. Kavita Deshmukh',
      role: 'Professor, Distributed Systems',
      org: 'IIT Kharagpur',
      talk: 'Verifiable Systems & Research',
      sessionSlot: 'Day 02 · 09:30 IST · Kalidas Auditorium',
      tag: 'Distributed Systems',
      image: 'assets/images/speaker-4.jpg',
      bio:
        'Prof. Deshmukh heads the Systems & Cryptography Reading Group at IIT Kharagpur. Her work spans formally verified consensus algorithms, secure multiparty computation, and mentoring undergraduate researchers in open systems.',
      trackValue: 'Full Symposium Pass (All 3 Days)',
      links: { github: 'https://github.com', twitter: 'https://x.com' }
    }
  ],

  activities: [
    {
      id: 'buildathon',
      category: 'competition',
      categoryLabel: 'Competition',
      title: '36-Hour KGP Buildathon',
      duration: '36 Hours · Teams of 2–4',
      prize: '₹3.5L Prize Pool',
      level: 'All Levels',
      description:
        'Design and ship working prototypes across ZK Privacy, DeFi Infrastructure, Campus Utility, and On-Chain AI tracks with overnight mentor support.',
      trackValue: '36-Hour KGP Buildathon'
    },
    {
      id: 'ctf',
      category: 'competition',
      categoryLabel: 'Competition',
      title: 'Smart Contract CTF: Break the Vault',
      duration: '3 Hours · Solo or Duo',
      prize: '₹1.0L Bounties',
      level: 'Intermediate',
      description:
        'Hands-on offensive security arena featuring 12 escalating Solidity & Rust exploit challenges on an isolated local fork.',
      trackValue: 'Smart Contract CTF: Break the Vault'
    },
    {
      id: 'zk-bootcamp',
      category: 'workshop',
      categoryLabel: 'Workshop',
      title: 'Zero-Knowledge Proof Bootcamp',
      duration: '1h 45m · Guided Lab',
      prize: '120 Seats',
      level: 'Beginner Friendly',
      description:
        'Step-by-step introduction to arithmetic circuits, witness generation, and verifying succinct proofs directly inside a smart contract.',
      trackValue: 'Zero-Knowledge Proof Bootcamp'
    },
    {
      id: 'rust-lab',
      category: 'workshop',
      categoryLabel: 'Workshop',
      title: 'Solana & Rust Systems Lab',
      duration: '2 Hours · Guided Lab',
      prize: '100 Seats',
      level: 'Intermediate',
      description:
        'Build an end-to-end Anchor program, inspect account constraints, write deterministic tests, and benchmark compute unit usage.',
      trackValue: 'Solana & Rust Systems Lab'
    },
    {
      id: 'mev-workshop',
      category: 'workshop',
      categoryLabel: 'Workshop',
      title: 'MEV & DeFi Economics Workshop',
      duration: '1h 45m · Data Lab',
      prize: '90 Seats',
      level: 'Intermediate',
      description:
        'Analyze historical mempool traces, simulate AMM arbitrage strategies, and understand orderflow protection mechanisms.',
      trackValue: 'MEV & DeFi Economics Workshop'
    },
    {
      id: 'demo-day',
      category: 'networking',
      categoryLabel: 'Community',
      title: 'Campus Demo Day & Office Hours',
      duration: 'Day 03 · Open Stage',
      prize: '₹50K Grant Pool',
      level: 'Open to All',
      description:
        'Watch top finalist teams pitch live to founders, alumni builders, and open-source grant committees, followed by 1:1 career chats.',
      trackValue: 'Campus Demo Day & Office Hours'
    }
  ],

  faqs: [
    {
      q: 'Who can attend KGP CHAIN\'27?',
      a: 'KGP CHAIN\'27 is open to all undergraduate, postgraduate, and doctoral students from any college across India, as well as independent developers and faculty. Just bring a valid student or government photo ID for campus check-in.'
    },
    {
      q: 'Is there any registration fee?',
      a: 'No — the symposium pass, all hands-on workshops, the Smart Contract CTF, and the 36-hour Buildathon are completely free for selected student registrants. Meals and refreshments during event hours are included.'
    },
    {
      q: 'Do I need prior blockchain experience to join?',
      a: 'Not at all! Several sessions and the Zero-Knowledge Proof Bootcamp are designed to be beginner-friendly. Basic familiarity with programming (JavaScript, Python, or C++) and Git will help you get the most out of the hands-on labs.'
    },
    {
      q: 'How do teams work for the 36-Hour Buildathon?',
      a: 'You can participate solo or form a team of 2 to 4 members. If you register solo and want teammates, we host a quick team-matching mixer right before the Buildathon kickoff on Day 01.'
    },
    {
      q: 'What should I bring to campus?',
      a: 'Bring your laptop, charger, a valid college ID card, and a power strip if you are staying for the Buildathon. Pre-workshop setup guides (Node, Foundry, Rust, and Circom links) will be emailed 5 days before the event.'
    },
    {
      q: 'Will participants receive certificates?',
      a: 'Yes. Every attendee who checks in and completes at least one workshop or submits a valid Buildathon/CTF entry receives a verified digital certificate issued by the Kharagpur Blockchain Society.'
    }
  ]
};
