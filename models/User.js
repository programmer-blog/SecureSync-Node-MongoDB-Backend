const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Task = require('./Task');

const { Schema } = mongoose;

const userSchema = new Schema({
    email: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    password: {
        type: String,
        required: true,
        trim: true,
    },
    tokens: [{
        token: {
            type: String,
            required: true
        }
    }],
    avatar: {
        type: Buffer // This stores the raw binary data of the image
    }
});

userSchema.pre('save', async function (next) {
    const user = this;
    if (user.isModified('password')) {
        user.password = await bcrypt.hash(user.password, 8);
    }
});

//Remove a token (for logout)
userSchema.methods.removeToken = function (token) {
    this.tokens = this.tokens.filter((t) => t.token !== token);
    return this.save();
};

//Remove ALL tokens (logout from all devices)
userSchema.methods.removeAllTokens = function () {
    this.tokens = [];
    return this.save();
};

userSchema.methods.comparePassword = async function (candidatePassword) {
    return bcrypt.compare(candidatePassword, this.password);
};

userSchema.methods.generateAuthToken = async function () {
    const user = this;
    // Sign the token with the user ID and our secret from .env
    const token = jwt.sign({ _id: user._id.toString() }, process.env.JWT_SECRET, {
        expiresIn: '7 days'
    });

    if (!user.tokens) {
        user.tokens = [];
    }

    user.tokens.push({ token });
    await user.save();

    return token;
};

userSchema.pre('deleteOne', { document: true, query: false }, async function (next) {
    const user = this;
    await Task.deleteMany({ owner: user._id });
    next();
});

const User = mongoose.model('User', userSchema);

module.exports = User;