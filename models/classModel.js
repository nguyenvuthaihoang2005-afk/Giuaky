const db = require('../config/database');

const ClassModel = {
  // Tạo lớp học mới
  createClass: async (newClass) => {
    const [result] = await db.query('INSERT INTO classes SET ?', [newClass]);
    return result.insertId;
  },

  // Cập nhật lớp học
  updateClass: async (class_id, updatedClass) => {
    const [result] = await db.query('UPDATE classes SET ? WHERE class_id = ?', [updatedClass, class_id]);
    return result.affectedRows;
  },

  // Xóa lớp học
  deleteClass: async (class_id) => {
    const [result] = await db.query('DELETE FROM classes WHERE class_id = ?', [class_id]);
    return result.affectedRows;
  },

  // Tìm kiếm lớp học theo mã lớp
  findClassById: async (class_id) => {
    const [rows] = await db.query('SELECT * FROM classes WHERE class_id = ?', [class_id]);
    return rows[0];
  },

  // Lấy tất cả lớp học
  getAllClasses: async () => {
    const [rows] = await db.query('SELECT * FROM classes');
    return rows;
  }
};

module.exports = ClassModel;