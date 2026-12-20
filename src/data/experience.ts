export interface ExperienceItem {
  year: string;
  title: string;
  sub?: string;
  result: string;
}

export interface ExperienceGroup {
  id: string;
  label: string;
  en: string;
  items: ExperienceItem[];
}

export const experience: ExperienceGroup[] = [
  {
    id: 'info',
    label: '資訊',
    en: 'Information',
    items: [
      { year: '2026', title: 'AITC 人工智慧高中職進階人才培育', result: '正取 學員' },
      { year: '2026', title: 'TAAI 2026 Conference', sub: 'Disaster Hub: AnOpen-Data-Driven RAG-GIS Decision Support Systemfor Disaster Response with Scenario Stress Testing', result: 'Accept' },
    ],
  },
  {
    id: 'humanities',
    label: '人文',
    en: 'Humanities',
    items: [
      { year: '2026', title: 'Change Maker 高中生社創人才培育計畫', sub: '合作單位:更生少年關懷協會', result: '完成一年之培訓計畫' },
      { year: '2026', title: 'CyberFair 網際博覽會', sub: '紀文豪-大起大落的人生', result: '國際金獎' },
      { year: '2026', title: '全國人文永續行動創新應用競賽', sub: '綜合組', result: '佳作 最佳人氣獎' },
      { year: '2025', title: '高中職生AI淨零新世代創造營', result: '入圍決賽' },
      { year: '2025-2026', title: '總統與青年論壇', result: '連續兩屆發表組別' },
      { year: '2026', title: 'TCCA 社會創新教育年會', result: '分享組別' },
      { year: '2026', title: '北二區自主學習聯合成果動態發表競賽', result: '優選' },
      { year: '2026', title: '高雄教育節第七屆自主學習年會', result: '佳作' },
      { year: '2025', title: '國民法官 模擬法庭', result: '秘書組/公關組 組長' },
    ],
  },
  {
    id: 'electrical',
    label: '電機',
    en: 'Electrical',
    items: [
      { year: '2025', title: 'AERC 亞洲機器人競賽', sub: 'B02/B05', result: '第一/佳作' },
      { year: '2026', title: 'AERC 亞洲機器人競賽', sub: 'B02/B05', result: '第二/第二' },
      { year: '2026', title: 'AERC 亞洲機器人競賽', sub: 'B02/B05/B13', result: '佳作/第一/佳作' },
    ],
  },
];
