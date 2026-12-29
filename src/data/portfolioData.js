export const portfolioData = {
  personal: {
    name: "Joel Jeggy",
    title: "Software engineer",
    lead: "I write software for small devices and large models: ESP32 firmware, computer vision pipelines and memory systems for multi-agent LLMs.",
    bio: "Final-year Computer Science student at Mar Athanasius College of Engineering, Kothamangalam. Based in Aluva, Kerala.",
    status: "B.Tech CSE @ MACE Kothamangalam (2023–2027)",
    location: "Aluva, Kerala, India",
    email: "joeljeggy@gmail.com",
    phone: "+91 8075528254",
    github: "https://github.com/joeljeggy",
    leetcode: "https://leetcode.com/u/joeljeggy/",
    linkedin: "https://linkedin.com/in/joel-jeggy",
    resumeUrl: "/resume.pdf",
    showHostingBadge: false
  },

  codingStats: {
    github: {
      username: "joeljeggy",
      url: "https://github.com/joeljeggy",
      statsUrl: "https://github-readme-stats.vercel.app/api?username=joeljeggy&theme=dark&show_icons=true&hide_border=true&bg_color=0a0a0a&text_color=a1a1aa&title_color=ffffff&icon_color=ffffff",
      topLangsUrl: "https://github-readme-stats.vercel.app/api/top-langs/?username=joeljeggy&theme=dark&hide_border=true&bg_color=0a0a0a&text_color=a1a1aa&title_color=ffffff&layout=compact"
    },
    leetcode: {
      username: "joeljeggy",
      url: "https://leetcode.com/u/joeljeggy/",
      totalSolved: 26,
      easySolved: 9,
      mediumSolved: 15,
      hardSolved: 2,
      categories: [
        { name: "Array", count: 12, size: 48 },
        { name: "Hash Table", count: 9, size: 42 },
        { name: "DFS", count: 7, size: 38 },
        { name: "Tree", count: 6, size: 34 },
        { name: "String", count: 5, size: 32 },
        { name: "Dynamic Programming", count: 4, size: 28 },
        { name: "Two Pointers", count: 4, size: 28 },
        { name: "Matrix", count: 3, size: 24 },
        { name: "Bit Manipulation", count: 2, size: 22 }
      ]
    }
  },

  highlights: [
    { title: "Research Paper", desc: "Persistent Semantic Memory for Multi-Agent LLMs", icon: "FileText" },
    { title: "NASA Space Apps Mentor", desc: "Mentored competing student teams at MACE", icon: "Award" },
    { title: "Embedded Systems", desc: "ESP32, ESP8266, Arduino & Sensor Interfacing", icon: "Cpu" },
    { title: "LLMs & RAG", desc: "Knowledge Banks, Vector Search & Decay Engines", icon: "Brain" },
    { title: "Home Automation", desc: "Home Assistant, ESPHome & Cloudflare Tunnels", icon: "Home" },
    { title: "Computer Vision", desc: "Real-Time YOLO & Gemini Automated Video Alerts", icon: "Eye" }
  ],

  currentFocus: [
    "Adding step counting to TempoRun, so the ESP32 can work out your stride length from an accelerometer instead of you typing it in."
  ],

  projects: [
    {
      id: "recall",
      title: "Recall 2.0",
      subtitle: "Long-term semantic memory for multi-agent LLM systems, with knowledge, dialogue and task banks.",
      category: "AI & ML",
      image: "/images/recall.webp",
      featured: true,
      githubUrl: "https://github.com/joeljeggy/Recall-2.0",
      liveUrl: "https://recall.joeljeggy.dpdns.org/",
      problem: "Multi-agent LLM systems either stuff whole conversation histories into the prompt, which drives up token cost, or use a flat vector store that treats every memory the same regardless of age or use.",
      solution: "Built a memory layer that splits agent state into Knowledge, Dialogue and Task banks. Retrieval blends Sentence Transformer embeddings with BM25 keyword search, memories fade on an Ebbinghaus forgetting curve, and each recall strengthens the memory through spaced repetition.",
      architecture: `
+-------------------------------------------------------------------+
|                     Multi-Agent System Core                       |
+-------------------------------------------------------------------+
                                  |
                                  v
                +-----------------------------------+
                |     Hybrid Retrieval Pipeline     |
                |  (SentenceTransformers + BM25)    |
                +-----------------------------------+
                  /               |               \\
                 v                v                v
      +------------------+ +--------------+ +-----------------+
      |  Knowledge Bank  | | Dialogue Bank| |   Task Bank     |
      | (Facts & Schema) | | (Agent Chat) | | (Goal History)  |
      +------------------+ +--------------+ +-----------------+
                                  |
                                  v
                +-----------------------------------+
                |     Ebbinghaus Decay Engine       |
                |     R = e^(-t / S) Retention     |
                +-----------------------------------+
                                  |
                                  v
                +-----------------------------------+
                |   Flask SSE Real-time Dashboard   |
                +-----------------------------------+
`,
      tech: ["Python", "Flask", "NumPy", "Sentence Transformers", "BM25", "REST API", "SSE"],
      metrics: ["Outperformed hybrid RAG baselines", "Ebbinghaus decay + spaced repetition", "Live SSE dashboard"],
      decisions: [
        "Hybrid dense + BM25 retrieval: semantic embeddings catch paraphrases, while keyword matching keeps exact terms like order IDs from being missed.",
        "Ebbinghaus decay with spaced repetition: retention falls as R = e^(-t/S), and every recall raises S, so useful memories stick and stale dialogue turns are pruned without manual truncation.",
        "Write-time deduplication: new memories too similar to an existing one are rejected, which keeps the banks from bloating."
      ]
    },
    {
      id: "temporun",
      title: "TempoRun",
      subtitle: "ESP32-controlled treadmill that sets its speed from the BPM of the song you're running to.",
      category: "Embedded & IoT",
      image: "/images/tempo_run.webp",
      featured: true,
      githubUrl: "https://github.com/joeljeggy/TempoRun",
      problem: "On a treadmill you set the pace by hand, so it rarely matches the music. Keeping your stride on the beat means constantly adjusting the speed.",
      solution: "A Flask server reads the current Spotify track's BPM, converts it to a target speed using your stride length, and sends start, pause, stop and speed commands to an ESP32 wired to the treadmill. Gemini builds a warm-up, run, sprint and cool-down playlist from your liked songs.",
      architecture: `
+-----------------------+     REST API     +-----------------------+
|  Spotify Web API      | <-------------> |  Flask Python Backend |
|  (Track Audio Features)|                 |  (BPM & Stride Logic) |
+-----------------------+                 +-----------------------+
                                                      |
                                                 Wi-Fi / HTTP
                                                      v
                                          +-----------------------+
                                          | ESP32 Treadmill       |
                                          | Interface             |
                                          +-----------------------+
`,
      tech: ["C++", "Python", "Flask", "ESP32", "Spotify API", "Gemini API"],
      metrics: ["Speed synced to song BPM", "AI-built workout playlists", "Speed cut-out safety limit"],
      decisions: [
        "Speed from tempo: target speed = BPM x stride length x 0.06 km/h, with separate walking and running stride lengths tunable from an admin page.",
        "Safety cut-out: if a fast track would push the target past a set limit (10 km/h by default), the BPM is halved so the belt never jumps to an unsafe speed.",
        "Live metrics: the ESP32 reports speed, distance, time and calories back to the web UI over Wi-Fi."
      ]
    },
    {
      id: "threat-detector",
      title: "Threat Detector",
      subtitle: "CCTV pipeline that spots people with YOLO, has Gemini rate the threat in each clip, and alerts Discord.",
      category: "Computer Vision & AI",
      image: "/images/threat_detector.webp",
      featured: true,
      githubUrl: "https://github.com/joeljeggy/threat-detector",
      problem: "Motion-triggered cameras send alerts for every passing car or swaying branch, and say nothing about whether the person they caught is a threat.",
      solution: "YOLOv11 watches the camera feed for people. When one appears, a short clip is recorded, compressed with ffmpeg and sent to Gemini, which describes what the person is doing and rates the threat out of 10. A Discord webhook carries the alert, and a React dashboard shows the live feed.",
      architecture: `
+----------------------+      OpenCV      +-----------------------+
|  Camera Feed         | -------------> | YOLO Detection Engine |
+----------------------+                  +-----------------------+
                                                      |
                                                 Human Event
                                                      v
+----------------------+      ffmpeg      +-----------------------+
| Discord Alert Channel| <------------- | Gemini Analysis &     |
| (Compressed Clip Card)|                 | Video Compression     |
+----------------------+                  +-----------------------+
`,
      tech: ["Python", "YOLOv11", "Gemini API", "OpenCV", "ffmpeg", "Flask", "React", "Discord Webhooks"],
      metrics: ["Real-time human detection", "Gemini threat score out of 10", "Discord alerts"],
      decisions: [
        "Two-tier check: cheap local YOLO inference filters every frame, and Gemini is only called once a person is detected, which keeps API costs down.",
        "Clips, not frames: buffering a short clip gives Gemini context about what the person is doing, and ffmpeg compression keeps the upload small."
      ]
    },
    {
      id: "home-automation",
      title: "Home Automation",
      subtitle: "Self-hosted Home Assistant setup with ESPHome devices and remote access through a Cloudflare Tunnel.",
      category: "Hardware & Cloud",
      image: "/images/home_automation.webp",
      featured: true,
      liveUrl: "https://ha-2005.joeljeggy.dpdns.org/",
      problem: "Off-the-shelf smart home devices tie you to a vendor's cloud, and reaching a home server from outside usually means opening ports on the router.",
      solution: "Runs Home Assistant with ESP32 and ESP8266 sensors and relays flashed with ESPHome. Remote access goes through a Cloudflare Tunnel, so the setup is reachable over TLS without exposing a single router port.",
      architecture: `
+-----------------------+                 +-----------------------+
|  ESPHome / ESP32      | <-------------> | Home Assistant Core   |
|  Sensors & Relays     |    Local Wi-Fi  | (Automations Engine)  |
+-----------------------+                 +-----------------------+
                                                      |
                                             Cloudflare Tunnel (d)
                                                      v
                                          +-----------------------+
                                          | Encrypted Edge Gateway|
                                          | (Remote Mobile App)   |
                                          +-----------------------+
`,
      tech: ["Home Assistant", "ESPHome", "Cloudflare Tunnel", "YAML", "ESP32 / ESP8266"],
      metrics: ["Cloudflare Tunnel remote access", "No open router ports"],
      decisions: [
        "Cloudflare Tunnel over port forwarding: replaced DDNS and open ports with an outbound tunnel, adding TLS and Cloudflare Access controls in front of the dashboard."
      ]
    }
  ],

  journey: [
    {
      year: "2021 — 2022",
      title: "Electronics & Embedded Hardware",
      desc: "Started building micro-controller systems with Arduino, ESP8266, and C++, building local sensor nodes and automated relays."
    },
    {
      year: "2023",
      title: "Computer Science Engineering @ MACE",
      desc: "Enrolled in B.Tech CSE at Mar Athanasius College of Engineering, Kothamangalam. Focused on core data structures, algorithms, and Python backend engineering."
    },
    {
      year: "2024",
      title: "AI, Computer Vision & Home Assistant",
      desc: "Architected real-time YOLO detection pipelines, Gemini video summarization, and deployed encrypted Home Assistant automation setups."
    },
    {
      year: "2025 — Present",
      title: "Multi-Agent LLMs & Persistent Memory",
      desc: "Engineered Recall (persistent semantic memory for multi-agent LLMs with knowledge/dialog banks and Ebbinghaus decay algorithms). Mentored teams at NASA Space Apps Challenge."
    }
  ],

  skills: {
    programming: ["Python", "C++", "C", "JavaScript", "YAML"],
    ai: ["LLMs", "RAG", "Embeddings", "Vector Search", "YOLO", "Gemini API", "Sentence Transformers", "BM25"],
    backend: ["Flask", "REST APIs", "SSE Streaming", "MongoDB", "Node.js"],
    embedded: ["ESP32", "ESP8266", "Arduino", "ESPHome", "Home Assistant", "Raspberry Pi"],
    tools: ["Git", "Docker", "Linux", "Cloudflare Tunnels", "VS Code", "Vite"]
  },

  education: [
    {
      degree: "B.Tech in Computer Science & Engineering",
      institution: "Mar Athanasius College of Engineering, Kothamangalam",
      period: "2023–2027",
      details: "Current CGPA: 7.84/10 (up to 6th semester)."
    }
  ],

  experience: [
    {
      period: "2026",
      role: "Vajra Hackathon participant",
      institution: "ASME Spectrum 5.0",
      details: "Competed in the Vajra Hackathon at ASME Spectrum 5.0 and was shortlisted for an internship."
    },
    {
      period: "October 2025",
      role: "Technical mentor",
      institution: "NASA Space Apps Challenge (MACE Kothamangalam)",
      details: "Mentored student teams competing in the international NASA Space Apps Challenge hackathon."
    }
  ],

  terminalCommands: {
    help: `Available commands:\n  help        - Display list of commands\n  bio         - View short biography\n  skills      - List technical skills & tech stack\n  projects    - View featured engineering projects\n  contact     - View contact details & social links\n  education   - View degree & academic details\n  clear       - Clear terminal screen`,
    bio: `Joel Jeggy\nSoftware Engineer: Full-Stack, AI & Hardware\nB.Tech CSE @ MACE Kothamangalam (2023–2027)\nFocus: LLM memory systems, computer vision, embedded IoT, web apps`,
    skills: `Programming: Python, C++, C, JavaScript, YAML\nAI / ML: LLMs, RAG, Embeddings, Vector Search, YOLO, Gemini API\nBackend & Hardware: Flask, MongoDB, Node.js, ESP32, ESP8266, Home Assistant, Docker`,
    projects: `Featured Projects:\n1. Recall 2.0 - Long-term semantic memory for multi-agent LLMs\n2. TempoRun - ESP32 treadmill synced to song BPM\n3. Threat Detector - YOLOv11 + Gemini CCTV threat alerts\n4. Home Automation - Home Assistant over a Cloudflare Tunnel`,
    contact: `Email: joeljeggy@gmail.com\nGitHub: https://github.com/joeljeggy\nLinkedIn: https://linkedin.com/in/joel-jeggy\nLeetCode: https://leetcode.com/u/joeljeggy/`,
    education: `B.Tech in Computer Science & Engineering (2023–2027)\nMar Athanasius College of Engineering, Kothamangalam\nCurrent CGPA: 7.84/10`
  }
};
