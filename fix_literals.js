const fs = require('fs');
const path = require('path');
const srcDir = path.join(process.cwd(), 'src');

function fixTemplateLiterals(filePath) {
  let content = fs.readFileSync(filePath, 'utf-8');
  let original = content;

  // Fix ₹₹{...} to ₹${...}
  content = content.replace(/₹₹\{/g, '₹${');
  
  // Fix ₹{...} to ${...} 
  content = content.replace(/₹\{/g, '${');

  if (content !== original) {
    fs.writeFileSync(filePath, content, 'utf-8');
    console.log('Fixed literals in: ' + filePath);
  }
}

function traverse(dir) {
  const files = fs.readdirSync(dir);
  for (const file of files) {
    const fullPath = path.join(dir, file);
    if (fs.statSync(fullPath).isDirectory()) {
      traverse(fullPath);
    } else if (fullPath.endsWith('.js') || fullPath.endsWith('.jsx')) {
      fixTemplateLiterals(fullPath);
    }
  }
}

traverse(srcDir);
