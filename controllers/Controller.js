const db = require('../db/quires');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

require('dotenv').config();

const secretKey = process.env.SECRET_KEY;

const gradients = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    'linear-gradient(135deg, #30cfd0 0%, #330867 100%)',
    'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
    'linear-gradient(135deg, #5ee7df 0%, #b490ca 100%)',
    'linear-gradient(135deg, #d299c2 0%, #fef9d7 100%)',
    'linear-gradient(135deg, #89f7fe 0%, #66a6ff 100%)'
];

function getRandomGradient() {
    const randomIndex = Math.floor(Math.random() * gradients.length);
    return gradients[randomIndex];
}

async function postRegister(req, res) {
    const username = req.body.username;
    const password = req.body.password;

    const search = await db.findUserByUsername(username);

    if(search) {
        res.send("Such an account already exists");
    } else {
    const hashedPassword = await bcrypt.hash(password, 10);
    await db.registerUser(username, hashedPassword);

    const newUser = await db.findUserByUsername(username);

    console.log(newUser);

    const token = jwt.sign(
        { userId: newUser.id },
        secretKey
    );

    res.json({ 
        message: 'Successful sign in!',
        token: token
    });
    }
}

async function postLogin(req, res) {
    const username = req.body.username;
    const password = req.body.password;

    const search = await db.findUserByUsername(username);

    if(!search) {
        res.send("Invalid username or password");
    } else {
        const validPassword = await bcrypt.compare(password, search.password);

        if (!validPassword) {
            return res.status(400).json({ error: 'Invalid username or password' });
        }

        const token = jwt.sign(
            { userId: search.id }, 
            secretKey
        );

        res.json({ 
            message: 'Successful login!', 
            token: token 
        });
    }
}

async function postNewPost(req, res) {
    const title = req.body.title;
    const message = req.body.message;
    const userId = req.userId;
    const bgc = getRandomGradient();

    await db.newPost(title, message, userId, bgc);

    res.json({
        message: "The post has been created!"
    });
}

async function getAllPosts(req, res) {
    const posts = await db.getAllPosts();
    res.json(posts);
}

module.exports = {
    postRegister,
    postLogin,
    postNewPost,
    getAllPosts
}