import bcrypt from 'bcryptjs';
import pool from '../config/cbt.js';

export const reg = (req, res) => {
    res.render('port/reg');
}

export const register = async (req, res) => {
    try {
        const { email, password, name, state, reg, course, school } = req.body;
        const result = await pool.query('SELECT * FROM users WHERE email = $1', [email]);
        const hashedPassword = await bcrypt.hash(password, 10);

        if (!email || !password) {
            return res.send('please fill all fields');
        } else if (result.rows.length > 0) {
            return res.send('user already exists')
        } else {
            const user = await pool.query(`INSERT INTO users (email, password, name, state, reg, course, school) VALUES ($1, $2, $3, $4, $5, $6, $7)`, [email, hashedPassword, name, state, reg, course, school]);
            const regNum = await pool.query(`INSERT INTO result (reg) VALUES ($1)`, [reg]);
            req.session.user = {
                id: user.id,
                email: user.email,
                name: user.name,
                reg: user.reg,
                school: user.school,
                course: user.course,
                state: user.state,
            };
        }
        return res.redirect('/');
    } catch (error) {
        console.log(error);
        return res.send(error);
    }
}

export const log = (req, res) => {
    res.render('port/log');
}

export const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).send('Please fill all fields');
        }

        const result = await pool.query(
            'SELECT * FROM users WHERE email = $1',
            [email]
        );

        const detail = result.rows[0];

        if (!detail) {
            return res.status(401).send('Invalid email or password');
        }

        const correctPassword = await bcrypt.compare(
            password,
            detail.password
        );

        if (!correctPassword) {
            return res.status(401).send('Invalid email or password');
        }

        req.session.user = {
            id: detail.id,
            email: detail.email,
            reg: detail.reg
        };

        return res.redirect('/');
    } catch (error) {
        console.error('Login error:', error);

        if (res.headersSent) {
            return;
        }

        return res.status(500).send('An internal server error occurred');
    }
};
