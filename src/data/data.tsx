import {
  AcademicCapIcon,
  BuildingOffice2Icon,
  CalendarIcon,
  FlagIcon,
  MapIcon,
  SparklesIcon,
} from '@heroicons/react/24/outline';

import GithubIcon from '../components/Icon/GithubIcon';
import InstagramIcon from '../components/Icon/InstagramIcon';
import LinkedInIcon from '../components/Icon/LinkedInIcon';
import heroImage from '../images/header-background.webp';
import porfolioImage1 from '../images/portfolio/portfolio-1.png';
import porfolioImage2 from '../images/portfolio/portfolio-2.jpg';
import porfolioImage3 from '../images/portfolio/portfolio-3.jpg';
import porfolioImage4 from '../images/portfolio/portfolio-4.png';
import porfolioImage5 from '../images/portfolio/portfolio-5.png';
import profilepic from '../images/profilepic.jpg';
import {
  About,
  ContactSection,
  ContactType,
  Hero,
  HomepageMeta,
  PortfolioItem,
  SkillGroup,
  Social,
  TimelineItem,
} from './dataDef';

/**
 * Page meta data
 */
export const homePageMeta: HomepageMeta = {
  title: 'Seamus Moran-Olmsted\'s React Resume Template',
  description: "React Resume for Seamus Moran-Olmsted",
};

/**
 * Section definition
 */
export const SectionId = {
  Hero: 'hero',
  About: 'about',
  Contact: 'contact',
  Portfolio: 'portfolio',
  Resume: 'resume',
  Skills: 'skills',
  Stats: 'stats',
} as const;

export type SectionId = (typeof SectionId)[keyof typeof SectionId];

/**
 * Hero section
 */
export const heroData: Hero = {
  imageSrc: heroImage,
  name: `I'm Seamus Moran-Olmsted.`,
  description: (
    <>
      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
        I'm a Chicago based <strong className="text-stone-100">Aspiring Electrical Engineer</strong>, currently working
        on my startup <strong className="text-stone-100">Neural RIR</strong> building non-invasive neural sensing hardware
        to bring objective, real-time fatigue and effort tracking to strength training and human performance.
      </p>
      <p className="prose-sm text-stone-200 sm:prose-base lg:prose-lg">
        In my free time, you can catch me playing <strong className="text-stone-100">chess</strong>,
        listening to <strong className="text-stone-100">music</strong>, or watching <strong className="text-stone-100">football</strong>.
      </p>
    </>
  ),
  actions: [
    {
      href: `#${SectionId.Resume}`,
      text: 'Resume',
      primary: true,
    },
    {
      href: `#${SectionId.Contact}`,
      text: 'Contact',
      primary: false,
    },
  ],
};

/**
 * About section
 */
export const aboutData: About = {
  profileImageSrc: profilepic,
  description: `I’m a self-taught builder and engineering student currently studying at
  the Illinois Institute of Technology who thrives on taking ambitious, physical
  ideas from zero to working reality. Between lifting weights, playing competitive chess,
  and learning to DJ on the side, I bring a relentless, hands-on curiosity to everything
  I do—whether I’m troubleshooting in a makerspace or jumping into fast-paced team builds.
  I love solving hard, tangible problems with independence and grit, always looking for the
  next steep learning curve.`,
  aboutItems: [
    {label: 'Location', text: 'Chicago, IL', Icon: MapIcon},
    {label: 'Age', text: '19', Icon: CalendarIcon},
    {label: 'Nationality', text: 'Irish / German', Icon: FlagIcon},
    {label: 'Interests', text: 'Chess, Music, Sports', Icon: SparklesIcon},
    {label: 'Study', text: 'Illinois Institute of Technology', Icon: AcademicCapIcon},
    {label: 'Employment', text: 'Neural RIR', Icon: BuildingOffice2Icon},
  ],
};

/**
 * Skills section
 */
export const skills: SkillGroup[] = [
  {
    name: 'Hardware & PCB Design',
    skills: [
      {
        name: 'KiCad',
        level: 8,
      },
      {
        name: 'Fusion 360',
        level: 7,
      },
      {
        name: 'SMD Soldering',
        level: 7,
      },
    ],
  },
  {
    name: 'Embedded & Protocols',
    skills: [
      {
        name: 'Bare-Metal C/C++',
        level: 9,
      },
      {
        name: 'Serial Communication Protocols',
        level: 7,
      },
      {
        name: 'Arduino',
        level: 7,
      },
    ],
  },
  {
    name: 'Signal Processing',
    skills: [
      {
        name: 'Digital Signal Processing',
        level: 9,
      },
      {
        name: 'Analog Filtering',
        level: 7,
      },
      {
        name: 'Adaptive Noise Cancellation',
        level: 5,
      },
    ],
  },
  {
    name: 'Software',
    skills: [
      {
        name: 'Python',
        level: 9,
      },
      {
        name: 'AI/ML',
        level: 7,
      },
      {
        name: 'Git/GitHub ',
        level: 6,
      },
    ],
  },
];

