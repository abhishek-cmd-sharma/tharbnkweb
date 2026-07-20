const fs = require('fs');
const path = require('path');

const imageMap = {
  "aeps": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1000&auto=format&fit=crop", // Payment terminal
  "money-transfer": "https://images.unsplash.com/photo-1616077168079-7e0ab4ce3011?q=80&w=1000&auto=format&fit=crop", // Mobile banking
  "distributor": "https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=1000&auto=format&fit=crop", // Business team
  "retailer": "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?q=80&w=1000&auto=format&fit=crop", // Retail shop payment
  "dmt": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1000&auto=format&fit=crop", // Map/Transfer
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
  "grow-business": "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=1000&auto=format&fit=crop",
  "agent": "https://images.unsplash.com/photo-1556761175-5973dc0f32b7?q=80&w=1000&auto=format&fit=crop"
};

const genericImage = "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop";

function processDir(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fullPath.includes('node_modules')) continue;
    
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.js')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      let originalContent = content;

      content = content.replace(/<img([^>]*)(\/?)>/gs, (match, attrs, slash) => {
          let newAttrs = attrs;

          // Replace /assets/..., /agent.png, /logo.png, etc if they look like string paths
          newAttrs = newAttrs.replace(/src=["']\/?(assets\/|images\/)?([a-zA-Z0-9_-]+\.[a-z]+)["']/gi, (m, prefix, filename) => {
              // skip known working routes if needed, but let's replace all local string images
              // except /logo.png if it's the tharbank logo? Wait, earlier we replaced tharbank logo with import.
              if (filename.toLowerCase() === 'logo.png' && !prefix) {
                   return m; // let fallback handle it
              }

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

          if (newAttrs.includes('outFile') || newAttrs.includes('onError={(e) =>')) {
              return `<img${newAttrs}${slash ? '/' : ''}>`; // Already has onError or something weird
          }

          if (attrs.includes('onError=')) return match;
          
          return `<img${newAttrs} onError={(e) => { e.target.onerror = null; e.target.src="https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?q=80&w=1000&auto=format&fit=crop"; }} ${slash ? '/' : ''}>`;
      });

      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Updated images in: ${fullPath}`);
      }
    }
  }
}

processDir(path.join(__dirname, 'src/components'));
processDir(path.join(__dirname, 'src/pages'));
