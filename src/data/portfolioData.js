export const personalInfo = {
  name: 'Divyansh Dubey',
  location: 'Bengaluru, Karnataka, India',
  email: 'divyanshdubey1292@gmail.com',
  phone: '+91-9019262105',
  githubUrl: 'https://github.com/divyanshh19',
  linkedinUrl: 'https://www.linkedin.com/in/divyansh-dubey-83648a244',
  instagramUrl: 'https://instagram.com/divyansh_dubey62',
  leetcodeUrl: 'https://leetcode.com/divyansh_dubey62/',
  shortIntro: 'I build backend services, automated data pipelines and AI-powered applications using Java, Spring Boot, Python and SQL. My work spans data quality monitoring, computer vision, agentic AI and workflow automation.',
}

const driveId = '1OQ9nzJA7A_XT9Qwl_D-eCIutivWDLSrp'
export const resumes = [
  {
    title: 'Software Engineering Resume',
    download: `https://drive.google.com/uc?export=download&id=${driveId}`,
    preview: `https://drive.google.com/file/d/${driveId}/view?usp=sharing`,
  },
  // Set download to a distinct PDF URL to publish this variant. Preview is optional.
  { title: 'Data Engineering & AI Resume', download: null },
]

export const aboutPillars = [
  {
    title: 'Backend Engineering', area: 'Backend Engineering', filter: 'Backend',
    description: 'Spring Boot services with role-based access and transactional trade requests.',
  },
  {
    title: 'Data Engineering & Observability', area: 'Data Engineering & DataOps', filter: 'Data Engineering',
    description: 'ETL pipelines that flag bad records and trace failures back to their source.',
  },
  {
    title: 'Artificial Intelligence & Machine Learning', area: 'Machine Learning & Computer Vision', filter: 'AI/ML',
    description: 'Image classification with model ensembles and Grad-CAM heatmaps.',
  },
  {
    title: 'Agentic AI & Workflow Automation', area: 'Agentic AI & Automation', filter: 'Automation',
    description: 'Runbook retrieval for incident reviews and rule-based routing for approvals.',
  },
]

export const achievementsData = [
  { title: 'LeetCode', description: 'Earned the 100 Days badge twice for consistent problem solving in Java.' },
  { title: 'Smart India Hackathon', description: 'Shortlisted in the internal college selection at RNS Institute of Technology.' },
  { title: 'Web Development & Git', description: 'Led a technical workshop at RNSIT covering HTML, CSS, JavaScript and version control.' },
  { title: 'Under-16 Cricket', description: 'Competed in district-level cricket in the Under-16 age group.' },
]

export const education = {
  institution: 'RNS Institute of Technology, Bengaluru',
  degree: 'B.E. (Honors) in Computer Science and Engineering',
  specialization: 'Artificial Intelligence & Machine Learning',
  period: '2023 – 2027',
  cgpa: '8.8/10',
}

export const certificationsData = [
  { title: 'Introduction to Machine Learning', issuer: 'NPTEL' },
  { title: 'Fundamentals of Java Programming', issuer: 'Certification Assessment' },
  { title: 'Databases and SQL', issuer: 'Certification Assessment' },
  { title: 'Generative AI for Java and Spring Developers', issuer: 'Google' },
  { title: 'Data Structures and Algorithms with Java', issuer: 'Certification Assessment' },
]
