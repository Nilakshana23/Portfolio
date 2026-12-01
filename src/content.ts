export const profile = {
  name: 'Nilakshana Ledsumikanthan',
  github: 'https://github.com/Nilakshana23',
  linkedin: 'https://www.linkedin.com/in/nilakshana-ledsumikanthan-0a7629302/',
  email: 'nilaks2k02@gmail.com',
  cvUrl: '/assets/Nilakshana-CV.pdf',
  photoUrl: '/assets/profile-photo.jpeg',
};

export const roles = ['Full-Stack Developer', 'Software Engineer', 'Frontend Developer', 'UI/UX Enthusiast'];

export const interests = [
  'Full-Stack Web Development', 'Software Engineering', 'UI/UX Design',
  'Artificial Intelligence Integration', 'Database Management', 'Problem Solving',
];

export const skills = [
  {name:'Frontend Development', items:['React.js','TypeScript','JavaScript','HTML5','CSS3','Tailwind CSS','Responsive Web Design']},
  {name:'Backend Development', items:['Java','Spring Boot','Node.js','Express.js','REST API Development']},
  {name:'Database', items:['PostgreSQL','MongoDB','Supabase']},
  {name:'Tools & Technologies', items:['Git','GitHub','VS Code','IntelliJ IDEA','Postman','Figma']},
];

export type Project = {
  name: string;
  category: string;
  description: string;
  features: string[];
  stack: string[];
  tone: string;
  status?: 'In Progress';
  screenshotUrl?: string;
  githubUrl?: string;
  demoUrl?: string;
};

export const projects: Project[] = [
  {
    name:'TailorMe', category:'Fashion marketplace', tone:'violet', status:'In Progress',
    description:'An AI-powered custom tailoring and fashion marketplace that connects customers with tailors.',
    features:['Custom clothing design and customization','Customer and tailor experiences','Tailor application management','AI-powered design preview concept','Role-based functionality'],
    stack:['React','TypeScript','Tailwind CSS','Supabase'],
    screenshotUrl:'', githubUrl:'', demoUrl:'',
  },
  {
    name:'AgriGuard', category:'Agriculture platform', tone:'green', status:'In Progress',
    description:'An agricultural management platform that helps farmers manage farms and crops and supports agricultural officers.',
    features:['Farm and crop management','Farmer, officer, and admin roles','Agricultural monitoring dashboard','Weather integration planned'],
    stack:['React','TypeScript','Spring Boot','Java','Supabase'],
    screenshotUrl:'', githubUrl:'', demoUrl:'',
  },
  {
    name:'Resume Builder Application', category:'Productivity web app', tone:'blue',
    description:'A web application that helps users create professional resumes.',
    features:['Resume creation and editing','Resume content extraction','PDF generation','AI-powered functionality'],
    stack:['React','Redux','Tailwind CSS','Node.js','Express.js','MongoDB','OpenAI API'],
    screenshotUrl:'', githubUrl:'', demoUrl:'',
  },
  {
    name:'Zentro', category:'Team web project', tone:'amber',
    description:'A university team software engineering project with a deployed web application.',
    features:[], stack:[], screenshotUrl:'/assets/zentro-screenshot.png', githubUrl:'',
    demoUrl:'https://zentro.jeyakumaranpiratheepan120.workers.dev/',
  },
  {
    name:'AstroVault', category:'Space and science mobile app', tone:'rose', status:'In Progress',
    description:'A React Native app for exploring space and science. My feature lets users make favourites personal with notes and photos.',
    features:['Add and edit personal notes on favourites','Attach or replace a camera or gallery photo','Save attachments and show them in favourite details','Handle denied permissions gracefully'],
    stack:['React Native','TypeScript'], screenshotUrl:'', githubUrl:'', demoUrl:'',
  },
];

export const statistics = [
  {label:'Featured projects', value: String(projects.length)},
  {label:'Tools and technologies', value: String(new Set(skills.flatMap(group => group.items).filter(item => !['Responsive Web Design','REST API Development'].includes(item))).size)},
  {label:'Experience', value: ''},
];

export const journey = [
  {title:'Academic journey', detail:'Studying Information Technology at the University of Moratuwa since 2024.'},
  {title:'Personal software projects', detail:'Exploring full-stack development, mobile apps, and ways to integrate AI into practical tools.'},
  {title:'Technical learning', detail:'Practising responsive UI design, REST API development, and database integration through project work.'},
  {title:'Team software engineering', detail:'Collaborating on university software projects, including the deployed Zentro web application.'},
];

export const education = [
  {title:'University of Moratuwa', detail:'B.Sc. (Hons) in Information Technology', date:'2024 – Present'},
  {title:'G.C.E. Advanced Level', detail:'Engineering Technology Stream', date:'2023'},
];
