const db = require('../config/database');

const UserModel = {
    getAllUsers: async () => {
        const [rows] = await db.query('SELECT * FROM users');
        return rows;
    },
    createUser: async (user) => {
        const [result] = await db.query('INSERT INTO users SET ?', [user]);
        return result.insertId;
    },
    getUserById: async (id) => {
        const [rows] = await db.query('SELECT * FROM users WHERE id = ?', [id]);
        return rows[0];
    }
};

module.exports = UserModel