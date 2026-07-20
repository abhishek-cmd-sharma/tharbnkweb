const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'BillPay.jsx');
let content = fs.readFileSync(filePath, 'utf-8');

// The logic is robust, so we just want to replace the wrapper classes to make it dark mode premium
// 1. Main wrapper
content = content.replace(/className="min-h-screen bg-gray-50 pb-12"/g, 'className="min-h-screen bg-[#0f172a] text-white pb-12 pt-8 font-sans"');
content = content.replace(/className={`min-h-screen \${isSuccess \? 'bg-green-50' : 'bg-red-50'} flex items-center justify-center p-4`}/g, 'className={`min-h-screen bg-[#0f172a] text-white flex items-center justify-center p-4 font-sans`}');
content = content.replace(/className="min-h-screen bg-gray-50 flex items-center justify-center p-4"/g, 'className="min-h-screen bg-[#0f172a] text-white flex items-center justify-center p-4 font-sans"');
content = content.replace(/className="min-h-screen bg-white flex flex-col items-center justify-center"/g, 'className="min-h-screen bg-[#0f172a] text-white flex flex-col items-center justify-center font-sans"');

// 2. Titles and text
content = content.replace(/text-gray-800/g, 'text-white');
content = content.replace(/text-gray-900/g, 'text-white');
content = content.replace(/text-gray-700/g, 'text-gray-200');
content = content.replace(/text-gray-500/g, 'text-gray-400');
content = content.replace(/text-gray-600/g, 'text-gray-400');
content = content.replace(/text-gray-300/g, 'text-gray-600');

// 3. Containers / Cards
content = content.replace(/bg-white/g, 'bg-white/5');
content = content.replace(/bg-gray-50/g, 'bg-black/20');
content = content.replace(/border-gray-200/g, 'border-white/10');
content = content.replace(/border-gray-100/g, 'border-white/5');
content = content.replace(/border-gray-300/g, 'border-white/10');
content = content.replace(/shadow-sm/g, 'shadow-[0_0_20px_rgba(0,0,0,0.3)] backdrop-blur-xl');
content = content.replace(/shadow-lg/g, 'shadow-[0_0_30px_rgba(0,0,0,0.4)] backdrop-blur-xl');
content = content.replace(/rounded-xl/g, 'rounded-3xl');
content = content.replace(/rounded-lg/g, 'rounded-2xl');

// 4. Inputs
content = content.replace(/focus:ring-blue-500/g, 'focus:ring-blue-500/50 focus:bg-white/5');

// 5. Buttons
content = content.replace(/bg-blue-600/g, 'bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)] border-0');
content = content.replace(/bg-blue-700/g, 'bg-gradient-to-r from-blue-600 to-indigo-600 shadow-[0_0_20px_rgba(59,130,246,0.3)]');
content = content.replace(/hover:bg-blue-700/g, 'hover:from-blue-500 hover:to-indigo-500 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)]');

fs.writeFileSync(filePath, content);
console.log("Updated BillPay UI");
