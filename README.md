# PDF417.PRO Clone

A full-stack Next.js application for generating AAMVA-compliant PDF417 barcodes for US Driver's Licenses and Canadian Provinces.

## Features
- **State-Specific Logic**: Accurate DL number, ICN, and DD generation for 30+ states.
- **Accurate Expiration**: State-specific validity rules (e.g., Arizona 65th birthday, California 5-year cycle).
- **Dual Format Support**: Generate and download barcodes in both PNG and JPG.
- **Modern UI**: Built with Tailwind CSS and shadcn/ui.

## Hosting Instructions

### 1. Prerequisites
- **Node.js**: Version 18.x or higher.
- **Package Manager**: Bun (recommended) or npm.

### 2. Installation
Clone or copy the project files to your server, then run:
\`\`\`bash
bun install
# or
npm install
\`\`\`

### 3. Production Build
Build the Next.js application for production:
\`\`\`bash
bun run build
# or
npm run build
\`\`\`

### 4. Running the Server
Start the production server:
\`\`\`bash
bun run start
# or
npm run start
\`\`\`

### 5. Deployment Options
- **Vercel (Recommended)**: Connect your GitHub repository to Vercel for instant deployment.
- **VPS (Ubuntu/Debian)**: Use **PM2** to keep the process running:
  \`\`\`bash
  npm install -g pm2
  pm2 start bun --name "pdf417-app" -- run start
  \`\`\`
- **Docker**: You can create a Dockerfile using the standard Next.js template.

## Dependencies
- \`next\`: Framework
- \`bwip-js\`: Barcode generation engine
- \`sharp\`: Image processing (for JPG support)
- \`lucide-react\`: Icons
- \`tailwindcss\`: Styling
