import mysql from 'mysql2';

const connection = mysql.createConnection({
  host: 'localhost',
  user: 'admin',
  password: '1234',
  database: 'sdm_25_2'
});

connection.connect(err => {
  if (err) console.error('❌ Erro ao conectar no banco:', err);
  else console.log('✅ Conectado ao MySQL (sdm_25_2)');
});

export default connection;
