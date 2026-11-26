const fs = require('fs');

const jpTranslations = {
    "market_title": "市場の",
    "market_title_accent": "機会",
    "market_subtitle": "SpEyePhoneは、ライブストリーミング、クリエイターエコノミー、オンデマンドアクセスの交差点に位置しています",
    "market_tam": "TAM: 750億ドル",
    "market_tam_desc": "世界の\nライブストリーミング市場",
    "market_sam": "SAM: 450億ドル",
    "market_sam_desc": "世界の\nクリエイターエコノミー",
    "market_som": "SOM: 150億ドル",
    "market_som_desc": "ターゲットとする\nプレミアムアクセス市場",
    "market_capture_title": "獲得する",
    "market_capture_niche": "150億ドルのニッチ",
    "market_capture_in": "全体",
    "market_capture_market": "750億ドルの市場から",
    "market_capture_desc": "私たちはストリーミング市場全体を獲得しようとしているわけではありません。<strong>リアルタイムのインタラクティブな人間体験</strong>という非常に価値の高い特定のセグメントに焦点を当てています。",
    "market_early_position": "早期参入の優位性",
    "market_early_desc": "この新しいカテゴリーを構築することで市場を先導します。",
    "market_massive_scale": "大規模なスケール",
    "market_massive_desc": "世界中の誰もがクリエイターになることができます。",
    "market_moat": "強力な参入障壁",
    "market_moat_desc": "独自の技術とネットワーク効果による競争優位性。",
    "market_sustainable": "持続可能な成長",
    "market_sustainable_desc": "多様な収益源と高いユーザー継続率。",
    "opp_title": "なぜこれが",
    "opp_title_accent": "10億ドルの機会なのか",
    "opp_subtitle": "私たちがこの市場を支配する理由",
    "opp_uber_tagline": "モビリティのサービス化",
    "opp_uber_desc": "所有を必要とせずに世界の交通市場を変革しました。",
    "opp_airbnb_tagline": "空間のサービス化",
    "opp_airbnb_desc": "空き部屋を数百億ドル規模の世界的なホスピタリティ市場に変えました。",
    "opp_speye_tagline": "ライブ体験のサービス化",
    "opp_speye_desc": "リアルタイムの人間の体験を収益化する新しい市場カテゴリーを構築します。",
    "opp_speye_new_cat": "新しいカテゴリーの創造",
    "opp_val_title": "目標とする評価額",
    "opp_val_sub": "早期の成長と採用により、私たちは急速な拡大を目指しています。",
    "opp_val_accent": "リアルタイム体験のカテゴリーリーダーとしての地位を確立します。",
    "opp_val_target": "目標評価額",
    "opp_badge_early": "初期段階",
    "opp_badge_early_desc": "大きな可能性を秘めた初期段階。",
    "opp_badge_upside": "指数関数的なアップサイド",
    "opp_badge_upside_desc": "グローバルな需要による高いリターン。",
    "opp_badge_market": "巨大な市場規模",
    "opp_badge_market_desc": "数兆ドル規模の市場にアプローチ。",
    "opp_badge_utility": "実用性と価値",
    "opp_badge_utility_desc": "世界中のユーザーに実際の価値を提供します。",
    "opp_invitation": "限定招待",
    "opp_invitation_sub": "現在、限られたパートナーとのプライベートな対話を開始しています。",
    "market_center_desc": "リアルタイムの\nインタラクティブな\n体験"
};

const filePath = 'src/messages/ja.json';
let data = JSON.parse(fs.readFileSync(filePath, 'utf8'));

Object.keys(jpTranslations).forEach(key => {
    data.Investor[key] = jpTranslations[key];
});

// Since the whole file was mangled for these keys, we might need to put them in the root object if they don't belong to Investor. 
// Let's check where they belong in en.json
const enData = JSON.parse(fs.readFileSync('src/messages/en.json', 'utf8'));
// They are actually in the root, not in Investor! 
// Let's copy them to the root.
Object.keys(jpTranslations).forEach(key => {
    data[key] = jpTranslations[key];
});

fs.writeFileSync(filePath, JSON.stringify(data, null, 2) + '\n');
console.log('Fixed ja.json');
