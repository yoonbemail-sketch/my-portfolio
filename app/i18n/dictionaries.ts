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
      skip: '본문으로 건너뛰기',
    },
    home: {
      role: 'Operations Analyst · Mathematical Optimization (OR) · LSSGB',
      intro:
        '워털루대학교에서 수리최적화를 공부했고, 토론토에서 Operations Analyst 자리를 찾고 있습니다. 정리되지 않은 운영 데이터로 모델과 대시보드를 만들고, 실제 결과와 맞는지 확인합니다. 최근에는 Bike Share Toronto의 이동 기록 780만 건으로 야간 배치 계획을 세우고, 운영사의 실제 대여소 기록을 바탕으로 시뮬레이션해 비교했습니다.',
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
      skip: 'Skip to content',
    },
    home: {
      role: 'Operations Analyst · Mathematical Optimization (OR) · LSSGB',
      intro:
        'I studied mathematical optimization at the University of Waterloo and am looking for an Operations Analyst role in Toronto. I turn messy operational data into models and dashboards, then check them against what actually happened. My latest project uses 7.8 million Bike Share Toronto trips to plan overnight bike moves, and tests them against the station counts the operator really had.',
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
