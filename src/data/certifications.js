import awsGenAiImg from '../assets/badges/aws-genai.png';
import datacampGithubImg from '../assets/badges/datacamp-github-foundations.png';
import openaiAiFoundationsImg from '../assets/badges/openai-ai-foundations.png';
import claudeCode101Img from '../assets/badges/claude-code-101.png';

export const LINKEDIN_PROFILE_URL = 'https://www.linkedin.com/in/dandan-jenree-9a796a417';
export const LINKEDIN_CERTIFICATIONS_URL =
  'https://www.linkedin.com/in/dandan-jenree-9a796a417/details/certifications/';

export const CERTIFICATIONS = [
  {
    id: 'aws-educate-genai',
    type: 'Badge',
    title: 'AWS Educate Introduction to Generative AI',
    issuer: 'Amazon Web Services (AWS)',
    issueDate: 'Dec 2026',
    credentialId: '3fc81882-34c4-4fa2-bf03-c115f66af26f',
    credentialUrl: 'https://www.credly.com/badges/3fc81882-34c4-4fa2-bf03-c115f66af26f',
    badgeImage: awsGenAiImg,
    accent: 'badge-tone-cyan',
  },
  {
    id: 'datacamp-github-foundations',
    type: 'Certificate',
    title: 'GitHub Foundations',
    issuer: 'DataCamp',
    issueDate: 'Dec 2026',
    credentialId: '33f2d0630641e78d0a56bebd04810ecadffa3679',
    credentialUrl:
      'https://www.datacamp.com/completed/statement-of-accomplishment/track/33f2d0630641e78d0a56bebd04810ecadffa3679?utm_medium=organic_social&utm_campaign=sharewidget&utm_content=soa',
    badgeImage: datacampGithubImg,
    accent: 'badge-tone-emerald',
  },
  {
    id: 'openai-ai-foundations',
    type: 'Badge',
    title: 'AI Foundations',
    issuer: 'OpenAI',
    issueDate: 'Dec 2026',
    credentialId: '203774804',
    credentialUrl: LINKEDIN_CERTIFICATIONS_URL,
    badgeImage: openaiAiFoundationsImg,
    accent: 'badge-tone-violet',
  },
  {
    id: 'claude-academy-code-101',
    type: 'Badge',
    title: 'Claude Academy: Claude Code 101',
    issuer: 'Anthropic',
    issueDate: 'Dec 2026',
    credentialId: 'a179653e73bde8c644f38d8942364f41',
    credentialUrl: 'https://academy.claude.com/verify/a179653e73bde8c644f38d8942364f41',
    badgeImage: claudeCode101Img,
    accent: 'badge-tone-amber',
  },
];
