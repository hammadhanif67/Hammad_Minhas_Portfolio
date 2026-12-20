import type { Project } from '../types';

function project(
  id: string,
  title: string,
  domain: string,
  meta: string,
  tagline: string,
  stack: string[],
): Project {
  return {
    id,
    title,
    meta,
    tagline,
    stack,
    badge: { label: 'Live', tone: 'live' },
    image: {
      src: '/projects/' + id + '.webp',
      alt: title + ' home page',
      width: 1440,
      height: 850,
    },
    links: [
      {
        href: 'https://' + domain + '.vercel.app/',
        label: 'Live site',
        icon: 'external',
        solid: true,
      },
    ],
  };
}

export const projects: readonly Project[] = [
  project(
    'opframe',
    'Opframe',
    'opframe',
    'Interactive learning',
    'Step through x86 instructions in the browser and watch the registers, memory and stack change. Explore 340 assembly and computer organization topics.',
    ['x86 assembly', 'Playground', 'Visualization'],
  ),
  project(
    'gcuf-student-portal',
    'GCUF Student Portal',
    'gcuf-student-portal',
    'University portal demo',
    'A demonstration of student self-service, with courses, academic records and university services in one place.',
    ['Student dashboard', 'Academic records'],
  ),
  project(
    'stackeron',
    'StackEron',
    'stackeron',
    'Cloud hosting demo',
    'Compare hosting options and assemble a project brief for cloud, VPS or dedicated infrastructure.',
    ['Pricing', 'Stack builder', 'Demo console'],
  ),
  project(
    'skyrow',
    'SKYROW',
    'skyrow',
    'Creative agency',
    'An independent studio site that pairs strategy, identity and digital services with a selection of creative work.',
    ['Vite', 'Brand identity', 'Motion'],
  ),
];
