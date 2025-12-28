// Quick test script to validate the setup
const fs = require('fs');
const path = require('path');

console.log('🧪 Learning Path Dashboard - Setup Validation\n');

// Check if all required directories exist
const requiredDirs = [
  'backend/src/controllers',
  'backend/src/routes',
  'backend/src/middleware',
  'backend/src/config',
  'frontend/src/components',
  'frontend/src/services',
  'database/schema',
  'database/seeds'
];

console.log('📁 Checking directory structure...');
let allDirsExist = true;
requiredDirs.forEach(dir => {
  if (fs.existsSync(dir)) {
    console.log(`✅ ${dir}`);
  } else {
    console.log(`❌ ${dir} - MISSING`);
    allDirsExist = false;
  }
});

// Check if key files exist
const requiredFiles = [
  'backend/package.json',
  'backend/server.js',
  'frontend/package.json',
  'frontend/public/index.html',
  'frontend/src/App.js',
  'README.md',
  'SETUP_GUIDE.md'
];

console.log('\n📄 Checking key files...');
let allFilesExist = true;
requiredFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - MISSING`);
    allFilesExist = false;
  }
});

// Check database schema files
console.log('\n🗄️ Checking database schemas...');
const schemaFiles = [
  'database/schema/users.sql',
  'database/schema/skills.sql',
  'database/schema/learning_paths.sql',
  'database/schema/progress.sql'
];

let allSchemasExist = true;
schemaFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - MISSING`);
    allSchemasExist = false;
  }
});

// Check seed data files
console.log('\n🌱 Checking seed data...');
const seedFiles = [
  'database/seeds/demo-users.sql',
  'database/seeds/sample-skills.sql',
  'database/seeds/mock-progress.sql'
];

let allSeedsExist = true;
seedFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`✅ ${file}`);
  } else {
    console.log(`❌ ${file} - MISSING`);
    allSeedsExist = false;
  }
});

// Summary
console.log('\n📊 Setup Validation Summary');
console.log('============================');
console.log(`Directory Structure: ${allDirsExist ? '✅ PASS' : '❌ FAIL'}`);
console.log(`Key Files: ${allFilesExist ? '✅ PASS' : '❌ FAIL'}`);
console.log(`Database Schemas: ${allSchemasExist ? '✅ PASS' : '❌ FAIL'}`);
console.log(`Seed Data: ${allSeedsExist ? '✅ PASS' : '❌ FAIL'}`);

const allTestsPass = allDirsExist && allFilesExist && allSchemasExist && allSeedsExist;

if (allTestsPass) {
  console.log('\n🎉 All validation tests passed!');
  console.log('📖 Next steps:');
  console.log('1. Follow SETUP_GUIDE.md for detailed instructions');
  console.log('2. Run: npm run install:all');
  console.log('3. Run: npm run db:setup');
  console.log('4. Run: npm run dev');
  console.log('5. Open http://localhost:3000');
} else {
  console.log('\n⚠️  Some validation tests failed.');
  console.log('Please check the missing files/directories above.');
}

console.log('\n🔍 Manual Checks:');
console.log('- Ensure PostgreSQL is installed and running');
console.log('- Check Node.js version (should be 16+)');
console.log('- Verify database credentials in backend/.env');
console.log('- Ensure ports 3000 and 5000 are available');