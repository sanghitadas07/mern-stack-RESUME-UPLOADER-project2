const User = require('../models/User');
const jwt = require('jsonwebtoken');

// Register a new user
exports.registerUser = async (req, res) => {
    const { name, email, password } = req.body;

    try {
        // Check if user already exists
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            return res.status(400).json({ message: 'User already exists' });
        }

        // Create new user
        const user = await User.create({ name, email, password });

        // Generate JWT token
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: '1d'
        });

        // Respond with user and token
        res.status(201).json({
            user: {
                id: user._id,
                name: user.name,
                email: user.email
            },
            token
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};

// Login user
exports.loginUser = async (req, res) => {
    const { email, password } = req.body;

    try {
        // Check for admin login
        if (email === 'admin@admin.com' && password === 'admin') {
            const adminUser = {
                id: 'admin',
                name: 'Admin',
                email: 'admin@admin.com',
                isAdmin: true
            };

            const token = jwt.sign({ id: 'admin', isAdmin: true }, process.env.JWT_SECRET, {
                expiresIn: '1d'
            });

            return res.json({
                user: adminUser,
                token
            });
        }

        // Regular user login
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(400).json({ message: 'User not found' });
        }

        // Check if password matches
        const isPasswordValid = await user.comparePassword(password);
        if (!isPasswordValid) {
            return res.status(401).json({ message: 'Invalid credentials' });
        }

        // Generate JWT token
        const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
            expiresIn: '1d'
        });

        // Respond with user and token
        res.json({
            user: {
                id: user._id,
                name: user.name,
                email: user.email,
                isAdmin: false
            },
            token
        });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
};
