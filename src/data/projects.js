import alMosqueImage from '../assets/projects/almosque.jpg';
import stepTrackerImage from '../assets/projects/step tracker.jpeg';
import compareKartImage from '../assets/projects/comparekart.png';

export const projects = [
  {
    title: 'Al Mosque',
    description:
      'A Flutter Islamic utility app with accurate prayer times, Qibla compass, Azan reminders, Hijri date, monthly calendar, and a journal for reflection and action.',
    tags: ['Flutter', 'Dart', 'Adhan', 'SQLite'],
    links: [
      {
        label: 'Play Store',
        href: 'https://play.google.com/store/apps/details?id=com.akbar.almosque&pcampaignid=web_share',
      },
    ],
    image: alMosqueImage,
    accent: 'linear-gradient(135deg, #dcfce7 0%, #bbf7d0 50%, #86efac 100%)',
  },
  {
    title: 'CompareKart',
    description:
      'A responsive, SEO-focused product comparison platform with reusable UI components, dynamic comparison tables, and optimized Next.js routing.',
    tags: ['Next.js', 'React', 'Tailwind CSS', 'Supabase'],
    links: [{ label: 'Live Site', href: 'https://comparekart.sbs/' }],
    image: compareKartImage,
    accent: 'linear-gradient(135deg, #dbeafe 0%, #bfdbfe 55%, #93c5fd 100%)',
  },
  {
    title: 'Step Tracker App',
    description:
      'A Flutter fitness app that tracks daily steps, shows weekly progress, estimates calories, and keeps offline data with local persistence.',
    tags: ['Flutter', 'Dart', 'SQflite', 'Sensors'],
    links: [
      {
        label: 'Play Store',
        href: 'https://play.google.com/store/apps/details?id=com.steptracker.fitness',
      },
    ],
    image: stepTrackerImage,
    accent: 'linear-gradient(135deg, #fef3c7 0%, #fde68a 48%, #fbbf24 100%)',
  },
  {
    title: 'HelpHub',
    description:
      'A collaborative support platform with secure authentication, category-based assistance, private messaging, and responsive React interfaces.',
    tags: ['React', 'Material UI', 'Supabase', 'Jest'],
    links: [{ label: 'GitHub', href: 'https://github.com/aakbarkhan' }],
    accent: 'linear-gradient(135deg, #ede9fe 0%, #ddd6fe 45%, #c4b5fd 100%)',
  },
];
