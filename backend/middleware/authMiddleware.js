const jwt = require('jsonwebtoken');
const User = require('../models/User');

exports.protect = async (req, res, next) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith('Bearer')) {
        try {
            const token = authHeader.split(' ')[1];
            const decoded = jwt.verify(token, process.env.JWT_SECRET);
            
            // Handle admin authentication
            if (decoded.id === 'admin' && decoded.isAdmin) {
                req.user = {
                    id: 'admin',
                    name: 'Admin',
                    email: 'admin@admin.com',
                    isAdmin: true
                };
            } else {
                // Regular user authentication
                req.user = await User.findById(decoded.id).select('-password');
                if (!req.user) {
                    return res.status(401).json({ error: 'User not found' });
                }
                req.user.isAdmin = false;
            }
            next();
        } catch (error) {
            res.status(401).json({ error: 'Invalid token' });
        }
    } else {
        res.status(401).json({ error: 'No token provided' });
    }
};
