const mysql = require('mysql2');

// Konfigurasi koneksi sesuai dengan docker-compose.yml
const connection = mysql.createConnection({
  host: 'db-server', // Menggunakan nama service di docker-compose
  user: 'root',
  password: 'password_uas_123',
  database: 'db_uas_sistop'
});

connection.connect((err) => {
  if (err) {
    console.error('Koneksi Database Gagal: ' + err.stack);
    return;
  }
  console.log('Koneksi Database Berhasil! Terhubung sebagai ID ' + connection.threadId);
});