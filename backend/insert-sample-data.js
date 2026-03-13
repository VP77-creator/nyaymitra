const pool = require('./config/database');

async function insertSampleData() {
  try {
    console.log('Adding sample data to database...\n');
    
    // Get user IDs
    const usersResult = await pool.query(
      `SELECT id, user_type FROM users ORDER BY created_at`
    );
    
    const clientId = usersResult.rows.find(u => u.user_type === 'client').id;
    const lawyerId = usersResult.rows.find(u => u.user_type === 'lawyer').id;
    
    console.log('Client ID:', clientId);
    console.log('Lawyer ID:', lawyerId);
    
    // Insert sample case
    const caseResult = await pool.query(
      `INSERT INTO cases (user_id, lawyer_id, title, description, case_type, status, priority)
       VALUES ($1, $2, $3, $4, $5, $6, $7)
       RETURNING id`,
      [
        clientId,
        lawyerId,
        'Consumer Rights Dispute',
        'Dispute with retailer over defective product',
        'Consumer',
        'open',
        'high'
      ]
    );
    console.log('✅ Case created:', caseResult.rows[0].id);
    
    // Insert sample booking
    const bookingResult = await pool.query(
      `INSERT INTO bookings (user_id, lawyer_id, booking_date, booking_time, duration_hours, total_cost, status, case_id)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8)
       RETURNING id`,
      [
        clientId,
        lawyerId,
        new Date().toISOString().split('T')[0],
        '14:00',
        1,
        1500.00,
        'confirmed',
        caseResult.rows[0].id
      ]
    );
    console.log('✅ Booking created:', bookingResult.rows[0].id);
    
    // Insert sample document
    const docResult = await pool.query(
      `INSERT INTO documents (user_id, case_id, title, document_type, content, status)
       VALUES ($1, $2, $3, $4, $5, $6)
       RETURNING id`,
      [
        clientId,
        caseResult.rows[0].id,
        'Consumer Complaint Letter',
        'Consumer',
        'This is a formal complaint regarding the defective product purchased on 2026-03-01.',
        'submitted'
      ]
    );
    console.log('✅ Document created:', docResult.rows[0].id);
    
    // Insert sample chat history
    const chatResult = await pool.query(
      `INSERT INTO chat_history (user_id, message, response, message_type, context)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [
        clientId,
        'How do I file a consumer complaint?',
        'To file a consumer complaint, you can: 1) Contact the retailer directly, 2) File with consumer court, 3) Contact consumer protection authority. Would you like more details on any of these options?',
        'user',
        'Consumer'
      ]
    );
    console.log('✅ Chat history created:', chatResult.rows[0].id);
    
    // Insert sample review
    const reviewResult = await pool.query(
      `INSERT INTO reviews (reviewer_id, lawyer_id, booking_id, rating, review_text)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [
        clientId,
        lawyerId,
        bookingResult.rows[0].id,
        5,
        'Excellent service! Very responsive and knowledgeable about consumer law.'
      ]
    );
    console.log('✅ Review created:', reviewResult.rows[0].id);
    
    // Insert sample payment
    const paymentResult = await pool.query(
      `INSERT INTO payments (user_id, booking_id, amount, payment_method, payment_status)
       VALUES ($1, $2, $3, $4, $5)
       RETURNING id`,
      [
        clientId,
        bookingResult.rows[0].id,
        1500.00,
        'card',
        'completed'
      ]
    );
    console.log('✅ Payment created:', paymentResult.rows[0].id);
    
    console.log('\n✅ Sample data inserted successfully!');
    console.log('\nYou can now see data in:');
    console.log('  - cases (1 record)');
    console.log('  - bookings (1 record)');
    console.log('  - documents (1 record)');
    console.log('  - chat_history (1 record)');
    console.log('  - reviews (1 record)');
    console.log('  - payments (1 record)');
    
    process.exit(0);
  } catch (error) {
    console.error('Error inserting sample data:', error);
    process.exit(1);
  }
}

insertSampleData();
