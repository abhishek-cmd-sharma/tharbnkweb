const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'App.js');
let content = fs.readFileSync(filePath, 'utf-8');

// Add import for MerchantOnboarding
content = content.replace(
  /import Login from '\.\/pages\/Login';/,
  "import Login from './pages/Login';\nconst MerchantOnboarding = lazy(() => import('./pages/merchant/MerchantOnboarding'));"
);

// Add route in AnimatedRoutes
content = content.replace(
  /<Route path="\/onboarding" element=\{<PageTransition><ClientOnboarding \/><\/PageTransition>\} \/>/,
  "<Route path=\"/onboarding\" element={<PageTransition><ClientOnboarding /></PageTransition>} />\n        <Route path=\"/merchant-onboarding\" element={<PrivateRoute><PageTransition><MerchantOnboarding /></PageTransition></PrivateRoute>} />"
);

fs.writeFileSync(filePath, content);
console.log("Added MerchantOnboarding route to App.js");
