import {
  siArduino,
  siCplusplus,
  siCss,
  siDiscord,
  siDocker,
  siEspressif,
  siFastapi,
  siGit,
  siGithub,
  siGmail,
  siHtml5,
  siInstagram,
  siPython,
  siThreads,
  type SimpleIcon,
} from 'simple-icons';

export const site = {
  name: 'Vessel',
  title: 'Vessel',
  description: '116特選牲',
  quote: 'The unexamined life is not worth living',
  quoteBy: 'Socrates',
  slogan: '嘗試不同的人生',
  avatar: '/images/pochi.webp',
  launched: '2026-08-21T19:55:10+08:00',
  goatcounter: 'sleepomen',
  visitorsBase: 155,
  intro:
    'From TSKH, HSS, 個人認為是一個經歷奇特的人，國小是體育班，國中是美術班，高中前段時間待過雙語班，最後加入人文社會班，從去年開始深耕資訊領域，還算是小白，~~可以說我是一個極致的跨領域人才~~，以人文社會為基礎，資訊科技為輔，跨足社會議題、永續發展以及人工智慧，什麼東西都想試試看，來跟我聊聊吧!',
};

export const nav = [
  { href: '/', label: '首頁', en: 'Home' },
  { href: '/about/', label: '關於', en: 'About' },
  { href: '/experience/', label: '經歷', en: 'Experience' },
  { href: '/blog/', label: '文章', en: 'Blog' },
  { href: '/recommend/', label: '推薦', en: 'Picks' },
  { href: '/links/', label: '友站', en: 'Friends' },
];

export const skills: { label: string; icons: SimpleIcon[] }[] = [
  { label: 'Python', icons: [siPython] },
  { label: 'C++', icons: [siCplusplus] },
  { label: 'Docker', icons: [siDocker] },
  { label: 'HTML / CSS', icons: [siHtml5, siCss] },
  { label: 'Git', icons: [siGit] },
  { label: 'FastAPI', icons: [siFastapi] },
  { label: 'Arduino', icons: [siArduino] },
  { label: 'ESP32', icons: [siEspressif] },
];

export const contacts: { label: string; href: string; icon: SimpleIcon }[] = [
  { label: 'Email', href: 'https://mail.google.com/mail/?view=cm&fs=1&to=yileliu2009@gmail.com', icon: siGmail },
  { label: 'GitHub', href: 'https://github.com/sleepomen', icon: siGithub },
  { label: 'Instagram', href: 'https://instagram.com/yile_.09', icon: siInstagram },
  { label: 'Threads', href: 'https://www.threads.net/@vessel_st.dev', icon: siThreads },
  { label: 'Discord', href: 'https://discord.com/users/1203375529928032267', icon: siDiscord },
];
