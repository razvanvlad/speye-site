const fs = require('fs');
const path = require('path');

const locales = ['en', 'fr', 'ro', 'it', 'es', 'zh', 'ar'];
const translations = {
  en: { progress: 'Progress', market: 'Market', partnerships: 'Partnerships', upside: 'Upside' },
  fr: { progress: 'Progrès', market: 'Marché', partnerships: 'Partenariats', upside: 'Potentiel' },
  ro: { progress: 'Progres', market: 'Piață', partnerships: 'Parteneriate', upside: 'Potențial' },
  it: { progress: 'Progresso', market: 'Mercato', partnerships: 'Partnership', upside: 'Potenziale' },
  es: { progress: 'Progreso', market: 'Mercado', partnerships: 'Asociaciones', upside: 'Potencial' },
  zh: { progress: '进展', market: '市场', partnerships: '合作伙伴', upside: '上升空间' },
  ar: { progress: 'التقدم', market: 'السوق', partnerships: 'الشراكات', upside: 'الاحتمالات' }
};

locales.forEach(locale => {
  const filePath = path.join(__dirname, `src/messages/${locale}.json`);
  const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  
  if (!data.Nav) data.Nav = {};
  data.Nav = { ...data.Nav, ...translations[locale] };
  
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
});
