export interface ProcessStageItem {
  number: string;
  title: string;
  description: string;
}

export interface RoleContributionItem {
  title: string;
  description: string;
}

export interface PersonalCanvasProjectData {
  crumb: string;
  category: string;
  idea: {
    code: string;
    title: string;
    subtitle: string;
    intro: string;
    heroScreenshot: {
      src: string;
      alt: string;
      caption: string;
    };
  };
  value: {
    code: string;
    title: string;
    paragraphs: string[];
    marginNote: string;
    stampLabel: string;
  };
  process: {
    code: string;
    title: string;
    stages: ProcessStageItem[];
    mobileDemo: {
      videoMp4Src: string;
      posterSrc: string;
      caption: string;
      handwrittenLabel: string;
    };
  };
  role: {
    code: string;
    title: string;
    items: RoleContributionItem[];
    description: string;
  };
  explore: {
    code: string;
    title: string;
    intro: string;
    ctaLabel: string;
    ctaUrl: string;
  };
}

export const PERSONAL_CANVAS_PROJECT: PersonalCanvasProjectData = {
  crumb: 'SELECTED WORK · INDEPENDENT DIGITAL PRODUCT',
  category: 'INDEPENDENT DIGITAL PRODUCT',
  idea: {
    code: '01 — THE IDEA',
    title: 'PERSONAL CANVAS',
    subtitle: 'Turning Career Reflection into a Clearer Direction.',
    intro:
      'Personal Canvas is a bilingual, interactive career strategy workbook that helps people explore their experiences, strengths, values and opportunities — turning personal reflection into a clearer picture of their professional direction.',
    heroScreenshot: {
      src: '/assets/aistudio/ChatGPT_Image_Nov_20__2026__07_24_40_PM_08ead913.png',
      alt: 'Personal Canvas main homepage interface featuring the headline Draw a clear, strategic map of your career',
      caption: 'Personal Canvas · Live Web Interface',
    },
  },
  value: {
    code: '02 — THE VALUE',
    title: 'More Than a Career Worksheet.',
    paragraphs: [
      'Career decisions are rarely made through a CV alone. Personal Canvas encourages people to look beyond job titles and examine their capabilities, real-life experiences, values, opportunities, resources and constraints.',
      'It turns scattered thoughts into a structured visual overview, helping users recognise patterns, identify gaps and explore possible directions.',
    ],
    marginNote: '9 dimensions -> one clear picture',
    stampLabel: 'BILINGUAL · EN / 中文',
  },
  process: {
    code: '03 — FROM IDEA TO PRODUCT',
    title: 'From Reflection to a Digital Experience.',
    stages: [
      {
        number: '01',
        title: 'Framework Design',
        description:
          'Developed a nine-dimension framework to help users examine their career experiences, capabilities, values, resources and constraints.',
      },
      {
        number: '02',
        title: 'UX/UI & Content',
        description:
          'Designed the bilingual workbook experience, including question structures, guidance, interaction flows and user-facing content.',
      },
      {
        number: '03',
        title: 'Build & Launch',
        description:
          'Used AI-assisted development tools to turn the concept into a functional web application, test its user experience and publish it online.',
      },
    ],
    mobileDemo: {
      videoMp4Src: '/assets/aistudio/personal_canvas_mobile_web.mp4',
      posterSrc: '/assets/aistudio/personal_canvas_mobile_poster.jpg',
      caption: 'Live Mobile Walkthrough · Personal Canvas',
      handwrittenLabel: 'real mobile recording',
    },
  },
  role: {
    code: '04 — MY CONTRIBUTION',
    title: 'Building the Product, End to End.',
    items: [
      {
        title: 'Product Strategy & Concept',
        description: 'Defined the product vision, target users and core value proposition.',
      },
      {
        title: 'Framework & UX Design',
        description:
          'Created the nine-dimension framework and structured the end-to-end user journey.',
      },
      {
        title: 'Bilingual Content Development',
        description:
          'Developed the workbook questions, guidance and interface content in English and Chinese.',
      },
      {
        title: 'AI-Assisted Development',
        description: 'Used AI tools to build and refine the functional web application.',
      },
      {
        title: 'Testing & Iteration',
        description: 'Reviewed the product experience, identified issues and refined the user journey.',
      },
      {
        title: 'Product Launch',
        description: 'Published the bilingual product online and made it accessible to users.',
      },
    ],
    description:
      'I independently led the product from initial concept to launch, bringing together product thinking, content design and AI-assisted development.',
  },
  explore: {
    code: '05 — EXPLORE THE PRODUCT',
    title: 'Curious to Try It?',
    intro:
      'Explore Personal Canvas and experience the interactive career reflection workbook.',
    ctaLabel: 'EXPLORE PERSONAL CANVAS',
    ctaUrl: 'https://personal-canvas-alpha.vercel.app/',
  },
};
