const pool = require('./config/database');

async function watchDatabase() {
  console.clear();
  console.log('🔍 Database Watcher - Real-time Updates\n');
  console.log('Time:', new Date().toLocaleTimeString());
  console.log('============================================\n');

  try {
    // Get counts
    const countsResult = await pool.query(`
      SELECT 'cases' as table_name, COUNT(*) FROM cases
      UNION ALL SELECT 'bookings', COUNT(*) FROM bookings
      UNION ALL SELECT 'documents', COUNT(*) FROM documents
      UNION ALL SELECT 'chat_history', COUNT(*) FROM chat_history
      UNION ALL SELECT 'payments', COUNT(*) FROM payments
      UNION ALL SELECT 'reviews', COUNT(*) FROM reviews
    `);

    console.log('📊 Table Record Counts:');
    countsResult.rows.forEach(row => {
      console.log(`   ${row.table_name}: ${row.count} records`);
    });

    // Get latest additions
    console.log('\n📝 Latest Additions:\n');

    const casesResult = await pool.query(
      `SELECT title, case_type, status, created_at FROM cases ORDER BY created_at DESC LIMIT 3`
    );
    if (casesResult.rows.length > 0) {
      console.log('Cases:');
      casesResult.rows.forEach(row => {
        console.log(`   - ${row.title} (${row.case_type}) - ${row.created_at}`);
      });
    }

    const bookingsResult = await pool.query(
      `SELECT booking_date, booking_time, status, created_at FROM bookings ORDER BY created_at DESC LIMIT 3`
    );
    if (bookingsResult.rows.length > 0) {
      console.log('\nBookings:');
      bookingsResult.rows.forEach(row => {
        console.log(`   - ${row.booking_date} at ${row.booking_time} - ${row.status} - ${row.created_at}`);
      });
    }

    const docsResult = await pool.query(
      `SELECT title, document_type, created_at FROM documents ORDER BY created_at DESC LIMIT 3`
    );
    if (docsResult.rows.length > 0) {
      console.log('\nDocuments:');
      docsResult.rows.forEach(row => {
        console.log(`   - ${row.title} (${row.document_type}) - ${row.created_at}`);
      });
    }

    const chatResult = await pool.query(
      `SELECT message, context, created_at FROM chat_history ORDER BY created_at DESC LIMIT 3`
    );
    if (chatResult.rows.length > 0) {
      console.log('\nChat History:');
      chatResult.rows.forEach(row => {
        console.log(`   - "${row.message.substring(0, 50)}..." (${row.context}) - ${row.created_at}`);
      });
    }

    console.log('\n============================================');
    console.log('Refreshing in 5 seconds... (Press Ctrl+C to stop)\n');

  } catch (error) {
    console.error('Error:', error.message);
  }
}

// Watch database every 5 seconds
setInterval(watchDatabase, 5000);
watchDatabase(); // Run immediately
