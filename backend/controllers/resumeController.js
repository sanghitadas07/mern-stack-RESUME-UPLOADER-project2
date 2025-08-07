const Resume = require('../models/Resume');

exports.uploadResume = async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: 'No file uploaded' });
        }
        
        const fileUrl = `/uploads/${req.file.filename}`;
        const resume = await Resume.create({
            user: req.user.id,
            fileUrl,
            originalName: req.file.originalname,
        });
        res.status(201).json(resume);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
};

exports.getResumes = async (req, res) => {
    try {
        let resumes;
        
        // If admin, get all resumes with user information
        if (req.user.isAdmin) {
            resumes = await Resume.find().populate('user', 'name email');
        } else {
            // Regular user gets only their resumes
            resumes = await Resume.find({ user: req.user.id });
        }
        
        res.json(resumes);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
};
