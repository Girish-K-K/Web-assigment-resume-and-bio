/* ===== EDIT YOUR DETAILS HERE (used by every page) ===== */
const PROFILE = {
  name: 'Girish Kusanuramath',
  role: 'Computer Science Engineering Student',
  email: 'girishkusanuramath@gmail.com',
  linkedin: 'https://www.linkedin.com/in/Girish-K-K',
  github: 'https://github.com/Girish-K-K',
  photo: 'images/profile.jpg'   // put your photo in the images folder with this name
};

// c = category heading, v = level %, d = text shown on hover
const SKILLS = [
  { c: 'Languages', n: 'HTML', v: 60, d: 'Can create basic webpage structures.' },
  { c: 'Languages', n: 'CSS', v: 60, d: 'Can style webpages and create responsive designs.' },
  { c: 'Languages', n: 'Java', v: 60, d: 'Understands object-oriented programming and basic Java programs.' },
  { c: 'Languages', n: 'Python', v: 60, d: 'Understands Python basics and simple programming.' },
  { c: 'Languages', n: 'JavaScript', v: 60, d: 'Can add basic interactive features to websites.' },
  { c: 'Tools & Design', n: 'VS Code', v: 60, d: 'Used for writing and managing code.' },
  { c: 'Tools & Design', n: 'Git', v: 60, d: 'Understands basic version control.' },
  { c: 'Tools & Design', n: 'GitHub', v: 60, d: 'Can upload, manage and share coding projects.' },
  { c: 'Tools & Design', n: 'Figma', v: 60, d: 'Can create basic UI designs and layouts.' }
];

// img = reference photo (screenshot) saved in the images folder
// t = title, d = description, s = tags, live = project link (leave '' to hide the button), code = GitHub link (leave '' to hide)
const PROJECTS = [
  { t: 'Bus Pass & Route Management System', e: '🚌', img: 'images/project1.jpg', d: 'Developing a web-based system that allows students to search bus routes, apply for bus passes and view digital passes, while administrators manage buses, routes and applications.', s: ['HTML','CSS','JavaScript','PHP','MySQL','Bootstrap'], g: 'linear-gradient(135deg,#22d3ee,#7c3aed)', live: '', code: '' },
  { t: 'SafeSpher', e: '🪖', img: 'images/project2.jpg', d: 'An innovative safety system combining smart helmet technology with child GPS tracking for improved safety and monitoring.', s: ['GPS','GSM','AI','IoT','Mobile Application'], g: 'linear-gradient(135deg,#3b82f6,#22d3ee)', live: '', code: '' },
  { t: 'Library Book Management System', e: '📚', img: 'images/project3.jpg', d: 'Developed a system to add, search, update and manage library book records efficiently.', s: ['HTML','CSS','JavaScript','PHP','MySQL'], g: 'linear-gradient(135deg,#7c3aed,#3b82f6)', live: '', code: '' }
];

const TYPED = ['Building Web Experiences.', 'Creative Problem Solver.', 'Turning Ideas Into Reality.'];
