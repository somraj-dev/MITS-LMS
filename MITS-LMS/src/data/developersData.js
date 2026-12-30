import somrajPhoto from '../assets/somraj-lodhi.jpg'
import tanishkPhoto from '../assets/tanishk-pal.jpg'

/**
 * Developer profile data for the Meet the Developers page (/developers).
 * Unset social links are automatically hidden in the UI.
 */
export const developersData = [
  {
    id: 'somraj-lodhi',
    eyebrow: 'Meet the Developer',
    name: 'Somraj Lodhi',
    initials: 'SL',
    avatar: somrajPhoto,
    avatarClassName: 'h-full w-full object-cover object-center scale-[1.2]',
    role: 'AI/ML Engineer · Full Stack Developer',
    department: 'Artificial Intelligence and Machine Learning (AI & ML)',
    bio: 'Building intelligent systems and engineering digital experiences, from artificial intelligence and machine learning to scalable software platforms and institutional technology.',
    location: 'Gwalior, India',
    socials: {
      github: 'https://github.com/somraj-dev',
      linkedin: 'https://www.linkedin.com/in/somraj-lodhi-843541397/',
      email: null,
    },
  },
  {
    id: 'tanishk-pal',
    eyebrow: 'Meet the Developer',
    name: 'Tanishk Pal',
    initials: 'TP',
    avatar: tanishkPhoto,
    avatarClassName: 'h-full w-full object-cover object-[center_28%]',
    role: 'IoT Engineer · Hardware & Systems Developer',
    department: 'Internet of Things (IoT)',
    bio: 'Working on connected hardware systems, IoT technologies, and practical engineering solutions that bridge physical devices with intelligent software platforms.',
    location: 'Gwalior, India',
    socials: {
      github: 'https://github.com/Tanishkpal24',
      linkedin: 'https://www.linkedin.com/in/tanishk-pal-4a53093a1/',
      email: null,
    },
  },
]
