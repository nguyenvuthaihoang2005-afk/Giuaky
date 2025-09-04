const ClassModel = require('../models/classModel');

const ClassController = {
  // Hàm tạo lớp học
  createClass: async (req, res) => {
    try {
      const newClass = req.body;
      const classId = await ClassModel.createClass(newClass);
      res.status(201).json({ message: 'Class created successfully', id: classId });
    } catch (error) {
      res.status(500).json({ error: 'Failed to create class', details: error.message });
    }
  },

  // Hàm cập nhật lớp học
  updateClass: async (req, res) => {
    try {
      const { id } = req.params;
      const updatedClass = req.body;
      const affectedRows = await ClassModel.updateClass(id, updatedClass);
      if (affectedRows === 0) {
        return res.status(404).json({ error: 'Class not found' });
      }
      res.status(200).json({ message: 'Class updated successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to update class', details: error.message });
    }
  },

  // Hàm xóa lớp học
  deleteClass: async (req, res) => {
    try {
      const { id } = req.params;
      const affectedRows = await ClassModel.deleteClass(id);
      if (affectedRows === 0) {
        return res.status(404).json({ error: 'Class not found' });
      }
      res.status(200).json({ message: 'Class deleted successfully' });
    } catch (error) {
      res.status(500).json({ error: 'Failed to delete class', details: error.message });
    }
  },

  // Hàm tìm kiếm lớp học
  findClassById: async (req, res) => {
    try {
      const { id } = req.params;
      const classFound = await ClassModel.findClassById(id);
      if (!classFound) {
        return res.status(404).json({ error: 'Class not found' });
      }
      res.status(200).json(classFound);
    } catch (error) {
      res.status(500).json({ error: 'Failed to find class', details: error.message });
    }
  },

  // Hàm lấy tất cả lớp học
  getAllClasses: async (req, res) => {
    try {
      const classes = await ClassModel.getAllClasses();
      res.status(200).json(classes);
    } catch (error) {
      res.status(500).json({ error: 'Failed to retrieve classes', details: error.message });
    }
  }
};

module.exports = ClassController