const fs = require('fs');
const path = require('path');
const pool = require('./database');

async function setupDatabase() {
  try {
    console.log('🗄️  Setting up database schema...');
    
    // Read and execute schema files
    const schemaDir = path.join(__dirname, '../../../database/schema');
    const schemaFiles = ['users.sql', 'skills.sql', 'learning_paths.sql', 'progress.sql'];
    
    for (const file of schemaFiles) {
      const filePath = path.join(schemaDir, file);
      const sql = fs.readFileSync(filePath, 'utf8');
      await pool.query(sql);
      console.log(`✅ Executed schema: ${file}`);
    }
    
    console.log('🌱 Seeding database with demo data...');
    
    // Read and execute seed files
    const seedsDir = path.join(__dirname, '../../../database/seeds');
    const seedFiles = ['demo-users.sql', 'sample-skills.sql', 'mock-progress.sql'];
    
    for (const file of seedFiles) {
      const filePath = path.join(seedsDir, file);
      const sql = fs.readFileSync(filePath, 'utf8');
      await pool.query(sql);
      console.log(`✅ Executed seed: ${file}`);
    }
    
    console.log('🎉 Database setup completed successfully!');
    console.log('📋 Demo users created:');
    console.log('   - admin@demo.com (password: demo123)');
    console.log('   - sarah@demo.com (password: demo123)');
    console.log('   - mike@demo.com (password: demo123)');
    console.log('   - emma@demo.com (password: demo123)');
    
  } catch (error) {
    console.error('❌ Database setup failed:', error);
  } finally {
    await pool.end();
  }
}

// Run setup if this file is executed directly
if (require.main === module) {
  setupDatabase();
}

module.exports = setupDatabase;