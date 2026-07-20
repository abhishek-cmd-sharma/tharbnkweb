const fs = require('fs');
const path = require('path');

const imageMap = {
  "aeps": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1000&auto=format&fit=crop", // Payment terminal
  "money-transfer": "https://images.unsplash.com/photo-1616077168079-7e0ab4ce3011?q=80&w=1000&auto=format&fit=crop", // Mobile banking
  "distributor": "https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=1000&auto=format&fit=crop", // Business team
  "retailer": "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1000&auto=format&fit=crop", // Retail shop payment
  "insurance": "https://images.unsplash.com/photo-1505305976870-c0be1cd39939?q=80&w=1000&auto=format&fit=crop", // Family/security
  "travel": "https://images.unsplash.com/photo-1530521954074-e64f6810b32d?q=80&w=1000&auto=format&fit=crop", // Travel/boarding
  "irctc": "https://images.unsplash.com/photo-1535941339077-2dd1c7963198?q=80&w=1000&auto=format&fit=crop", // Train
  "bus": "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=1000&auto=format&fit=crop", // Bus
  "pan": "https://images.unsplash.com/photo-1589829085413-56de8ae18c73?q=80&w=1000&auto=format&fit=crop", // ID card
  "recharge": "https://images.unsplash.com/photo-1520121401995-928cb5cca245?q=80&w=1000&auto=format&fit=crop", // Mobile phone
  "dth": "https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=1000&auto=format&fit=crop", // TV
  "utility": "https://images.unsplash.com/photo-1550136513-548af4445338?q=80&w=1000&auto=format&fit=crop", // Bills
  "api": "https://images.unsplash.com/photo-1555066931-4365d14bab8c?q=80&w=1000&auto=format&fit=crop", // API
  "white-label": "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=1000&auto=format&fit=crop", // Corporate
  "25plus-services": "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1000&auto=format&fit=crop", // Analytics
  "grow-business": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop"
};

const genericImage = "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop";

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if(fullPath.includes('node_modules')) continue;
    
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.js')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let originalContent = content;

      // 1. REPLACING BROKEN IMAGES
      content = content.replace(/src=["']\/?images\/([^"']+\.[a-z]+)["']/g, (match, filename) => {
        let bestMatch = genericImage;
        const lowercaseName = filename.toLowerCase();
        for (const key in imageMap) {
          if (lowercaseName.includes(key)) {
            bestMatch = imageMap[key];
            break;
          }
        }
        return `src="${bestMatch}"`;
      });
      content = content.replace(/src=["']\/white-label-hero\.png["']/g, `src="${imageMap['white-label']}"`);

      // 2. Wrap unconnected buttons in <Link>
      // Match something like:
      // <button className="...">Text</button>
      // We will look for 100 characters before the button. If it contains "Link " or "<Link" recently, we assume it's wrapped.
      
      const buttonRegex = /<button([^>]+)>(.*?)<\/button>/gs;
      let match;
      let newTokens = [];
      let lastIndex = 0;
      
      while ((match = buttonRegex.exec(content)) !== null) {
        const fullMatch = match[0];
        const attrs = match[1];
        const text = match[2];
        const index = match.index;
        
        let beforeStr = content.substring(Math.max(0, index - 20), index);
        let wrapped = false;
        if (beforeStr.includes('<Link') || beforeStr.includes('<a ')) {
            wrapped = true;
        }
        if (/onClick|type=["']submit["']|onSubmit/.test(attrs)) {
            wrapped = true;
        }
        
        // Push the static text so far
        newTokens.push(content.substring(lastIndex, index));
        
        if (wrapped) {
            newTokens.push(fullMatch);
        } else {
            let target = "/register";
            let textLower = text.toLowerCase();
            if (textLower.includes("contact") || textLower.includes("enquire") || textLower.includes("inquiry")) target = "/contact";
            else if (textLower.includes("login")) target = "/login";
            else if (textLower.includes("retailer") || textLower.includes("aeps")) target = "/TharBnkRetailer";
            else if (textLower.includes("explore")) target = "/about";
            else if (textLower.includes("know more") || textLower.includes("view all") || textLower.includes("search") || textLower.includes("more")) target = "/TharBnkOpportunities";

            newTokens.push(`<Link to="${target}">${fullMatch}</Link>`);
        }
        lastIndex = buttonRegex.lastIndex;
      }
      
      newTokens.push(content.substring(lastIndex));
      let modifiedContent = newTokens.join('');
      
      if (modifiedContent !== originalContent) {
        if (modifiedContent.includes('<Link ') && !modifiedContent.includes('from "react-router-dom"')) {
             if (modifiedContent.includes("react-router-dom")) {
                 modifiedContent = modifiedContent.replace(/import\s+{([^}]*)}\s+from\s+['"]react-router-dom['"];?/, "import { $1, Link } from 'react-router-dom';");
             } else {
                 modifiedContent = `import { Link } from "react-router-dom";\n` + modifiedContent;
             }
        }
        
        fs.writeFileSync(fullPath, modifiedContent, 'utf8');
        console.log(`Updated images and buttons in: ${fullPath}`);
      }
    }
  }
}

processDir(path.join(__dirname, 'src/components'));
