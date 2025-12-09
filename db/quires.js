const pool = require('./pool');

async function getAllUsers() {
    const { rows } = await pool.query("SELECT * FROM users");
    return rows;
}

async function findUserByUsername(username) {
    const { rows } = await pool.query("SELECT * FROM users WHERE username = ($1)", [username]);
    return rows[0];
}

async function findUserById(id) {
    const { rows } = await pool.query("SELECT * FROM users WHERE id = ($1)", [id]);
    return rows[0];
}

async function registerUser(username, password) {
    const newUser = await pool.query("INSERT INTO users (username, password) VALUES ($1, $2)", [username, password]);
    return newUser;
}

async function getAllUsers() {
    const { rows } = await pool.query("SELECT * FROM users");
    return rows;
}

async function newPost(title, message, id, bgc) {
    await pool.query("INSERT INTO posts (title, message, active, userid, bgc) VALUES ($1, $2, True, $3, $4)", [title, message, id, bgc]);
    return "Success";
}

async function getAllPosts(title, message, id) {
    const { rows } = await pool.query("SELECT * FROM posts WHERE active = TRUE");
    return rows;
}

module.exports = {
    findUserByUsername,
    registerUser,
    getAllUsers,
    newPost,
    getAllPosts,
    findUserById
}