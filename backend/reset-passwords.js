const bcrypt = require('bcryptjs');
const pool = require('./config/database');

async function resetPasswords() {
  try {
    // Hash the password 'password123'
    const password = 'password123';
    const hashedPassword = await bcrypt.hash(password, 10);
    
    console.log('Generated hash:', hashedPassword);
    console.log('Password: password123');
    
    // Update all sample users with the new hash
    const result = await pool.query(
      `UPDATE users SET password = $1 WHERE email IN ('amit.joshi@email.com', 'rajesh.kumar@lawyers.in', 'priya.sharma@lawyers.in', 'arjun.patel@lawyers.in', 'admin@nyaymitra.com')
       RETURNING email, password`,
      [hashedPassword]
    );
    
    console.log('Updated users:');
    result.rows.forEach(row => {
      console.log(`  ${row.email}: ${row.password}`);
    });
    
    // Verify the password works
    const verifyResult = await pool.query(
      `SELECT email, password FROM users WHERE email = $1`,
      ['amit.joshi@email.com']
    );
    
    const user = verifyResult.rows[0];
    const isValid = await bcrypt.compare(password, user.password);
    console.log(`\nVerification - amit.joshi@email.com with 'password123': ${isValid}`);
    
    process.exit(0);
  } catch (error) {
    console.error('Error:', error);
    process.exit(1);
  }
}

resetPasswords();
