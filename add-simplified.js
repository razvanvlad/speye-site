const fs = require('fs');

const translations = {
  en: {
    "opp_simplified_title": "Simplified Investor Explanation",
    "opp_simplified_p1_1": "The niche SpEyePhone is uniquely positioned to dominate:",
    "opp_simplified_p1_2": "real-time controlled live experiences.",
    "opp_simplified_p2_1": "We are not trying to capture the entire streaming market.",
    "opp_simplified_p2_2": "We are focusing on a very specific high-value segment:",
    "opp_simplified_p2_3": "real-time interactive human experiences.",
    "opp_simplified_quote_1": "“Uber didn’t own all transportation.",
    "opp_simplified_quote_2": "Airbnb didn’t own all hospitality.",
    "opp_simplified_quote_3": "They dominated a new category inside a massive market.",
    "opp_simplified_quote_4": "That’s exactly what SpEyePhone is doing.”"
  },
  fr: {
    "opp_simplified_title": "Explication Simplifiée pour les Investisseurs",
    "opp_simplified_p1_1": "La niche que SpEyePhone est idéalement positionnée pour dominer :",
    "opp_simplified_p1_2": "les expériences en direct contrôlées en temps réel.",
    "opp_simplified_p2_1": "Nous n'essayons pas de capturer tout le marché du streaming.",
    "opp_simplified_p2_2": "Nous nous concentrons sur un segment très spécifique de grande valeur :",
    "opp_simplified_p2_3": "les expériences humaines interactives en temps réel.",
    "opp_simplified_quote_1": "“Uber ne possédait pas tous les transports.",
    "opp_simplified_quote_2": "Airbnb ne possédait pas toute l'hôtellerie.",
    "opp_simplified_quote_3": "Ils ont dominé une nouvelle catégorie au sein d'un marché massif.",
    "opp_simplified_quote_4": "C'est exactement ce que fait SpEyePhone.”"
  },
  es: {
    "opp_simplified_title": "Explicación Simplificada para Inversores",
    "opp_simplified_p1_1": "El nicho que SpEyePhone está posicionado de manera única para dominar:",
    "opp_simplified_p1_2": "experiencias en vivo controladas en tiempo real.",
    "opp_simplified_p2_1": "No estamos intentando capturar todo el mercado de streaming.",
    "opp_simplified_p2_2": "Nos centramos en un segmento de alto valor muy específico:",
    "opp_simplified_p2_3": "experiencias humanas interactivas en tiempo real.",
    "opp_simplified_quote_1": "“Uber no era dueño de todo el transporte.",
    "opp_simplified_quote_2": "Airbnb no era dueño de toda la hospitalidad.",
    "opp_simplified_quote_3": "Dominaron una nueva categoría dentro de un mercado masivo.",
    "opp_simplified_quote_4": "Eso es exactamente lo que SpEyePhone está haciendo.”"
  },
  it: {
    "opp_simplified_title": "Spiegazione Semplificata per gli Investitori",
    "opp_simplified_p1_1": "La nicchia che SpEyePhone è unicamente posizionata per dominare:",
    "opp_simplified_p1_2": "esperienze dal vivo controllate in tempo reale.",
    "opp_simplified_p2_1": "Non stiamo cercando di catturare l'intero mercato dello streaming.",
    "opp_simplified_p2_2": "Ci stiamo concentrando su un segmento di alto valore molto specifico:",
    "opp_simplified_p2_3": "esperienze umane interattive in tempo reale.",
    "opp_simplified_quote_1": "“Uber non possedeva tutti i trasporti.",
    "opp_simplified_quote_2": "Airbnb non possedeva tutta l'ospitalità.",
    "opp_simplified_quote_3": "Hanno dominato una nuova categoria all'interno di un mercato enorme.",
    "opp_simplified_quote_4": "Questo è esattamente ciò che sta facendo SpEyePhone.”"
  },
  ro: {
    "opp_simplified_title": "Explicație Simplificată pentru Investitori",
    "opp_simplified_p1_1": "Nișa pe care SpEyePhone este poziționată unic pentru a o domina:",
    "opp_simplified_p1_2": "experiențe live controlate în timp real.",
    "opp_simplified_p2_1": "Nu încercăm să capturăm întreaga piață de streaming.",
    "opp_simplified_p2_2": "Ne concentrăm pe un segment foarte specific de mare valoare:",
    "opp_simplified_p2_3": "experiențe umane interactive în timp real.",
    "opp_simplified_quote_1": "“Uber nu a deținut toate transporturile.",
    "opp_simplified_quote_2": "Airbnb nu a deținut toată ospitalitatea.",
    "opp_simplified_quote_3": "Au dominat o nouă categorie într-o piață masivă.",
    "opp_simplified_quote_4": "Exact asta face SpEyePhone.”"
  },
  zh: {
    "opp_simplified_title": "简化投资者说明",
    "opp_simplified_p1_1": "SpEyePhone拥有独特优势来主导的利基市场：",
    "opp_simplified_p1_2": "实时控制的现场体验。",
    "opp_simplified_p2_1": "我们并没有试图占领整个流媒体市场。",
    "opp_simplified_p2_2": "我们正专注于一个非常具体的高价值细分市场：",
    "opp_simplified_p2_3": "实时互动的人类体验。",
    "opp_simplified_quote_1": "“优步并没有拥有所有的交通工具。",
    "opp_simplified_quote_2": "爱彼迎并没有拥有所有的酒店。",
    "opp_simplified_quote_3": "他们在一个庞大的市场中主导了一个新的类别。",
    "opp_simplified_quote_4": "这正是SpEyePhone正在做的事情。”"
  },
  ar: {
    "opp_simplified_title": "شرح مبسط للمستثمر",
    "opp_simplified_p1_1": "القطاع الذي يتمركز SpEyePhone بشكل فريد للسيطرة عليه:",
    "opp_simplified_p1_2": "تجارب حية يتم التحكم فيها في الوقت الفعلي.",
    "opp_simplified_p2_1": "نحن لا نحاول الاستيلاء على سوق البث بأكمله.",
    "opp_simplified_p2_2": "نحن نركز على شريحة محددة للغاية وعالية القيمة:",
    "opp_simplified_p2_3": "تجارب بشرية تفاعلية في الوقت الفعلي.",
    "opp_simplified_quote_1": "“لم تمتلك أوبر جميع وسائل النقل.",
    "opp_simplified_quote_2": "لم تمتلك Airbnb جميع وسائل الضيافة.",
    "opp_simplified_quote_3": "لقد سيطروا على فئة جديدة داخل سوق ضخم.",
    "opp_simplified_quote_4": "هذا بالضبط ما يفعله SpEyePhone.”"
  },
  ja: {
    "opp_simplified_title": "投資家向けの簡略化された説明",
    "opp_simplified_p1_1": "SpEyePhoneが圧倒的に支配する独自のニッチ：",
    "opp_simplified_p1_2": "リアルタイムで制御されるライブ体験。",
    "opp_simplified_p2_1": "ストリーミング市場全体を獲得しようとしているわけではありません。",
    "opp_simplified_p2_2": "非常に価値の高い特定のセグメントに焦点を当てています：",
    "opp_simplified_p2_3": "リアルタイムのインタラクティブな人間体験。",
    "opp_simplified_quote_1": "「Uberはすべての交通手段を所有していたわけではありません。",
    "opp_simplified_quote_2": "Airbnbはすべてのホスピタリティを所有していたわけではありません。",
    "opp_simplified_quote_3": "彼らは巨大な市場の中で新しいカテゴリーを支配しました。",
    "opp_simplified_quote_4": "それこそがSpEyePhoneが行っていることです。」"
  }
};

const langs = ['en', 'fr', 'es', 'it', 'ro', 'zh', 'ar', 'ja'];

langs.forEach(lang => {
  const filePath = `src/messages/${lang}.json`;
  let data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
  
  if (!data.Investor) data.Investor = {};
  
  Object.keys(translations[lang]).forEach(key => {
    data.Investor[key] = translations[lang][key];
  });
  
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
});

console.log('Translations added.');
