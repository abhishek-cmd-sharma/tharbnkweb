const fs = require('fs');
const path = require('path');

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

      // Fix the invalid JSX caused by previous run
      // It looks like: <img src="..." alt="..." className="..." / onError={...} >
      // We need to fix it to: <img src="..." alt="..." className="..." onError={...} />
      content = content.replace(/(\s*)\/\s+onError=\{(.*?)\}\s*>/g, ' onError={$2} />');

      // Also there might be duplicate onError if repeatedly run?
      // Not if it just matches the broken string.

      if (content !== originalContent) {
        fs.writeFileSync(fullPath, content, 'utf8');
        console.log(`Fixed broken JSX in: ${fullPath}`);
      }
    }
  }
}

// First, fix the broken syntax I introduced:
processDir(path.join(__dirname, 'src/components'));
processDir(path.join(__dirname, 'src/pages'));