/**
 * Portfolio section
 */
export const portfolioItems: PortfolioItem[] = [
  {
    title: 'Neural RIR',
    description: 'Give a short description of your project here.',
    url: 'https://github.com/SeamusMO/Neural-RIR',
    image: porfolioImage1,
  },
  {
    title: 'T.R.U.N.K.',
    description: 'Give a short description of your project here.',
    url: 'https://github.com/SeamusMO/T.R.U.N.K',
    image: porfolioImage2,
  },
  {
    title: 'Myo Morphos',
    description: 'Give a short description of your project here.',
    url: 'https://github.com/SeamusMO/Myo-Morphos',
    image: porfolioImage3,
  },
  {
    title: 'Trade Kings Fantasy',
    description: 'Give a short description of your project here.',
    url: 'https://github.com/SeamusMO/TradeKingsFantasy',
    image: porfolioImage4,
  },
  {
    title: 'Senior Assasin Home Finder',
    description: 'Give a short description of your project here.',
    url: 'https://github.com/SeamusMO/assassin-home-finder',
    image: porfolioImage5,
  },
];

/**
 * Resume section -- TODO: Standardize resume contact format or offer MDX
 */
export const education: TimelineItem[] = [
  {
    date: 'May 2030',
    location: 'Illinois Institute of Technology',
    title: 'B.S. in Electrical Engineering',
    content: <p>Currently a freshman studying Electrical Engineering with a minor in Economics.</p>,
  },
  {
    date: 'May 2026',
    location: 'Melrose High School',
    title: 'High School Graduate',
    content: <p></p>,
  },
];

export const experience: TimelineItem[] = [
  {
    date: 'May 2026 - Present',
    location: 'Neural RIR',
    title: 'Founder & CEO',
    content: (
      <p>
        Developing non-invasive neural sensing hardware to bring objective,
        real-time fatigue and effort tracking to strength training and human
        performance. By architecting a custom wearable PCB platform for multi-channel
        EXG acquisition alongside an edge DSP and machine learning pipeline, my work
        translates raw EEG and EMG waveforms under dynamic load into real-time Reps
        in Reserve (RIR) estimates—replacing subjective RPE guesswork with physiological
        data. I lead this effort end-to-end, spanning schematic capture, custom semi-dry
        electrode synthesis, embedded firmware optimization, and closed-loop haptic feedback.
      </p>
    ),
  },
  {
    date: 'May 2025 - August 2026',
    location: 'Melrose Family YMCA',
    title: 'Fitness Supervisor',
    content: (
      <p>
        Managed member relations and facility operations in a fast-paced environment,
        honing communication and conflict-resolution skills.
      </p>
    ),
  },
];

/**
 * Contact section
 */

export const contact: ContactSection = {
  headerText: 'Get in touch.',
  description: 'I am avaliable anytime via telephone or email.',
  items: [
    {
      type: ContactType.Email,
      text: 'smoranolmsted@hawk.ilinoistech.edu',
      href: 'mailto:smoranolmsted@hawk.ilinoistech.edu',
    },
    {
      type: ContactType.Phone,
      text: '(617) 991-4188',
      href: 'tel:(617) 991-4188',
    },
    {
      type: ContactType.Instagram,
      text: '@seamusgibson_',
      href: 'https://www.instagram.com/seamusgibson_/',
    },
    {
      type: ContactType.Github,
      text: 'SeamusMO',
      href: 'https://github.com/SeamusMO',
    },
  ],
};

/**
 * Social items
 */
export const socialLinks: Social[] = [
  {label: 'Github', Icon: GithubIcon, href: 'https://github.com/SeamusMO'},
  {label: 'LinkedIn', Icon: LinkedInIcon, href: 'https://www.linkedin.com/in/seamus-moran-olmsted/'},
  {label: 'Instagram', Icon: InstagramIcon, href: 'https://www.instagram.com/seamusgibson_/'},
];
