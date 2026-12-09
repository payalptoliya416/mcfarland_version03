// Build script that temporarily excludes API routes from static export
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const apiRoutesDir = path.join(__dirname, '..', 'app', 'api');
const tempApiRoutesDir = path.join(__dirname, '..', 'app', '_api_temp');

function copyDir(src, dest) {
  if (!fs.existsSync(dest)) {
    fs.mkdirSync(dest, { recursive: true });
  }
  const entries = fs.readdirSync(src, { withFileTypes: true });
  for (const entry of entries) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) {
      copyDir(srcPath, destPath);
    } else {
      fs.copyFileSync(srcPath, destPath);
    }
  }
}

// Function to append version query (?v=timestamp) to JS and CSS references in HTML files
function addVersionQueryToHtmlFiles(dir, version) {
  if (!fs.existsSync(dir)) return;
  const entries = fs.readdirSync(dir, { withFileTypes: true });

  for (const entry of entries) {
    const fullPath = path.join(dir, entry.name);

    if (entry.isDirectory()) {
      // Don't recurse into _next directory itself
      if (entry.name !== '_next') {
        addVersionQueryToHtmlFiles(fullPath, version);
      }
    } else if (entry.isFile() && entry.name.endsWith('.html')) {
      let content = fs.readFileSync(fullPath, 'utf8');
      
      // Append ?v=version to CSS and JS links in HTML if not already versioned
      const updated = content
        .replace(/(href="\/_next\/static\/chunks\/[^"]+\.css)(?![?])/g, `$1?v=${version}`)
        .replace(/(src="\/_next\/static\/chunks\/[^"]+\.js)(?![?])/g, `$1?v=${version}`);

      if (updated !== content) {
        fs.writeFileSync(fullPath, updated, 'utf8');
      }
    }
  }
}

try {
  // Check if API routes exist
  if (fs.existsSync(apiRoutesDir)) {
    // Copy API routes to temp directory
    if (fs.existsSync(tempApiRoutesDir)) {
      fs.rmSync(tempApiRoutesDir, { recursive: true, force: true });
    }
    copyDir(apiRoutesDir, tempApiRoutesDir);
    
    // Remove API routes from app directory
    fs.rmSync(apiRoutesDir, { recursive: true, force: true });
  }

  // Run sitemap generation before build
  console.log("🗺️  Generating sitemap...");
  try {
    execSync('node scripts/generate-sitemap.js', { stdio: 'inherit', cwd: path.join(__dirname, '..') });
  } catch (e) {
    console.warn("⚠️  Sitemap generation failed, continuing build...");
  }

  // Run Next.js build
  execSync('next build', { stdio: 'inherit', cwd: path.join(__dirname, '..') });

  const outDir = path.join(__dirname, '..', 'out');
  const htaccessSrc = path.join(__dirname, '..', '.htaccess');
  const webConfigSrc = path.join(__dirname, '..', 'web.config');

  if (fs.existsSync(outDir)) {
    // Version tag for cache-busting
    const buildVersion = Date.now();
    console.log(`🏷️  Adding cache version query (?v=${buildVersion}) to static HTML files...`);
    addVersionQueryToHtmlFiles(outDir, buildVersion);
    console.log('✅ Version query added to HTML files!');

    const versionData = JSON.stringify({ version: String(buildVersion) });
    fs.writeFileSync(path.join(outDir, 'version.json'), versionData, 'utf8');
    const publicDir = path.join(__dirname, '..', 'public');
    if (fs.existsSync(publicDir)) {
      fs.writeFileSync(path.join(publicDir, 'version.json'), versionData, 'utf8');
    }
    console.log(`✅ Generated version.json (${buildVersion})`);

    if (fs.existsSync(htaccessSrc)) {
      fs.copyFileSync(htaccessSrc, path.join(outDir, '.htaccess'));
      console.log('✅ Copied .htaccess to out/');
    }
    if (fs.existsSync(webConfigSrc)) {
      fs.copyFileSync(webConfigSrc, path.join(outDir, 'web.config'));
      console.log('✅ Copied web.config to out/');
    }
    const sitemapSrc = path.join(__dirname, '..', 'public', 'sitemap.xml');
    if (fs.existsSync(sitemapSrc)) {
      fs.copyFileSync(sitemapSrc, path.join(outDir, 'sitemap.xml'));
      console.log('✅ Copied sitemap.xml to out/');
    }
  }

} catch (error) {
  console.error('❌ Build failed:', error.message);
  process.exit(1);
} finally {
  // Restore API routes
  if (fs.existsSync(tempApiRoutesDir)) {
    if (fs.existsSync(apiRoutesDir)) {
      fs.rmSync(apiRoutesDir, { recursive: true, force: true });
    }
    copyDir(tempApiRoutesDir, apiRoutesDir);
    fs.rmSync(tempApiRoutesDir, { recursive: true, force: true });
  }
}
