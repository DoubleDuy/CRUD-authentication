const prisma = require('../prisma/prisma');

exports.list = async (req, res) => {
    try {
        console.log('req.user', req.user);
        const user = await prisma.user.findMany({})
        res.json(user);
    } catch (err) {
        res.status(500).json({message:'Server Error'})
    }
}

exports.read = async (req, res) => {
    try {
        const { userId } = req.params;
        const user = await prisma.user.findUnique({
            where: {
                id: Number(userId)
            }
        });

        res.json(user)
    } catch (err) {
        res.status(500).json({message:'Server Error'})
    }
}

exports.update = async (req, res) => {
    try {
        const { userId } = req.params;
        const { email } = req.body;

        const updated = await prisma.user.update({
            where: {
                id: Number(userId)
            },
            data: {
                email: email
            }
        });

        res.json({message:'Update Success!'})
    } catch (err) {
        res.status(500).json({message:'Server Error'})
    }
}

exports.remove = async (req, res) => {
    try {
        const { userId } = req.params;

        const removed = await prisma.user.delete({
            where: {
                id: Number(userId)
            }
        });

        res.json({message:'Remove Success!'})
    } catch (err) {
        res.status(500).json({message:'Server Error'})
    }
}