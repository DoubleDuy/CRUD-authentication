const prisma = require('../prisma/prisma');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');


exports.register = async (req, res) => {

    const { email, password } = req.body;

    // 1. Validate
    if (!email) {
        return res.status(400).json({
            message: 'Invalid Email!'
        });
    }

    if (!password) {
        return res.status(400).json({
            message: 'Invalid Password!'
        });
    }

    // 2. Check Email
    const checkUser = await prisma.user.findUnique({
        where: {
            email: email
        }
    });

    if (checkUser) {
        return res.status(400).json({
            message: 'This Email is already exits!'
        });
    }

    // 3. Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashPassword = await bcrypt.hash(password, salt);

    // 4. Register
    const userData = {
        email: email,
        password: hashPassword,
    }

    try {
        
        const { email, password } = req.body;

        const newUser = await prisma.user.create({
            data: userData,
            select: {        //select คือเลือกเอาแต่ข้อมูลที่ต้องการจะโชว์ให้ front-end เห็น
                id: true,
                email: true
            }
        });

        console.log(newUser)
        res.json({
            message: 'Register Success!'
        });

    } catch (err) {
        console.log(err);
        res.status(500).send("Server Error");
    }
};

exports.login = async (req, res) => {

    try {
        // 1. Validate
        const { email, password } = req.body;

        if (!email) {
            return res.status(400).json({
                message: 'Invalid Email!'
            });
        }
        
        if (!password) {
            return res.status(400).json({
                message: 'Invalid Password!'
            });
        }
        
        // 2. Check Email in DB
        const user = await prisma.user.findUnique({
            where: {
                email: email
            }
        });

        if (!user) {
            res.status(400).json({
                message: 'Invalid Credentrials!'
            });
        }

        // 3. Compare Password
        const isMatch = await bcrypt.compare(password, user.password);
        
        if (!isMatch) {
            return res.status(400).json({
                message: 'Password is not match!'
            });
        }

        // 4. Create Payload
        const payload = {
            user: {
                id: user.id,
                email: user.email,
                role:user.role,
            }
        }

        // 5. Create Token
        const token = jwt.sign(payload, 'secret', {
            expiresIn:'1d'
        })

        //console.log(token)
        res.json({
            user: payload.user,
            token: token
        });

        // 6.
        
    } catch (err) {
        res.json({ message: 'Server Error' }).status(500);
    }
    res.json({message:'Login Success!'});
    console.log('Login Success!')
};