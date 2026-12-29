export const languages = ['en', 'th', 'zh'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'en';

export const langLabel: Record<Lang, string> = { en: 'EN', th: 'TH', zh: '中文' };
export const htmlLang: Record<Lang, string> = { en: 'en', th: 'th', zh: 'zh-Hans' };
export const ogLocale: Record<Lang, string> = { en: 'en_US', th: 'th_TH', zh: 'zh_CN' };

export const ui = {
  en: {
    siteName: 'Pondly',
    tagline: 'A builder’s field notes on AI, tools, and learning in public',
    navHome: 'Home',
    navBlog: 'Blog',
    navAbout: 'About',
    latest: 'Latest posts',
    readMore: 'Read',
    minRead: 'min read',
    pillarsTitle: 'What I write about',
    pillarDev: 'Dev & tools',
    pillarAi: 'AI & productivity',
    pillarLearning: 'Learning notes',
    allPosts: 'All posts',
    noPosts: 'No posts yet.',
    home: 'Home',
    aboutTitle: 'About Pondly',
    aboutBody: 'Pondly is a Thai solo builder, former programmer, and founder. She writes about building with AI, developer tools, and learning in public.',
    subscribe: 'Follow along',
    footerNote: 'Written by Pondly. Available in English, Thai, and Chinese.',
    notFound: 'Page not found',
    ogDefaultAlt: 'Pondly Tech',
  },
  th: {
    siteName: 'Pondly',
    tagline: 'บันทึกจากคนลงมือสร้าง เรื่อง AI เครื่องมือ และการเรียนรู้แบบเปิดเผย',
    navHome: 'หน้าแรก',
    navBlog: 'บทความ',
    navAbout: 'เกี่ยวกับ',
    latest: 'บทความล่าสุด',
    readMore: 'อ่าน',
    minRead: 'นาที',
    pillarsTitle: 'สิ่งที่เขียน',
    pillarDev: 'Dev & tools',
    pillarAi: 'AI & productivity',
    pillarLearning: 'บันทึกการเรียนรู้',
    allPosts: 'บทความทั้งหมด',
    noPosts: 'ยังไม่มีบทความ',
    home: 'หน้าแรก',
    aboutTitle: 'เกี่ยวกับ Pondly',
    aboutBody: 'Pondly เป็นคนไทยที่สร้างธุรกิจเอง อดีตโปรแกรมเมอร์ และผู้ก่อตั้ง เขียนเรื่องการสร้างด้วย AI เครื่องมือสำหรับนักพัฒนา และการเรียนรู้แบบเปิดเผย',
    subscribe: 'ติดตาม',
    footerNote: 'เขียนโดย Pondly มีให้อ่านทั้งอังกฤษ ไทย และจีน',
    notFound: 'ไม่พบหน้านี้',
    ogDefaultAlt: 'Pondly Tech',
  },
  zh: {
    siteName: 'Pondly',
    tagline: '一位构建者关于 AI、工具与公开学习的实笔记',
    navHome: '首页',
    navBlog: '博客',
    navAbout: '关于',
    latest: '最新文章',
    readMore: '阅读',
    minRead: '分钟',
    pillarsTitle: '我写什么',
    pillarDev: '开发与工具',
    pillarAi: 'AI 与效率',
    pillarLearning: '学习笔记',
    allPosts: '全部文章',
    noPosts: '暂无文章',
    home: '首页',
    aboutTitle: '关于 Pondly',
    aboutBody: 'Pondly 是一位泰国的独立构建者、前程序员与创始人。她写作关于用 AI 构建、开发者工具以及公开学习。',
    subscribe: '关注',
    footerNote: '由 Pondly 撰写，提供英文、泰文与中文。',
    notFound: '找不到页面',
    ogDefaultAlt: 'Pondly Tech',
  },
} as const;

export function t(lang: Lang) {
  return ui[lang];
}
