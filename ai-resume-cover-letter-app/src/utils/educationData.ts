/**
 * Education data for Pakistani and international students.
 * Provides education levels, grading systems, degree names,
 * and location/institution suggestions.
 */

// ── Education Levels ──────────────────────────────────────────────
export interface EducationLevel {
  id: string;
  label: string;
  sublabel?: string;
  degrees: string[];
}

export const educationLevels: EducationLevel[] = [
  {
    id: 'matric',
    label: 'Matriculation / SSC',
    sublabel: 'Secondary School (Class 10)',
    degrees: ['Matric', 'SSC', 'Secondary School Certificate'],
  },
  {
    id: 'intermediate',
    label: 'Intermediate / HSSC',
    sublabel: 'Higher Secondary (Class 12)',
    degrees: ['Intermediate', 'HSSC', 'FSc', 'FSc Pre-Engineering', 'FSc Pre-Medical', 'FA', 'ICom', 'Higher Secondary Certificate'],
  },
  {
    id: 'a-levels',
    label: 'A-Levels / O-Levels',
    sublabel: 'British Curriculum',
    degrees: ['A-Levels', 'O-Levels', 'AS-Levels', 'GCSE'],
  },
  {
    id: 'ib',
    label: 'IB Diploma',
    sublabel: 'International Baccalaureate',
    degrees: ['IB Diploma', 'IB Certificate', 'IB'],
  },
  {
    id: 'bachelors',
    label: "Bachelor's Degree",
    sublabel: 'Undergraduate',
    degrees: [
      'BS', 'BSc', 'BBA', 'BEd', 'BCom', 'BA', 'BFA', 'BArch', 'LLB',
      'BPharm', 'MBBS', 'BDS', 'BSc Nursing', 'BSIT', 'BSCS', 'BSEE',
      'BS Mechanical Engineering', 'BS Civil Engineering', 'BS Electrical Engineering',
      'BE', 'BEng', 'Bachelor of Engineering',
    ],
  },
  {
    id: 'masters',
    label: "Master's Degree",
    sublabel: 'Postgraduate',
    degrees: [
      'MS', 'MSc', 'MBA', 'MA', 'MEd', 'MCom', 'LLM', 'MFA', 'MArch',
      'MPharm', 'MPH', 'MPhil', 'MSIT', 'MCS', 'MSEE',
      'MS Computer Science', 'MS Data Science', 'MS Business Administration',
      'Master of Engineering', 'ME',
    ],
  },
  {
    id: 'phd',
    label: 'PhD / Doctorate',
    sublabel: 'Research Degree',
    degrees: ['PhD', 'Doctor of Philosophy', 'DPhil', 'MD', 'DBA', 'EdD'],
  },
  {
    id: 'diploma',
    label: 'Diploma / Certificate',
    sublabel: 'Vocational Training',
    degrees: ['Diploma', 'Certificate', 'Short Course', 'Professional Certificate', 'Associate Degree'],
  },
];

// ── Grading Systems ───────────────────────────────────────────────
export interface GradingSystem {
  id: string;
  label: string;
  placeholder: string;
  inputType: 'text' | 'select';
  options?: string[];
  suffix?: string;
}

export const gradingSystems: GradingSystem[] = [
  {
    id: 'cgpa',
    label: 'CGPA',
    placeholder: 'e.g., 3.75 / 4.00',
    inputType: 'text',
  },
  {
    id: 'gpa',
    label: 'GPA',
    placeholder: 'e.g., 3.8 / 4.0',
    inputType: 'text',
  },
  {
    id: 'percentage',
    label: 'Percentage',
    placeholder: 'e.g., 85%',
    inputType: 'text',
    suffix: '%',
  },
  {
    id: 'division',
    label: 'Division',
    placeholder: 'Select division',
    inputType: 'select',
    options: [
      'First Division (1st)',
      'Second Division (2nd)',
      'Third Division (3rd)',
      'Distinction',
    ],
  },
  {
    id: 'grade',
    label: 'Grade',
    placeholder: 'e.g., A, B+, A*',
    inputType: 'text',
  },
  {
    id: 'points',
    label: 'Points (IB)',
    placeholder: 'e.g., 38 / 45',
    inputType: 'text',
  },
  {
    id: 'custom',
    label: 'Custom',
    placeholder: 'Enter your grade',
    inputType: 'text',
  },
];

// ── Pakistani Cities ──────────────────────────────────────────────
export const pakistaniCities = [
  'Karachi, Pakistan',
  'Lahore, Pakistan',
  'Islamabad, Pakistan',
  'Rawalpindi, Pakistan',
  'Faisalabad, Pakistan',
  'Multan, Pakistan',
  'Peshawar, Pakistan',
  'Quetta, Pakistan',
  'Hyderabad, Pakistan',
  'Gujranwala, Pakistan',
  'Sialkot, Pakistan',
  'Bahawalpur, Pakistan',
  'Sargodha, Pakistan',
  'Sukkur, Pakistan',
  'Larkana, Pakistan',
  'Abbottabad, Pakistan',
  'Mardan, Pakistan',
  'Mingora, Pakistan',
  'Dera Ghazi Khan, Pakistan',
  'Bahawalnagar, Pakistan',
];

