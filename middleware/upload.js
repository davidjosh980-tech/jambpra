import pool from "../config/db.js";

export const upload = async (req, res, next) => {
    const user = await pool.query('SELECT * FROM users');
    if (user.rows[0].email == 'davidjoshchiboy906@gmail.com') {
        next();
    } else {
        res.send('User is restricted from the Admin page');
    }
};