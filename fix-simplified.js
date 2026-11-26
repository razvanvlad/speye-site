const fs = require('fs');

const langs = ['en', 'fr', 'es', 'it', 'ro', 'zh', 'ar', 'ja'];
const keysToMove = [
    "opp_simplified_title",
    "opp_simplified_p1_1",
    "opp_simplified_p1_2",
    "opp_simplified_p2_1",
    "opp_simplified_p2_2",
    "opp_simplified_p2_3",
    "opp_simplified_quote_1",
    "opp_simplified_quote_2",
    "opp_simplified_quote_3",
    "opp_simplified_quote_4"
];

langs.forEach(lang => {
  const filePath = `src/messages/${lang}.json`;
  let data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  
  if (!data.Invest) data.Invest = {};
  
  keysToMove.forEach(key => {
    if (data.Investor && data.Investor[key]) {
      data.Invest[key] = data.Investor[key];
      delete data.Investor[key];
    }
    // I also copied them to root in ja.json, so move from root too
    if (data[key]) {
        data.Invest[key] = data[key];
        delete data[key];
    }
  });
  
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
});

console.log('Fixed simplified keys namespace.');
