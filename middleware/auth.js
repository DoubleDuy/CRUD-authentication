const jwt = require('jsonwebtoken');

exports.auth = (req, res, next) => {
    try {
        const token = req.header('x-auth-token');

        if (!token) {
            return res.status(401).json({
                message: 'No token, Authorization denied!'
            });
        }

        const verifyToken = jwt.verify(token, 'secret', (err, decode) => {
            if (err) {
                return res.status(401).json({ message: 'Token is not invalid' });
            } else {
                console.log(decode);
                req.user = decode;
                next();
            }
        });

    } catch (err) {
        console.log('Somethimg Wrong in Middleware');
        res.status(500).json({ message: 'Server Error' });
    }
}