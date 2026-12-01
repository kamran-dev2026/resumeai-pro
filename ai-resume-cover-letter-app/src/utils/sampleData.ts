import { ResumeData, CoverLetterData } from '../types';

/**
 * Sample resume used for:
 *  - the hero preview on the landing page
 *  - the live preview beside the form (until the user types their own data)
 *  - the real mini template previews in the template picker
 */

const svgAvatar =
  `<svg xmlns='http://www.w3.org/2000/svg' width='240' height='240'>` +
  `<defs><linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>` +
  `<stop offset='0' stop-color='#6366f1'/><stop offset='1' stop-color='#a855f7'/>` +
  `</linearGradient></defs>` +
  `<rect width='240' height='240' fill='url(#g)'/>` +
  `<text x='120' y='156' font-family='Inter,Arial,sans-serif' font-size='92' font-weight='700' fill='#ffffff' text-anchor='middle'>AK</text>` +
  `</svg>`;

export const samplePhoto = 'data:image/svg+xml;utf8,' + encodeURIComponent(svgAvatar);

export const sampleResume: ResumeData = {
  personalInfo: {
    fullName: 'Ali Khan',
    email: 'ali.khan@example.com',
    phone: '+92 300 1234567',
    location: 'Karachi, Pakistan',
    linkedin: 'linkedin.com/in/ali-khan',
    website: 'alikhan.dev',
    title: 'Software Engineer',
    summary:
      'Software engineer with 3+ years building web applications in React and Node.js. Comfortable owning features end to end — from database design to the final UI — and have shipped work used by tens of thousands of users. Looking to join a product team where clean code and fast delivery both matter.',
    photo: samplePhoto,
  },
  experiences: [
    {
      id: 's1',
      company: 'Systems Limited, Karachi',
      position: 'Software Engineer',
      startDate: 'Mar 2023',
      endDate: '',
      current: true,
      description:
        'Build and maintain client-facing web applications in React and TypeScript, working in an agile team of six engineers.',
      achievements: [
        'Reduced dashboard load time by 42% by memoising expensive queries and splitting the bundle.',
        'Shipped a billing module used by 12,000+ monthly customers with zero post-release defects.',
        'Mentored two interns through their first production releases.',
      ],
    },
    {
      id: 's2',
      company: 'NetSol Technologies, Lahore',
      position: 'Software Engineering Intern',
      startDate: 'Jun 2022',
      endDate: 'Feb 2023',
      current: false,
      description:
        'Worked on internal tooling for the finance division, converting manual spreadsheets into automated reports.',
      achievements: [
        'Automated a weekly reporting process, saving the team roughly 6 hours per week.',
        'Wrote integration tests that caught 15+ bugs before they reached QA.',
      ],
    },
  ],
  education: [
    {
      id: 's3',
      institution: 'National University of Sciences and Technology (NUST)',
      degree: 'BS',
      field: 'Computer Science',
      startDate: '2018',
      endDate: '2022',
      level: 'bachelors',
      gradingSystem: 'cgpa',
      gradeValue: '3.72 / 4.00',
    },
    {
      id: 's4',
      institution: 'Government College University, Lahore',
      degree: 'FSc Pre-Engineering',
      field: 'Physics, Chemistry, Mathematics',
      startDate: '2016',
      endDate: '2018',
      level: 'intermediate',
      gradingSystem: 'percentage',
      gradeValue: '87%',
    },
  ],
  skills: [
    'JavaScript', 'TypeScript', 'React', 'Node.js', 'Python',
    'SQL', 'Git', 'Docker', 'AWS', 'REST APIs',
  ],
  certifications: [
    'AWS Certified Cloud Practitioner',
    'Google Data Analytics Certificate',
  ],
  languages: ['English (Fluent)', 'Urdu (Native)'],
  template: 'modern',
};

/**
 * Fill any empty field of the user's resume with sample data,
 * so the live preview always looks like a real, filled-in CV
 * until the user replaces it with their own.
 */
export function withSampleData(user: ResumeData): ResumeData {
  const s = sampleResume;
  const pi = user.personalInfo;
  return {
    personalInfo: {
      fullName: pi.fullName || s.personalInfo.fullName,
      email: pi.email || s.personalInfo.email,
      phone: pi.phone || s.personalInfo.phone,
      location: pi.location || s.personalInfo.location,
      linkedin: pi.linkedin || s.personalInfo.linkedin,
      website: pi.website || s.personalInfo.website,
      title: pi.title || s.personalInfo.title,
      summary: pi.summary || s.personalInfo.summary,
      photo: pi.photo || s.personalInfo.photo,
    },
    experiences: user.experiences.length ? user.experiences : s.experiences,
    education: user.education.length ? user.education : s.education,
    skills: user.skills.length ? user.skills : s.skills,
    certifications: user.certifications.length ? user.certifications : s.certifications,
    languages: user.languages.length ? user.languages : s.languages,
    template: user.template || 'modern',
  };
}

/* ── localStorage persistence ─────────────────────────────────── */

export const RESUME_STORAGE_KEY = 'resumeai.resume.v1';
export const COVER_STORAGE_KEY = 'resumeai.coverletter.v1';

export function loadJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return { ...fallback, ...(JSON.parse(raw) as T) };
  } catch {
    return fallback;
  }
}

export function saveJSON(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or unavailable — ignore */
  }
}

/**
 * Repairs a resume loaded from storage so missing or outdated fields
 * (e.g. an old entry that used `gpa` instead of `gradeValue`) can never
 * produce uncontrolled inputs in the form.
 */
export function normalizeResume(saved: Partial<ResumeData> | null | undefined): ResumeData {
  const d = saved || {};
  const pi = d.personalInfo || ({} as ResumeData['personalInfo']);
  return {
    personalInfo: {
      fullName: pi.fullName || '',
      email: pi.email || '',
      phone: pi.phone || '',
      location: pi.location || '',
      linkedin: pi.linkedin || '',
      website: pi.website || '',
      title: pi.title || '',
      summary: pi.summary || '',
      photo: pi.photo || '',
    },
    experiences: (d.experiences || []).map((e) => ({
      ...e,
      company: e.company || '',
      position: e.position || '',
      description: e.description || '',
      achievements: Array.isArray(e.achievements) ? e.achievements : [],
    })),
    education: (d.education || []).map((e) => ({
      id: e.id,
      institution: e.institution || '',
      degree: e.degree || '',
      field: e.field || '',
      startDate: e.startDate || '',
      endDate: e.endDate || '',
      level: e.level || '',
      gradingSystem: e.gradingSystem || '',
      gradeValue: e.gradeValue || (e as { gpa?: string }).gpa || '',
    })),
    skills: d.skills || [],
    certifications: d.certifications || [],
    languages: d.languages || [],
    template: d.template || 'modern',
  };
}

export const sampleCoverLetter: { coverLetterData: CoverLetterData; yourInfo: Record<string, string> } = {
  coverLetterData: {
    recipientName: 'Hiring Manager',
    companyName: '',
    jobTitle: '',
    jobDescription: '',
    tone: 'professional',
    keyPoints: [],
  },
  yourInfo: {
    fullName: 'Ali Khan',
    email: 'ali.khan@example.com',
    phone: '+92 300 1234567',
    title: 'Software Engineer',
    skills: 'React, Node.js, TypeScript, Python, SQL',
    previousCompany: 'Systems Limited',
    previousRole: 'Software Engineer',
  },
};
