export type Level = 'core' | 'working' | 'exploring';

export const LEVELS: Record<Level, { label: string; filled: number; hint: string }> = {
  core: { label: 'Core', filled: 3, hint: 'Daily use, shipped in projects' },
  working: { label: 'Working', filled: 2, hint: 'Used in real builds' },
  exploring: { label: 'Exploring', filled: 1, hint: 'Actively learning' },
};

export interface Skill {
  id: string;
  level: Level;
  title: string;
  category: string;
  description: string;
  tools: string[];
}

export interface Group {
  label: string;
  skills: Skill[];
}

export const groups: Group[] = [
  {
    label: 'Languages & fundamentals',
    skills: [
      { id: 'java', level: 'core', title: 'Java', category: 'Language',
        description: 'Object-oriented services and tools, built with SOLID principles and design patterns.',
        tools: ['Java 17', 'Maven', 'JUnit', 'OOP', 'Design Patterns'] },
      { id: 'python', level: 'core', title: 'Python', category: 'Language',
        description: 'Data pipelines, analysis and machine learning code in clean, testable modules.',
        tools: ['Pandas', 'NumPy', 'pytest'] },
      { id: 'cpp', level: 'working', title: 'C++', category: 'Systems',
        description: 'Performance-critical code, embedded firmware and algorithm implementations.',
        tools: ['STL', 'CMake', 'GDB'] },
      { id: 'dsa', level: 'core', title: 'DSA', category: 'Fundamentals',
        description: 'Picking the right structure for the problem and reasoning about time and space.',
        tools: ['Arrays', 'Trees', 'Graphs'] },
    ],
  },
  {
    label: 'Engineering and web',
    skills: [
      { id: 'spring', level: 'working', title: 'Spring Boot', category: 'Framework',
        description: 'Production-style REST APIs with security, persistence and validation.',
        tools: ['Spring MVC', 'Spring Data', 'Spring Security'] },
      { id: 'backend', level: 'working', title: 'Backend', category: 'Engineering',
        description: 'Server-side systems: REST APIs, auth flows, database design and deployment.',
        tools: ['REST', 'MySQL', 'Docker'] },
      { id: 'react', level: 'working', title: 'React', category: 'Frontend',
        description: 'Responsive, component-driven interfaces wired to live backends.',
        tools: ['TypeScript', 'Tailwind', 'Vite'] },
      { id: 'iot', level: 'working', title: 'IoT', category: 'Hardware',
        description: 'Microcontrollers, sensors and cloud-connected embedded systems.',
        tools: ['ESP32', 'Arduino', 'MQTT'] },
    ],
  },
  {
    label: 'AI',
    skills: [
      { id: 'ml', level: 'working', title: 'Machine Learning', category: 'Machine Learning',
        description: 'End-to-end pipelines, from data preparation and features to evaluation.',
        tools: ['scikit-learn', 'Pandas', 'NumPy'] },
      { id: 'dl', level: 'working', title: 'Deep Learning', category: 'Deep Learning',
        description: 'Custom CNNs for image classification, with leakage-aware evaluation and Grad-CAM.',
        tools: ['TensorFlow', 'Keras', 'CNNs', 'Grad-CAM'] },
      { id: 'rag', level: 'working', title: 'RAG & Retrieval', category: 'Retrieval',
        description: 'Hybrid semantic + keyword retrieval with rank fusion and reranking.',
        tools: ['Chroma', 'BM25', 'Hybrid Search', 'Reranking'] },
      { id: 'agents', level: 'working', title: 'Agentic Workflows', category: 'Agents',
        description: 'Bounded LLM agent loops with evidence checks and citation validation.',
        tools: ['OpenRouter', 'Agent Loops', 'Evidence Validation'] },
    ],
  },
];
