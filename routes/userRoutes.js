const express = require('express');
const User = require('../models/User');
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
});

module.exports = router;