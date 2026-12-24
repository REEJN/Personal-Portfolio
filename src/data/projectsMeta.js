import aiSaasImg from '../assets/projects/ai-saas.png';
import embeddedIotImg from '../assets/projects/embedded-iot.png';
import webPortfolioImg from '../assets/projects/web-portfolio.png';
import financeLedgerImg from '../assets/projects/finance-ledger.png';
import serverSystemsImg from '../assets/projects/server-systems.png';

export const PROJECT_COVERS = {
  ai: aiSaasImg,
  embedded: embeddedIotImg,
  web: webPortfolioImg,
  ledger: financeLedgerImg,
  systems: serverSystemsImg,
};

// Curated metadata (descriptions, PNG cover art, and difficulty 1-3) for REEJN's repositories
export const REPO_META_OVERRIDES = {
  'Personal-Portfolio': {
    title: 'Personal Portfolio',
    description:
      'Minimalist monochrome developer portfolio built with React 19, Vite, and live GitHub repository synchronization.',
    image: webPortfolioImg,
    difficulty: 2,
  },
  'SAGIP-X-BANTAY-SUNOG-': {
    title: 'SAGIP-X: Bantay Sunog',
    description:
      'Autonomous indoor firefighting robot pairing Raspberry Pi computer vision, ESP32 actuation, TinyML, and a Three.js digital twin.',
    image: embeddedIotImg,
    difficulty: 3,
  },
  'AI-SAAS-VIDEO-EXPLAINER': {
    title: 'AI SaaS Video Explainer',
    description:
      'Multi-agent pipeline generating 1080p SaaS product explainer videos with Remotion, neural voiceover, and synced timelines.',
    image: aiSaasImg,
    difficulty: 3,
  },
  'Windows-Server-simulator': {
    title: 'Serverlab Simulator',
    description:
      'Interactive Windows Server 2012 R2 training simulator covering BIOS setup, Active Directory forests, OUs, and file sharing.',
    image: serverSystemsImg,
    difficulty: 3,
  },
  'LEDGER-APP': {
    title: 'Ledger Workspace',
    description:
      'Notion-inspired full-stack workspace app for organizing notes, to-do lists, files, folders, and schedules.',
    image: financeLedgerImg,
    difficulty: 2,
  },
  'AI-Study-Reviewer-Backend': {
    title: 'AI Study Reviewer API',
    description:
      'Express.js & TypeScript backend that ingests study materials, validates AI reviewer output with Zod, and exports PDFs.',
    image: aiSaasImg,
    difficulty: 3,
  },
  'Baby-Crying-Smart-Device-ESP32': {
    title: 'ESP32 Baby Cry Monitor',
    description:
      'Smart ESP32 embedded device that detects baby cries, automatically plays soothing lullabies, and alerts parents.',
    image: embeddedIotImg,
    difficulty: 3,
  },
  'OBUNTUs': {
    title: 'OBUNTUs Systems Lab',
    description:
      'Linux OS customization, shell automation scripts, and system environment configuration experiments.',
    image: serverSystemsImg,
    difficulty: 2,
  },
  'Login-and-registers-system': {
    title: 'WinForms Auth System',
    description:
      'Desktop login and user registration application engineered with VB.NET and Windows Forms UI.',
    image: serverSystemsImg,
    difficulty: 1,
  },
  'Web-Dev-For-Beginners': {
    title: 'Web Dev Curriculum',
    description:
      'Structured 24-lesson web development learning track covering HTML, CSS, JavaScript, and browser fundamentals.',
    image: webPortfolioImg,
    difficulty: 1,
  },
};

export function resolveProjectVisuals(repo) {
  const override = REPO_META_OVERRIDES[repo.name];
  if (override) {
    return {
      title: override.title,
      description: repo.description?.trim() ? repo.description : override.description,
      image: override.image,
      difficulty: override.difficulty,
    };
  }

  const nameLower = repo.name.toLowerCase();
  const langLower = (repo.language || '').toLowerCase();

  let image = webPortfolioImg;
  let difficulty = 2;

  if (nameLower.includes('esp32') || nameLower.includes('arduino') || langLower === 'c++') {
    image = embeddedIotImg;
    difficulty = 3;
  } else if (nameLower.includes('ai') || langLower === 'python') {
    image = aiSaasImg;
    difficulty = 3;
  } else if (nameLower.includes('ledger') || nameLower.includes('finance')) {
    image = financeLedgerImg;
    difficulty = 2;
  } else if (nameLower.includes('server') || nameLower.includes('ubuntu') || langLower.includes('basic')) {
    image = serverSystemsImg;
    difficulty = langLower.includes('basic') ? 1 : 2;
  } else if (langLower === 'typescript') {
    difficulty = 3;
  } else if (repo.fork) {
    difficulty = 1;
  }

  const titleFormatted = repo.name
    .replace(/[-_]+/g, ' ')
    .trim()
    .replace(/\b\w/g, (l) => l.toUpperCase());

  return {
    title: titleFormatted,
    description:
      repo.description?.trim() ||
      'Open-source software project engineered with clean architecture and modern tooling.',
    image,
    difficulty,
  };
}
