const express = require('express');
const User = require('../models/User');
const auth = require('../middleware/auth');
const multer = require('multer');
const sharp = require('sharp');

const router = new express.Router();

router.post('/users', async (req, res) => {
    try {
        const user = new User(req.body);
        await user.save();
        const token = user.generateAuthToken();

        return res.status(201).send({ user, token });
    } catch (error) {
        res.status(400).send(error.message);
    }
}).get('/users', async (req, res) => {
    try {
        const users = await User.find({});
        res.send(users);
    } catch (error) {
        res.status(500).send(error.message);
    }
});

router.post('/users/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Validate input
        if (!email || !password) {
            return res.status(400).send({ error: 'Email and password required' });
        }

        // Find user by email
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).send({ error: 'Invalid login credentials' });
        }

        // Compare password
        const isMatch = await user.comparePassword(password);
        if (!isMatch) {
            return res.status(401).send({ error: 'Invalid login credentials' });
        }

        // Generate and save new token
        const token = user.generateAuthToken();

        // Send response (exclude password)
        res.send({
            user: user.toObject({ transform: (doc, ret) => { delete ret.password; delete ret.__v; return ret; } }),
            token
        });
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
});

// ─────────────────────────────────────────────────────────
// LOGOUT (Single device - removes current token)
// ─────────────────────────────────────────────────────────
router.post('/users/logout', auth, async (req, res) => {
    try {
        // Remove the current token from user's tokens array
        await req.user.removeToken(req.token);
        res.send({ message: 'Logged out successfully' });
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
});

// ─────────────────────────────────────────────────────────
// LOGOUT ALL (All devices - removes all tokens)
// ─────────────────────────────────────────────────────────
router.post('/users/logoutAll', auth, async (req, res) => {
    try {
        await req.user.removeAllTokens();
        res.send({ message: 'Logged out from all devices' });
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
});

router.get('/users/me', auth, async (req, res) => {
    try {
        // req.user is attached by auth middleware
        res.send(req.user);
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
});

router.delete('/users/me', auth, async (req, res) => {
    try {
        // We use the user object attached by auth middleware
        await req.user.deleteOne();
        res.send(req.user);
    } catch (e) {
        res.status(500).send();
    }
});

const upload = multer({
    limits: {
        fileSize: 1000000 // 1MB limit
    },
    fileFilter(req, file, cb) {
        if (!file.originalname.match(/\.(jpg|jpeg|png)$/)) {
            return cb(new Error('Please upload an image'));
        }
        cb(undefined, true);
    }
});

// The Route
router.post('/users/me/avatar', auth, upload.single('avatar'), async (req, res) => {
    // 1. Process the image buffer with Sharp
    const buffer = await sharp(req.file.buffer)
        .resize({ width: 250, height: 250 })
        .png()
        .toBuffer();

    // 2. Save the buffer to the user document
    req.user.avatar = buffer;
    await req.user.save();

    res.send();
}, (error, req, res, next) => {
    // This special signature catches Express errors (like "file too large")
    res.status(400).send({ error: error.message });
});

router.get('/users/:id/avatar', async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user || !user.avatar) {
            throw new Error();
        }

        // The "Magic" line: tell the browser it's a PNG image
        res.set('Content-Type', 'image/png');
        res.send(user.avatar);
    } catch (e) {
        res.status(404).send();
    }
});

module.exports = router;