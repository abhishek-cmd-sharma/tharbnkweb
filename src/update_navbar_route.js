const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'components', 'Navbar.jsx');
let content = fs.readFileSync(filePath, 'utf-8');

// Add Onboarding to navLinks
content = content.replace(
  /\{ label: 'Settings', path: '\/profile' \},/,
  "{ label: 'Settings', path: '/profile' },\n    { label: 'KYC Onboarding', path: '/merchant-onboarding' },"
);

fs.writeFileSync(filePath, content);
console.log("Added Onboarding to Navbar.jsx");
