const jwt = require('jsonwebtoken');
const User = require('../models/User');

const auth = async (req, res, next) => {
    try {
        // 1. Get token from header: req.header('Authorization').replace('Bearer ', '')
        const token = req.header('Authorization').replace('Bearer ', '');
        // 2. Decode the token using jwt.verify
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 3. Find the user with this ID
        const user = await User.findOne({ _id: decoded._id, 'tokens.token': token });

        if (!user) {
            throw new Error();
        }

        // 4. Attach user to the request so routes can access 'req.user and token to 'req.token'
        req.token = token;
        req.user = user;
        next();
    } catch (e) {
        res.status(401).send({ error: 'Please authenticate.' + JSON.stringify(e) });
    }
};

module.exports = auth;