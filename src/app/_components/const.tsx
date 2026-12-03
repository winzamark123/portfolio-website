import { Github, Linkedin, Mail, FilePenLine } from 'lucide-react';
import { siX } from 'simple-icons';

export const SocialProps = [
  {
    icon: (
      <Github className="h-[2rem] w-[2rem] rotate-0 scale-100 transition-all" />
    ),
    url: 'https://github.com/winzamark123',
    description: 'Github',
  },
  {
    icon: (
      <Linkedin className="h-[2rem] w-[2rem] rotate-0 scale-100 transition-all" />
    ),
    url: 'https://www.linkedin.com/in/teeranade-cheng/',
    description: 'LinkedIn',
  },
  {
    icon: (
      <Mail className="h-[2rem] w-[2rem] rotate-0 scale-100 transition-all" />
    ),
    url: 'mailto:teeranadecheng@gmail.com',
    description: 'Mail',
  },
  {
    icon: (
      <FilePenLine className="h-[2rem] w-[2rem] rotate-0 scale-100 transition-all" />
    ),
    url: 'https://drive.google.com/drive/folders/1GgfgmE1ILgwvrgGc5d81xA4FyihqIFUn?usp=sharing',
    description: 'Resume',
  },
  {
    icon: (
      <svg
        role="img"
        viewBox="0 0 24 24"
        xmlns="http://www.w3.org/2000/svg"
        fill="currentColor"
        className="h-[2rem] w-[2rem] rotate-0 scale-100 transition-all"
      >
        <title>{siX.title}</title>
        <path d={siX.path} />
      </svg>
    ),
    url: 'https://x.com/winzamark12',
    description: 'X',
  },
];

export const NavItems = [
  {
    id: 'experience',
    label: 'experience',
  },
  {
    id: 'projects',
    label: 'projects',
  },
  {
    id: 'blogs',
    label: 'blogs',
  },
  {
    id: 'nuggets',
    label: 'nuggets',
  },
];

export const ExperienceProps = [
  {
    company: 'Agora',
    position: 'founding engineer',
    description: 'building AI observability for large enterprise companies',
    url: 'https://www.agora.so/',
    location: 'San Francisco, CA',
  },
  {
    company: 'Interfaze (YC P26) - Prev JigsawStack',
    position: 'founding engineer',
    description:
      'building small langauge models (SLMs) for developer use cases',
    url: 'https://interfaze.ai/',
    location: 'San Francisco, CA',
  },
  {
    company: 'Bustem',
    position: 'frontend software engineer',
    description:
      'founding team at a startup reinforcing brand protection for over 8000+ e-commerce brands',
    url: 'https://bustem.com/',
    location: 'San Francisco, CA',
  },
  {
    company: 'AggieWorks',
    position: 'full-stack software engineer',
    description:
      'led the development of a local business engagement platform \
      enabling 35k+ students to discover deals, \
      increasing engagement with local businesses',
    url: 'https://aggieworks.org/',
    location: 'Davis, CA',
  },
  {
    company: 'Rhombus',
    position: 'software engineer intern',
    description:
      'built a user interface for frontend web admin console to highlight \
      camera visual environment through computer vision and machine learning',
    url: 'https://www.rhombus.com/',
    location: 'Sacramento, CA',
  },
  {
    company: 'HackDavis',
    position: 'techincal product manager',
    description:
      'deployed a website and judging app for a 1000+ person hackathon. \
      with 275k+ visitors, 8300 unique visitors at peak month',
    url: 'https://2024.hackdavis.io/',
    location: 'Davis, CA',
  },
];

export const OSSContributions = [
  {
    org: 'sozercan',
    repo: 'kaset',
    pr_url: 'https://github.com/sozercan/kaset/',
  },
  {
    org: 'zed-industries',
    repo: 'zed',
    pr_url: 'https://github.com/zed-industries/zed/',
  },
  {
    org: 'mintlify',
    repo: 'guides',
    pr_url: 'https://github.com/mintlify/guides/',
  },
  {
    org: 'mixedbread-ai',
    repo: 'mgrep',
    pr_url: 'https://github.com/mixedbread-ai/mgrep/',
  },
  {
    org: 'vercel',
    repo: 'ai',
    pr_url: 'https://github.com/vercel/ai/',
  },
];

