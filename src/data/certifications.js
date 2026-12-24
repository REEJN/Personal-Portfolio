import defaultBadgeEmblem from '../assets/badges/credential-emblem.png';

export const LINKEDIN_PROFILE_URL = 'https://www.linkedin.com/in/dandan-jenree-9a796a417';
export const LINKEDIN_CERTIFICATIONS_URL =
  'https://www.linkedin.com/in/dandan-jenree-9a796a417/details/certifications/';

/**
 * Add your LinkedIn certifications and digital badges below.
 * Notes:
 * - Use PNG/JPG/WebP images (avoid SVG files) by placing them in `src/assets/badges/`
 *   and importing them at the top of this file, or leave `badgeImage: defaultBadgeEmblem`.
 * - Each entry renders automatically as a verified badge/certification card.
 *
 * Example entry:
 * {
 *   id: 'cert-1',
 *   type: 'Certification', // 'Certification' | 'Badge'
 *   title: 'Responsive Web Design',
 *   issuer: 'freeCodeCamp',
 *   issueDate: '2025',
 *   credentialId: 'FCC-123456',
 *   credentialUrl: LINKEDIN_CERTIFICATIONS_URL,
 *   badgeImage: defaultBadgeEmblem,
 *   skills: ['HTML5', 'CSS3', 'Accessibility'],
 * }
 */
export const CERTIFICATIONS = [];

export { defaultBadgeEmblem };
