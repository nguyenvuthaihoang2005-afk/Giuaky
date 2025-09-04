const mysql = require('mysql2/promise');
require('dotenv').config();

// Cấu hình kết nối ban đầu, không chỉ định database
const config = {
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
};

// Tên database cần tạo
const dbName = process.env.DB_NAME;

const createTableQuery = `
  CREATE TABLE IF NOT EXISTS classes (
    class_id VARCHAR(255) PRIMARY KEY,
    lecturer_name VARCHAR(255),
    subject_name VARCHAR(255),
    class_name VARCHAR(255),
    schedule VARCHAR(255),
    status VARCHAR(50)
  )
`;

async function createDatabaseAndTable() {
    let connection;
    try {
        // Kết nối tới server MySQL mà không chỉ định database nào
        connection = await mysql.createConnection(config);
        console.log('Connected to MySQL server.');

        // Tạo database nếu nó chưa tồn tại
        await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\``);
        console.log(`Database "${dbName}" created or already exists.`);

        // Đóng kết nối hiện tại
        await connection.end();

        // Tạo kết nối mới, lần này có chỉ định database
        const pool = require('./config/database');
        await pool.query(createTableQuery);
        console.log('Table "classes" created successfully or already exists.');

    } catch (error) {
        console.error('Error in database initialization:', error);
    } finally {
        if (connection) connection.end();
    }
}

// Gọi hàm để tạo database và bảng
createDatabaseAndTable();