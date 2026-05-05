const express = require('express');
const Task = require('../models/Task'); // ✅ Use singular, match model export
const auth = require('../middleware/auth');
const router = new express.Router();

// ─────────────────────────────────────────────────────────
// CREATE a new task
// ─────────────────────────────────────────────────────────
router.post('/tasks', auth, async (req, res) => {
    try {
        const task = new Task({
            ...req.body,
            owner: req.user._id // ✅ Associate task with authenticated user
        });
        await task.save();
        res.status(201).send(task);
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
});

// ─────────────────────────────────────────────────────────
// GET all tasks for authenticated user
// ─────────────────────────────────────────────────────────
router.get('/tasks', auth, async (req, res) => {
    try {
        const match = { owner: req.user._id };

        if (req.query.completed) {
            match.completed = req.query.completed === 'true';
        }

        const tasks = await Task.find(match);
        res.send(tasks);
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
});

// ─────────────────────────────────────────────────────────
// GET a specific task by ID (with ownership check)
// ─────────────────────────────────────────────────────────
router.get('/tasks/:id', auth, async (req, res) => {
    const _id = req.params.id;

    try {
        const task = await Task.findOne({ _id, owner: req.user._id }); // ✅ Ownership check

        if (!task) {
            return res.status(404).send({ error: 'Task not found' });
        }
        res.send(task);
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
});

// ─────────────────────────────────────────────────────────
// UPDATE a task (use .put() or .patch(), NOT .update())
// ─────────────────────────────────────────────────────────
router.patch('/tasks/:id', auth, async (req, res) => {
    const updates = Object.keys(req.body);
    const allowedUpdates = ['title', 'description', 'completed'];
    const isValidOperation = updates.every((update) => allowedUpdates.includes(update));

    if (!isValidOperation) {
        return res.status(400).send({ error: 'Invalid updates!' });
    }

    try {
        // ✅ Use findByIdAndUpdate with ownership check
        const task = await Task.findOneAndUpdate(
            { _id: req.params.id, owner: req.user._id }, // ✅ Ensure user owns task
            req.body,
            { new: true, runValidators: true }
        );

        if (!task) {
            return res.status(404).send({ error: 'Task not found' });
        }

        res.send(task);
    } catch (error) {
        res.status(400).send({ error: error.message });
    }
});

// ─────────────────────────────────────────────────────────
// DELETE a task
// ─────────────────────────────────────────────────────────
router.delete('/tasks/:id', auth, async (req, res) => {
    try {
        // ✅ Ownership check in delete query
        const task = await Task.findOneAndDelete({
            _id: req.params.id,
            owner: req.user._id
        });

        if (!task) {
            return res.status(404).send({ error: 'Task not found' });
        }

        res.send(task);
    } catch (error) {
        res.status(500).send({ error: error.message });
    }
});

module.exports = router;