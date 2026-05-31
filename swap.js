const fs = require('fs');
const file = fs.readFileSync('src/app/invest/page.tsx', 'utf8');

const s1b = file.indexOf('{/* ── $1B OPPORTUNITY SECTION ── */}');
const spricing = file.indexOf('{/* Pricing Tiers Grid */}');
const smarket = file.indexOf('{/* Market Opportunity Section */}');

if (s1b === -1 || spricing === -1 || smarket === -1) {
    console.error("Could not find markers!");
    process.exit(1);
}

// Block A: $1B section
const blockA = file.slice(s1b, spricing);

// Middle: Pricing Tiers up to Market Opportunity
const blockMiddle = file.slice(spricing, smarket);

// Block B: Market Opportunity section
const closingPattern = "      </div>\r\n    </div>\r\n  );\r\n}";
let send = file.lastIndexOf(closingPattern);
if (send === -1) {
    const closingPatternLF = "      </div>\n    </div>\n  );\n}";
    send = file.lastIndexOf(closingPatternLF);
}

if (send === -1) {
    console.error("Could not find closing sequence.");
    process.exit(1);
}

const blockB = file.slice(smarket, send);

const closingTags = file.slice(send);
const part1 = file.slice(0, s1b);

const newFile = part1 + blockB + blockMiddle + blockA + closingTags;
fs.writeFileSync('src/app/invest/page.tsx', newFile, 'utf8');
console.log("File swapped successfully.");
