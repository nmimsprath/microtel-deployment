import fs from 'fs/promises';
import path from 'path';

async function main() {
  const jsonPath = path.join(process.cwd(), 'src', 'data', 'products.json');
  
  const rawData = await fs.readFile(jsonPath, 'utf8');
  const products = JSON.parse(rawData);

  const baseDir = path.join(process.cwd(), 'public');

  for (const product of products) {
    // imageUrl looks like "/assets/epabx/crystal/crystal-308.webp"
    // We want the directory: "public/assets/epabx/crystal/"
    const imageLocalPath = path.join(baseDir, product.imageUrl.replace(/^\//, ''));
    const targetDir = path.dirname(imageLocalPath);
    await fs.mkdir(targetDir, { recursive: true });
    
    // We'll create a text file matching the product name (e.g., crystal-308-info.txt)
    const baseName = path.basename(product.imageUrl, '.webp');
    const txtPath = path.join(targetDir, `${baseName}-info.txt`);

    const fileContent = `PRODUCT NAME: ${product.name}
COMPANY: ${product.company}
CATEGORY: ${product.category}
ESTIMATED PRICE: ${product.estimatedPrice}

DESCRIPTION:
${product.description}

KEY FEATURES:
${product.keyFeatures.map(f => '- ' + f).join('\\n')}
`;

    await fs.writeFile(txtPath, fileContent);
    console.log(`[x] Saved text info: ${txtPath}`);
  }

  console.log('✅ Successfully wrote all text files into their respective matrix folders.');
}

main().catch(console.error);
