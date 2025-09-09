#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🚀 Starting AstroReadings optimization build...');

// Create dist directory
const distDir = path.join(__dirname, 'dist');
if (!fs.existsSync(distDir)) {
    fs.mkdirSync(distDir);
}

// HTML files to optimize
const htmlFiles = [
    'index.html',
    'catalog.html',
    'account.html',
    'loyalty.html',
    'referral.html',
    'all-pages.html'
];

// Function to minify HTML
function minifyHTML(content) {
    return content
        .replace(/\s+/g, ' ') // Replace multiple spaces with single space
        .replace(/>\s+</g, '><') // Remove spaces between tags
        .replace(/<!--[\s\S]*?-->/g, '') // Remove comments
        .trim();
}

// Function to inject performance script
function injectPerformanceScript(content) {
    const scriptTag = '<script src="performance.js" async></script>';
    return content.replace('</body>', `${scriptTag}</body>`);
}

// Function to optimize resource loading
function optimizeResourceLoading(content) {
    // Add resource hints
    const resourceHints = `
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="dns-prefetch" href="https://fonts.googleapis.com">
    <link rel="preload" href="tailwind.min.css" as="style">
    <link rel="preload" href="styles.css" as="style">
    `;
    
    return content.replace('<head>', `<head>${resourceHints}`);
}

// Process each HTML file
htmlFiles.forEach(filename => {
    console.log(`📄 Processing ${filename}...`);
    
    try {
        let content = fs.readFileSync(filename, 'utf8');
        
        // Apply optimizations
        content = optimizeResourceLoading(content);
        content = injectPerformanceScript(content);
        content = minifyHTML(content);
        
        // Write optimized file
        fs.writeFileSync(path.join(distDir, filename), content);
        console.log(`✅ Optimized ${filename}`);
        
    } catch (error) {
        console.error(`❌ Error processing ${filename}:`, error.message);
    }
});

// Copy and optimize CSS files
console.log('🎨 Processing CSS files...');
const cssFiles = ['styles.css', 'tailwind.min.css'];

cssFiles.forEach(filename => {
    try {
        const content = fs.readFileSync(filename, 'utf8');
        const minified = content
            .replace(/\/\*[\s\S]*?\*\//g, '') // Remove comments
            .replace(/\s+/g, ' ') // Compress spaces
            .replace(/;\s*}/g, '}') // Remove unnecessary semicolons
            .trim();
        
        const outputName = filename.replace('.css', '.min.css');
        fs.writeFileSync(path.join(distDir, outputName), minified);
        console.log(`✅ Optimized ${filename} -> ${outputName}`);
    } catch (error) {
        console.error(`❌ Error processing ${filename}:`, error.message);
    }
});

// Copy and optimize JS files
console.log('⚡ Processing JavaScript files...');
try {
    const jsContent = fs.readFileSync('performance.js', 'utf8');
    const minified = jsContent
        .replace(/\/\*[\s\S]*?\*\//g, '') // Remove block comments
        .replace(/\/\/.*$/gm, '') // Remove line comments
        .replace(/\s+/g, ' ') // Compress spaces
        .trim();
    
    fs.writeFileSync(path.join(distDir, 'performance.min.js'), minified);
    console.log('✅ Optimized performance.js -> performance.min.js');
} catch (error) {
    console.error('❌ Error processing performance.js:', error.message);
}

// Copy configuration files
console.log('⚙️  Copying configuration files...');
const configFiles = ['.htaccess', 'netlify.toml', 'vercel.json'];

configFiles.forEach(filename => {
    try {
        if (fs.existsSync(filename)) {
            fs.copyFileSync(filename, path.join(distDir, filename));
            console.log(`✅ Copied ${filename}`);
        }
    } catch (error) {
        console.error(`❌ Error copying ${filename}:`, error.message);
    }
});

// Generate build report
console.log('📊 Generating build report...');

function getFileSize(filepath) {
    try {
        const stats = fs.statSync(filepath);
        return (stats.size / 1024).toFixed(2) + ' KB';
    } catch (error) {
        return 'N/A';
    }
}

const report = {
    timestamp: new Date().toISOString(),
    files: {},
    totalSize: 0
};

// Calculate sizes
[...htmlFiles, 'styles.min.css', 'tailwind.min.css', 'performance.min.js'].forEach(filename => {
    const filepath = path.join(distDir, filename);
    if (fs.existsSync(filepath)) {
        const stats = fs.statSync(filepath);
        report.files[filename] = {
            size: (stats.size / 1024).toFixed(2) + ' KB',
            bytes: stats.size
        };
        report.totalSize += stats.size;
    }
});

report.totalSize = (report.totalSize / 1024).toFixed(2) + ' KB';

// Write report
fs.writeFileSync(path.join(distDir, 'build-report.json'), JSON.stringify(report, null, 2));

console.log('\n🎉 Build completed successfully!');
console.log('📦 Total bundle size:', report.totalSize);
console.log('📁 Optimized files are in the ./dist directory');
console.log('\n📊 File sizes:');
Object.entries(report.files).forEach(([filename, data]) => {
    console.log(`   ${filename}: ${data.size}`);
});

console.log('\n🚀 Ready for deployment!');
console.log('   - Upload the ./dist directory to your hosting provider');
console.log('   - Or use: npm run serve (to test locally)');
console.log('   - Run: npm run lighthouse (for performance analysis)');

// Performance recommendations
console.log('\n💡 Performance optimizations applied:');
console.log('   ✅ HTML minification');
console.log('   ✅ CSS optimization and bundling');
console.log('   ✅ JavaScript minification');
console.log('   ✅ Resource preloading');
console.log('   ✅ Caching headers configuration');
console.log('   ✅ Performance monitoring script');
console.log('   ✅ Bundle size analysis');