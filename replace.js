const fs = require('fs');
const path = require('path');

function processDir(dir) {
  const items = fs.readdirSync(dir);
  for (const item of items) {
    let fullPath = path.join(dir, item);
    let stat = fs.statSync(fullPath);
    
    let newItem = item.replace(/Tharbank/g, "TharBnk").replace(/tharbank/g, "tharbnk").replace(/THARBANK/g, "THARBNK");
    if (newItem !== item) {
      let newFullPath = path.join(dir, newItem);
      fs.renameSync(fullPath, newFullPath);
      console.log(`Renamed file/dir: ${fullPath} -> ${newFullPath}`);
      fullPath = newFullPath; 
    }
    
    if (fs.statSync(fullPath).isDirectory()) {
      processDir(fullPath);
    } else {
      const ext = path.extname(fullPath).toLowerCase();
      if (['.js', '.jsx', '.html', '.json', '.css', '.md'].includes(ext)) {
        let content = fs.readFileSync(fullPath, 'utf8');
        let newContent = content.replace(/Tharbank/g, "TharBnk")
                                .replace(/tharbank/g, "tharbnk")
                                .replace(/THARBANK/g, "THARBNK");
        if (content !== newContent) {
          fs.writeFileSync(fullPath, newContent, 'utf8');
          console.log("Updated content:", fullPath);
        }
      }
    }
  }
}

const root = __dirname;
if (fs.existsSync(path.join(root, 'src'))) processDir(path.join(root, 'src'));
if (fs.existsSync(path.join(root, 'public'))) processDir(path.join(root, 'public'));

const pkgPath = path.join(root, 'package.json');
if (fs.existsSync(pkgPath)) {
    let content = fs.readFileSync(pkgPath, 'utf8');
    let newContent = content.replace(/Tharbank/g, "TharBnk").replace(/tharbank/g, "tharbnk");
    if (content !== newContent) {
        fs.writeFileSync(pkgPath, newContent, 'utf8');
        console.log("Updated package.json");
    }
}
