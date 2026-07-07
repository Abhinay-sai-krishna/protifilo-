import { Project, SkillGroup, Certificate, Achievement } from './types';

export const projects: Project[] = [
  {
    id: '01',
    title: 'IOT HOME AUTOMATION',
    subtitle: 'Multi-Language Voice-Controlled System',
    category: 'INTERNET OF THINGS',
    description: 'A smart home automation system using Raspberry Pi Zero W and Google Assistant to control appliances via multilingual voice commands.',
    fullDescription: 'This IoT system enables users to command household appliances using speech in multiple languages. By deploying a local handler on a Raspberry Pi Zero W integrated with Google Assistant APIs and Bluetooth/Wi-Fi modules, the project provides latency-optimized, barrier-free access to automated devices.',
    year: '2025',
    role: 'Founder & Lead Developer',
    tech: ['Python', 'Raspberry Pi', 'Google Assistant', 'IoT', 'Wi-Fi', 'Bluetooth'],
    features: [
      'Real-time low-latency appliance relay toggling',
      'Multilingual natural language parsing for non-English voice controls',
      'Seamless dual wireless communication over Wi-Fi and Bluetooth',
      'Low-power operation suitable for continuous running on Pi Zero W'
    ],
    metrics: [
      { label: 'Relay Latency', value: '< 180ms' },
      { label: 'Language Accuracy', value: '94.5%' },
      { label: 'Active Relays', value: 'Up to 8 channels' }
    ]
  },
  {
    id: '02',
    title: 'DEEPFAKE DETECTOR',
    subtitle: 'Deep-Fake-AI Platform',
    category: 'AI & COMPUTER VISION',
    description: 'An AI-based system to detect deepfake images and videos using advanced CNN models.',
    fullDescription: 'Designed and trained custom Convolutional Neural Networks (CNNs) to analyze facial frames for microscopic digital anomalies and inconsistencies. Leveraging OpenCV and TensorFlow, this platform runs frame-by-frame deep evaluations on media files to mitigate identity fraud and digital misinformation.',
    year: '2025',
    role: 'Core Developer',
    tech: ['Python', 'OpenCV', 'TensorFlow', 'Keras', 'CNN Models', 'Deep Learning'],
    features: [
      'Frame-by-frame convolution analysis for deepfake artifacts',
      'Optimized feature extraction layers trained on open datasets',
      'Real-time confidence scoring for video streams',
      'Detailed reporting of digital media tampering areas'
    ],
    metrics: [
      { label: 'Detection Accuracy', value: '96.2%' },
      { label: 'Inference Speed', value: '32 FPS' },
      { label: 'Dataset Size', value: '15,000+ samples' }
    ]
  },
  {
    id: '03',
    title: 'AI VOICE ASSISTANT',
    subtitle: 'AI-Voice-Tech System',
    category: 'NATURAL LANGUAGE PROCESSING',
    description: 'A multi-language AI voice assistant capable of intelligent speech recognition and natural voice synthesis.',
    fullDescription: 'A standalone voice assistant built from the ground up using advanced speech-to-text algorithms and dynamic natural language processors (NLP). It interprets voice prompts across multiple dialects and generates lifelike synthesized speech feedback for automations and contextual help.',
    year: '2024',
    role: 'Developer & Creator',
    tech: ['Python', 'NLP', 'Text-to-Speech', 'Speech Recognition', 'APIs'],
    features: [
      'Dynamic multi-dialect speech pattern mapping',
      'Contextual memory buffer for keeping conversational threads',
      'Ultra-fast audio processing pipeline with custom audio filters',
      'Seamless connection with local home-automation microservices'
    ],
    metrics: [
      { label: 'Response Latency', value: '< 420ms' },
      { label: 'Languages Supported', value: '4+ Dialects' },
      { label: 'Vocabulary Range', value: 'Context-Aware NLP' }
    ]
  },
  {
    id: '04',
    title: 'PROJECT JEEVAN',
    subtitle: 'AI Healthcare System',
    category: 'HEALTHCARE & AI',
    description: 'An AI-driven healthcare system with sound-based emergency detection and automated alert mechanisms.',
    fullDescription: 'Project Jeevan introduces an ambient audio-sensing system designed to detect healthcare emergencies, such as falling noises, coughing fits, or distress calls. Utilizing high-fidelity sound-classification models and automated messaging triggers, it provides an immediate, hands-free bridge to emergency responders.',
    year: '2025',
    role: 'Lead Architect',
    tech: ['Python', 'AI/ML', 'Sound Classification', 'APIs', 'Alert Integrations'],
    features: [
      'Continuous low-power audio environment analysis',
      'Real-time classification of emergency sound signatures',
      'Immediate dual SMS and Voice call alert broadcast to caregivers',
      'Privacy-safe architecture keeping sound data strictly on-edge'
    ],
    metrics: [
      { label: 'Trigger Time', value: '< 1.2 seconds' },
      { label: 'Emergency Classification', value: '98% recall' },
      { label: 'Edge Latency', value: 'Local DSP processing' }
    ]
  }
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'INTELLIGENT SYSTEMS & AI',
    skills: [
      { name: 'Python & Deep Learning', level: 92, description: 'Training CNN networks, OpenCV frame analysis, TensorFlow models, and natural language synthesis.' },
      { name: 'LangChain & LangGraph', level: 88, description: 'Developing multi-agent conversational structures, prompt chains, and automated workflow agents.' },
      { name: 'N8n & Automation', level: 90, description: 'Engineering highly collaborative software pipelines and AI-driven automation workflows.' }
    ]
  },
  {
    category: 'FULL-STACK & HARDWARE',
    skills: [
      { name: 'React.js & Node.js', level: 90, description: 'Building fast, responsive user interfaces and backend RESTful APIs with Express.' },
      { name: 'IoT, ESP32 & Raspberry Pi', level: 95, description: 'Wiring custom relays, microcontrollers, Blynk systems, and dual wireless communication protocols.' },
      { name: 'SQL & Database Management', level: 85, description: 'Structuring robust schemas, executing database queries, and indexing performance fields.' }
    ]
  },
  {
    category: 'COMPUTER SCIENCE CORE',
    skills: [
      { name: 'Data Structures & Algorithms', level: 88, description: 'Solving algorithmic puzzles, optimizing memory consumption, and managing spatial arrays.' },
      { name: 'Git & Collaborative workflows', level: 90, description: 'Managing source code, continuous integration pipelines, and team environments.' },
      { name: 'C & Embedded C', level: 85, description: 'Low-level hardware register control, sensor reads, and memory-safe firmware execution.' }
    ]
  }
];