// ── International Cities ──────────────────────────────────────────
export const internationalCities = [
  'New York, USA',
  'London, UK',
  'Toronto, Canada',
  'Sydney, Australia',
  'Dubai, UAE',
  'Riyadh, Saudi Arabia',
  'Doha, Qatar',
  'Kuwait City, Kuwait',
  'Manama, Bahrain',
  'Muscat, Oman',
  'Berlin, Germany',
  'Paris, France',
  'Amsterdam, Netherlands',
  'Singapore',
  'Tokyo, Japan',
  'Seoul, South Korea',
  'Kuala Lumpur, Malaysia',
  'Bangkok, Thailand',
];

// ── Pakistani Universities ────────────────────────────────────────
export const pakistaniUniversities = [
  'University of the Punjab, Lahore',
  'University of Engineering and Technology (UET), Lahore',
  'National University of Sciences and Technology (NUST), Islamabad',
  'Institute of Business Administration (IBA), Karachi',
  'Lahore University of Management Sciences (LUMS)',
  'Quaid-e-Azam University (QAU), Islamabad',
  'University of Karachi',
  'Government College University, Lahore',
  'Aga Khan University, Karachi',
  'University of Engineering and Technology (UET), Taxila',
  'COMSATS University',
  'Bahria University, Islamabad',
  'FAST-NUCES, Karachi',
  'FAST-NUCES, Lahore',
  'FAST-NUCES, Islamabad',
  'NED University of Engineering and Technology, Karachi',
  'University of Central Punjab, Lahore',
  'University of Management and Technology (UMT), Lahore',
  'University of Faisalabad',
  'Gomal University, D.I. Khan',
  'Sindh Agriculture University, Tandojam',
  'University of Balochistan, Quetta',
  'University of Peshawar',
  'Abdul Wali Khan University Mardan',
  'Sukkur IBA University',
  'University of Sargodha',
  'Bahauddin Zakariya University, Multan',
  'University of Gujrat',
  'University of Haripur',
  'Kinnaird College for Women, Lahore',
  'Forman Christian College, Lahore',
];

// ── International Universities ────────────────────────────────────
export const internationalUniversities = [
  'Harvard University',
  'Stanford University',
  'MIT (Massachusetts Institute of Technology)',
  'University of Cambridge',
  'University of Oxford',
  'University of Toronto',
  'University of British Columbia',
  'University of Melbourne',
  'University of Sydney',
  'University of Queensland',
  'King Abdullah University of Science and Technology (KAUST)',
  'American University of Sharjah',
  'Zayed University, Dubai',
  'University of Dubai',
  'Qatar University',
  'Khalifa University, Abu Dhabi',
  'German University in Cairo',
  'American University in Cairo',
  'Middle East University, Dubai',
  'Sunway University, Malaysia',
  'National University of Singapore',
  'University of Malaya',
  'University of Tokyo',
  'Seoul National University',
];

// ── Suggested Fields of Study ─────────────────────────────────────
export const fieldSuggestions = [
  // Pakistani common fields
  'Computer Science', 'Software Engineering', 'Information Technology',
  'Electrical Engineering', 'Mechanical Engineering', 'Civil Engineering',
  'Chemical Engineering', 'Electronics Engineering',
  'Business Administration', 'Commerce', 'Accounting',
  'Economics', 'Finance', 'Marketing',
  'Medicine (MBBS)', 'Dentistry (BDS)', 'Pharmacy',
  'Nursing', 'Public Health',
  'Law (LLB)', 'Political Science', 'International Relations',
  'Physics', 'Chemistry', 'Mathematics', 'Biology',
  'Psychology', 'Sociology', 'English Literature',
  'Islamic Studies', 'Education', 'Mass Communication',
  'Architecture', 'Fine Arts', 'Graphic Design',
  'Data Science', 'Artificial Intelligence', 'Cyber Security',
  // International fields
  'Data Analytics', 'Machine Learning', 'Robotics',
  'Biotechnology', 'Environmental Science', 'Geology',
  'Anthropology', 'Philosophy', 'History', 'Geography',
  'Statistics', 'Operations Research', 'Supply Chain Management',
  'Human Resources', 'Entrepreneurship', 'International Business',
  'Hotel Management', 'Tourism', 'Fashion Design',
  'Film Studies', 'Journalism', 'Public Relations',
];

// ── Phone format hints ────────────────────────────────────────────
export const phoneHints = {
  pakistan: '+92 300 1234567',
  international: '+1 (555) 123-4567',
};

// ── Helper: format grade for display in resume ────────────────────
export function formatGrade(
  gradingSystem: string,
  _gradeLabel: string,
  gradeValue: string
): string {
  if (!gradeValue.trim()) return '';

  const system = gradingSystems.find((g) => g.id === gradingSystem);
  if (!system) return gradeValue;

  switch (gradingSystem) {
    case 'percentage':
      return gradeValue.replace(/%$/, '') + '%';
    case 'cgpa':
    case 'gpa':
      return `${gradeValue} (${system.label})`;
    case 'division':
      return gradeValue;
    case 'grade':
      return `Grade ${gradeValue}`;
    case 'points':
      return `IB Points: ${gradeValue}`;
    default:
      return gradeValue;
  }
}
