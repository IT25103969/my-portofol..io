export interface Project {
  id: number;
  title: string;
  /** One-line hook shown on the collapsed row */
  headline: string;
  problem: string;
  /** What I built: concrete, scannable points */
  built: string[];
  outcome: string;
  /** For team projects: what I personally owned */
  myPart?: string;
  year: string;
  role: string;
  tech: string[];
  award?: string;
  github?: string;
}

export const projects: Project[] = [
  {
    id: 1,
    title: 'ParkPulse',
    headline: 'Certificate of Excellence winner',
    problem:
      'Parking facilities juggle slots, tickets, memberships and billing across separate tools and manual steps, so operators lack a live view and drivers wait.',
    built: [
      'Live map of 6 zones with colour-coded slot states, overflow alerts and auto-release timers',
      'Time-based ticketing with per-vehicle-type rates, card or cash checkout, and three membership tiers with instant QR passes',
      'Stateless JWT auth (HS256) with 5 access tiers, 14 custom permissions, session timeouts and lockout policies',
      'Parker, a Groq Llama 3.3 assistant, gives staff role-gated analytics; Recharts dashboards cover traffic and revenue',
    ],
    outcome:
      'One real-time platform for drivers and operators, recognised with a Certificate of Excellence for its architecture, real-time engineering and AI integration.',
    year: '2026',
    role: 'Full Stack · System Architecture · AI',
    tech: ['Spring Boot', 'React', 'TypeScript', 'MySQL', 'Groq Llama 3.3', 'Java', 'Tailwind CSS', 'Recharts', 'ZXing'],
    award:
      'Certificate of Excellence for Full-Stack System Architecture, Real-Time Software Engineering and Practical AI Integration',
    github: 'https://github.com/shihaz6/ParkPulse_16',
  },
  {
    id: 2,
    title: 'Rice Leaf Disease CNN',
    headline: '98.68% held-out accuracy, leakage-audited',
    problem:
      'Classify four rice leaf diseases from photos with a model trained from scratch, and prove the score is real rather than inflated by duplicate images.',
    built: [
      'Found leakage behind a too-good 99.7% validation score: perceptual hashing revealed near-duplicates shared across splits',
      'Cleaned 5,932 images to 2,138 with SHA-256, pHash and Union-Find grouping, then rebuilt splits with StratifiedGroupKFold so no group is shared',
      'Five custom CNN variants testing augmentation, BatchNorm, dropout and learning rate, all retrained on the corrected data',
      'Grad-CAM heatmaps confirming the model focuses on lesions, not background',
    ],
    outcome:
      '98.68% accuracy and 0.986 macro-F1 on an untouched test set (299 of 303 correct). All four errors involve the Blast class, which points to the next improvement.',
    year: '2026',
    role: 'Deep Learning · Computer Vision',
    tech: ['TensorFlow', 'Keras', 'Python', 'scikit-learn', 'imagehash', 'Grad-CAM', 'Google Colab'],
    github: 'https://github.com/shihaz6',
  },
  {
    id: 3,
    title: 'AlchemAI',
    headline: 'Agentic RAG with validated citations',
    problem:
      'LLM answers over private documents are hard to trust: retrieval misses exact terms, sources conflict, and citations can be invented.',
    built: [
      'Hybrid search: Chroma semantic + BM25 lexical, fused with reciprocal-rank fusion and reranked to the top five',
      'Agent loop capped at four iterations: entity resolution, sufficiency check, conflict adjudication, follow-up queries',
      'Citation validation against supplied evidence IDs, with a deterministic fallback when generation fails',
      'Ingests .txt, .md, .docx, .pdf and .csv, with optional OCR for scanned PDFs',
    ],
    outcome:
      'Answers grounded in a local corpus, with every citation checked against real evidence and a safe fallback instead of a guess when generation fails.',
    year: '2026',
    role: 'AI · RAG · Agentic Systems',
    tech: ['Python', 'Streamlit', 'ChromaDB', 'BM25', 'Voyage AI', 'OpenRouter'],
    github: 'https://github.com/shihaz6',
  },
  {
    id: 4,
    title: 'Voice POS Order Entry',
    headline: 'Spoken orders to POS, reranker-verified',
    problem:
      'Pharmacy staff key in orders by hand while serving customers. Voice entry has to be fast, but a wrong medicine or strength is not acceptable.',
    built: [
      'Voice grammar of quantity, product, strength with unit normalisation; malformed orders are rejected before any POS search',
      'Progressive fuzzy matching scores name similarity separately from strength, and a Double Metaphone bonus can never rescue a weak match',
      'Deterministic matcher and LLM reranker must agree to add automatically; on disagreement the user picks a candidate or cancels',
      'API key stays in the server environment; regression tests use synthetic products, a simulated DOM and mocked providers',
    ],
    outcome:
      'A working MVP: spoken orders become POS line items only when two independent checks agree, and nothing ever touches checkout or payment.',
    year: '2026',
    role: 'AI · Voice · Browser Extension',
    tech: ['Chrome MV3', 'JavaScript', 'Node.js', 'Groq Whisper', 'GPT-OSS', 'MediaRecorder'],
    github: 'https://github.com/shihaz6',
  },
  {
    id: 5,
    title: 'Voyara',
    headline: 'Led a team-built booking platform',
    problem:
      'A tour-guide platform has many actors (tourists, hotels, transport providers, admins) whose bookings, approvals and permissions all have to stay consistent.',
    built: [
      'Led SLIIT team B3G1-03 across the Spring Boot backend and React frontend',
      'Accommodation module: admin and hotel-partner CRUD, destination search, room and occupancy rules, ownership checks, approval workflow and soft delete that preserves booking history',
      'voyAI travel assistant on Groq (gpt-oss-120b) via an OpenAI-compatible API, with the key kept server-side and local fallback replies',
      'Email verification with single-use, expiring 6-digit codes and a resend flow; unverified accounts can’t sign in',
    ],
    outcome:
      'A team-built Spring Boot + React platform with enforced validation and role-based access across every booking workflow.',
    myPart: 'Team lead. I owned the accommodation module, the voyAI integration and email verification.',
    year: '2026',
    role: 'Team lead · Backend · AI',
    tech: ['Spring Boot 3', 'Spring Security', 'Spring Data JPA', 'SQL Server', 'React', 'TypeScript', 'Groq'],
    github: 'https://github.com/shihaz6',
  },
  {
    id: 6,
    title: 'Home Automation System',
    headline: 'ESP32 to cloud dashboard, with Telegram alerts',
    problem:
      'Control lights, appliances and sensors at home from anywhere, and know immediately when something needs attention.',
    built: [
      'Firebase as the real-time hub: commands, device states and sensor data stay in sync between the dashboard and the ESP32',
      'Web control dashboard on Netlify, with Firebase handling authentication and live updates in the background',
      'Telegram alerts for system events, status changes and safety warnings, even when the dashboard isn’t open',
      'End-to-end IoT architecture covering firmware, cloud database, web deployment and device-to-user messaging',
    ],
    outcome:
      'A complete working system from firmware to cloud to phone, with real-time control and instant alerts.',
    year: '2025',
    role: 'IoT · Embedded · Cloud',
    tech: ['ESP32-S3', 'C++', 'Arduino', 'Firebase', 'Netlify', 'Telegram Bot API'],
    github: 'https://github.com/shihaz6',
  },
];