export const certificates: Certificate[] = [
  {
    id: 'cert-01',
    title: 'Deep Learning & Neural Networks',
    issuer: 'DeepLearning.AI',
    date: 'February 2025',
    credentialId: 'DL-9823-ASK78',
    skillsCovered: ['TensorFlow', 'Convolutional Neural Networks', 'Hyperparameter Tuning', 'Python']
  },
  {
    id: 'cert-02',
    title: 'Embedded Systems & Real-Time IoT',
    issuer: 'NPTEL (IIT Madras)',
    date: 'November 2024',
    credentialId: 'NPTEL-IITM-24-EMB90',
    skillsCovered: ['Embedded C', 'FreeRTOS', 'ESP32 Registers', 'Low Power BLE']
  },
  {
    id: 'cert-03',
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services (AWS)',
    date: 'January 2025',
    credentialId: 'AWS-CCP-83921-ASK',
    skillsCovered: ['Cloud Architecture', 'AWS IoT Core', 'DynamoDB', 'Serverless APIs']
  },
  {
    id: 'cert-04',
    title: 'Cisco Networking & Endpoint Defense',
    issuer: 'Cisco Systems',
    date: 'October 2024',
    credentialId: 'CSCO-NET-882103',
    skillsCovered: ['Network Protocols', 'Security Architecture', 'Routing & Switching']
  }
];

export const achievements: Achievement[] = [
  {
    id: 'ach-01',
    title: 'Winner (1st Place) - National Smart Campus Hackathon',
    issuer: 'Innovation & Incubation Center',
    date: 'March 2025',
    highlight: 'Designed and deployed ESP32 solar tracking mesh network',
    description: 'Built a self-sustaining wireless mesh network of solar-tracking nodes that optimize battery consumption and stream telemetry data over MQTT with sub-second latencies.'
  },
  {
    id: 'ach-02',
    title: 'National AI Innovator Merit Recognition',
    issuer: 'Department of Science and Technology (DST)',
    date: 'January 2025',
    highlight: 'Selected in Top 50 Student Projects Nationally',
    description: 'Received commendation and development grant for Project Jeevan, an ambient edge-AI sound classifier that detects household medical emergencies on-device with high-fidelity privacy measures.'
  },
  {
    id: 'ach-03',
    title: 'Academic Excellence Honors (ECE Cohort Top 3%)',
    issuer: 'University Senate Board',
    date: 'Academic Year 2024 - 2025',
    highlight: '9.45 CGPA maintained with embedded research projects',
    description: 'Consistently recognized on the Dean’s List for exceptional academic performance, with special credits for publications on microcontroller-based DSP algorithms.'
  },
  {
    id: 'ach-04',
    title: 'Lead Organizer & Invited Workshop Speaker',
    issuer: 'Google Developer Student Clubs (GDSC)',
    date: 'May 2025',
    highlight: 'Delivered hand-on training on AI Agentic Workflows to 150+ students',
    description: 'Conducted an intensive 6-hour physical workshop teaching developers how to integrate LangChain and N8n into full-stack React systems, receiving a 4.9/5 participant feedback rating.'
  }
];