export const ProjectList = [
  {
    title: 'git hermes',
    description:
      'an AI-powered CLI tool that generates git commit messages from your staged diffs. fast, lightweight, and configurable',
    github_repo: 'https://github.com/winzamark123/git-hermes',
  },
  {
    title: 'large clipboard history',
    description:
      "a Raycast extension that saves clipboard text too large for Raycast's built-in clipboard history, with search and paste-back.",
    github_repo: 'https://github.com/winzamark123/large-clipboard-history',
    tech_tags: ['typescript', 'raycast'],
  },
  {
    title: 'decaf',
    description: 'your filtered dose of daily news.',
    github_repo: 'https://github.com/winzamark123/decaf',
    url: 'https://www.decafo.co/',
  },
  {
    title: 'open canvas',
    description:
      'bringing AI to your favorite whiteboard. An infinite canvas that allows you to generate code, text, and images with the help of AI. It supports a variety of tools and features to help you brainstorm and create.',
    github_repo: 'https://github.com/winzamark123/open-canvas',
    url: 'https://www.opencanvas.studio/',
    preferred_url: 'https://www.opencanvas.studio/',
  },
  {
    title: 'os deep research',
    description:
      'an open source deep research framework for LLMs. fully customizable, modular, and easy to use. It allows you to run deep research tasks on any topic, generating comprehensive reports and insights using the latest AI models.',
    github_repo: 'https://github.com/JigsawStack/deep-research',
    tech_tags: ['typescript', 'ai sdk'],
  },
  {
    title: 'caMOOra',
    description:
      'a website marketplace which matches student-photographers with clients. focused on providing a platform for students to showcase their work and get hired. It features a robust booking system, portfolio management, and secure payments.',
    github_repo: 'https://github.com/winzamark123/caMOOra',
    url: 'https://camoora.io/',
  },
  {
    title: 'justsayin',
    description:
      "mobile application displaying daily quotes from your favorite authors on your lock screen widget. Start your day with inspiration and wisdom from the world's greatest minds, delivered right to your phone.",
    github_repo: 'https://github.com/winzamark123/JustSayin',
    apple_url: 'https://apps.apple.com/us/app/justsayinapp/id6502377306',
    preferred_url: 'https://apps.apple.com/us/app/justsayinapp/id6502377306',
  },
];

export const NuggetList = [
  {
    quote:
      'The ironic tragedy, that life has to be lived forward but only makes sense in reverse',
  },
  {
    quote:
      'A man has a 1000 problems until he has a health problem, then he has 1 problem',
  },
  {
    quote:
      "Sayre's law - Academic politics are so vicious because the stakes are so small",
  },
  {
    quote:
      'Choose the path that you will regret least, because in life there will always be regret.',
  },
  {
    quote:
      'To get something you never had, you have to do something you never did.',
  },
  {
    quote:
      "Better to know that you're bad for a season than pretend you're good for a lifetime.",
  },
  {
    quote: "It's only delusional until it works",
  },
  {
    quote: 'Motivation gets you started habit is what keeps you going',
  },
  {
    quote:
      'Every guy should have a girl that laughs at his dumbness and enjoys his ego',
    author: 'Yaya Feb 2025',
  },
  {
    quote: "It's easy to connect the dots backwards",
  },
  {
    quote:
      "You don't want to read the same book again if you're gonna get the same result",
    author: 'Yaya March 2025',
  },
  {
    quote: 'Tenacity shines the most brightly under the shadow of desperation',
  },
  {
    quote: '吃得苦中苦，方為人上人',
  },
  {
    quote:
      "To find peace, you don't find a calmer ocean but you build a stronger boat",
    author: 'Chin May 2025',
  },
  {
    quote:
      "It's not about where you're at. It's about what you're doing about where you're at",
  },
  {
    quote:
      'Growth takes place when you are challenged not when you are comfortable.',
  },
  {
    quote:
      'We are what we repeatedly do. Excellence then, is not an act but a habit.',
    author: 'Aristotle',
  },
  {
    quote: 'Rejections are just redirections to better things.',
  },
  {
    quote:
      'Life is a series of rooms and who we get stuck in those rooms with adds up to what our lives are.',
  },
  {
    quote:
      'Everything in your life is a dice roll but you just gotta stack the dice in your favor',
    author: 'Mark Rober',
  },
  {
    quote:
      "If your friends don't have goals, your goal should be to get new friends",
    author: 'Alex H.',
  },
  {
    quote: "You don't respect the idea you respect the title",
    author: 'Harsha 2025',
  },
  {
    quote:
      'Age is no guarantee of efficiency, and youth is no guarantee of innovation',
    author: 'James Bond Skyfall',
  },
  {
    quote: 'Some people are so poor, all they have is money',
    author: 'John D. Rockefeller',
  },
  {
    quote: 'If you can sell nothing you can sell anything',
  },
  {
    quote: 'How can the body survive when the heart and the brain is gone',
    author: 'Yaya Oct 2025',
  },
  {
    quote: "Betrayal doesn't come from people it comes from circumstances",
    author: 'Murim manga',
  },
  {
    quote: 'Ask for forgiveness not permission',
    author: 'Stranger Things',
  },
  {
    quote:
      'People come from the same trunk branch out differently. They diverge',
  },
  {
    quote:
      'if thinking were the puzzles, writing is putting the pieces together',
    author: 'Dan Koe',
  },
  {
    quote: 'There are no permanent solutions in a dynamic environment',
    author: 'Naval Ravikant',
  },
  {
    quote:
      'Branding by definition has to be distinctive. But good design, like math or science, seeks the right answer, and right answers tend to converge.',
    author: 'Paul Graham',
  },
  {
    quote: 'Buying a book means buying time to read as well',
    author: 'Yaya Mar 2026',
  },
];
