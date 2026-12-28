import type { Locale } from 'app/i18n/config'
import { defaultLocale } from 'app/i18n/config'

type Dictionary = {
  nav: {
    home: string
    experience: string
    projects: string
    certifications: string
    education: string
    language: string
    contact: string
    skip: string
  }
  home: {
    role: string
    intro: string
    experienceHeading: string
    projectsHeading: string
    certificationsHeading: string
    certificatePdf: string
    educationHeading: string
  }
  projects: {
    title: string
    description: string
  }
  posts: {
    openFullScreen: string
    tools: string
    next: string
    questions: string
    email: string
  }
  footer: {
    email: string
    linkedin: string
    github: string
    rss: string
    copyright: string
  }
  notFound: {
    title: string
    body: string
    back: string
  }
}

export const dictionaries: Record<Locale, Dictionary> = {
  ko: {
    nav: {
      home: '홈',
      experience: '경력',
      projects: '프로젝트',
      certifications: '자격증',
      education: '학력',
      language: '언어',
      contact: '연락처',
      skip: '본문으로 건너뛰기',
    },
    home: {
      role: 'Operations Analyst · Excel, SQL, Python, Power BI · Lean Six Sigma Green Belt',
      intro:
        '워털루대학교에서 수리최적화를 공부했고, 토론토에서 공급망·운영 분석가(Supply Chain / Operations Analyst) 자리를 찾고 있습니다. 한국의 식사 배송 회사에서 기사 14명의 배송 경로를 엑셀로 다시 짜서 총 배송 시간을 23% 줄였습니다. 프로젝트에서는 운영 결정을 실제 데이터로 시험하고, 데이터로 알 수 없는 것도 함께 적습니다.',
      experienceHeading: '경력',
      projectsHeading: '프로젝트',
      certificationsHeading: '자격증',
      certificatePdf: '자격증 PDF 보기',
      educationHeading: '학력',
    },
    projects: {
      title: '프로젝트',
      description: '프로젝트마다 질문, 푼 방법, 결과, 한계를 정리했습니다.',
    },
    posts: {
      openFullScreen: '전체 화면으로 열기',
      tools: '도구',
      next: '다음 프로젝트',
      questions: '이 프로젝트가 궁금하신가요?',
      email: '이메일 보내기',
    },
    footer: {
      email: '이메일',
      linkedin: 'LinkedIn',
      github: 'GitHub',
      rss: 'RSS',
      copyright: 'Yoon Lee · Operations Analyst',
    },
    notFound: {
      title: '404 - 페이지를 찾을 수 없습니다',
      body: '요청하신 페이지가 존재하지 않습니다.',
      back: '홈으로 가기',
    },
  },
  en: {
    nav: {
      home: 'home',
      experience: 'experience',
      projects: 'projects',
      certifications: 'certifications',
      education: 'education',
      language: 'Language',
      contact: 'Contact',
      skip: 'Skip to content',
    },
    home: {
      role: 'Operations Analyst · Excel, SQL, Python, Power BI · Lean Six Sigma Green Belt',
      intro:
        'I studied mathematical optimization at the University of Waterloo and am looking for a supply chain or operations analyst role in Toronto. At a meal delivery company in Korea, I rebuilt routes for 14 drivers in Excel and cut total delivery time by 23%. My projects test operating decisions on real data, and each one says what it can’t show.',
      experienceHeading: 'Experience',
      projectsHeading: 'Projects',
      certificationsHeading: 'Certifications',
      certificatePdf: 'View certificate PDF',
      educationHeading: 'Education',
    },
    projects: {
      title: 'Projects',
      description:
        'Each one covers the question, how I worked on it, what I found, and what it can’t show.',
    },
    posts: {
      openFullScreen: 'Open full screen',
      tools: 'Tools',
      next: 'Next project',
      questions: 'Questions about this project?',
      email: 'Email me',
    },
    footer: {
      email: 'email',
      linkedin: 'linkedin',
      github: 'github',
      rss: 'rss',
      copyright: 'Yoon Lee · Operations Analyst',
    },
    notFound: {
      title: '404 - Page Not Found',
      body: 'The page you are looking for does not exist.',
      back: 'Go to the home page',
    },
  },
}

export function getDictionary(locale: Locale) {
  return dictionaries[locale] ?? dictionaries[defaultLocale]
}
