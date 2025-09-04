const UserModel = require('../models/userModel');

const UserController = {
    getUsers: async (req, res) => {
        try {
            const users = await UserModel.getAllUsers();
            res.status(200).json(users);
        } catch (error) {
            res.status(500).json({ error: 'Server error' });
        }
    },
    createUser: async (req, res) => {
        try {
            const newUser = req.body;
            const userId = await UserModel.createUser(newUser);
            res.status(201).json({ id: userId, message: 'User created successfully' });
        } catch (error) {
            res.status(500).json({ error: 'Server error' });
        }
    },
    getUser: async (req, res) => {
        try {
            const { id } = req.params;
            const user = await UserModel.getUserById(id);
            if (!user) {
                return res.status(404).json({ error: 'User not found' });
            }
            res.status(200).json(user);
        } catch (error) {
            res.status(500).json({ error: 'Server error' });
        }
    }
};

module.exports = UserController;