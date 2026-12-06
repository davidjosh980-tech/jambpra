import pool from '../config/cbt.js';

export const physics = async (req, res) => {
    res.render('port/phy/topics', {
        layout: 'layouts/main',
    });
};

export const first = async (req, res) => {
    res.render('port/phy/first', {
        layout: 'layouts/main',
    });
};

export const second = async (req, res) => {
    res.render('port/phy/second', {
        layout: 'layouts/main',
    });
};

export const third = async (req, res) => {
    res.render('port/phy/third', {
        layout: 'layouts/main',
    });
};

export const four = async (req, res) => {
    res.render('port/phy/four', {
        layout: 'layouts/main',
    });
};

export const five = async (req, res) => {
    res.render('port/phy/five', {
        layout: 'layouts/main',
    });
};

export const six = async (req, res) => {
    res.render('port/phy/six', {
        layout: 'layouts/main',
    });
};

export const seven = async (req, res) => {
    res.render('port/phy/seven', {
        layout: 'layouts/main',
    });
};

export const eight = async (req, res) => {
    res.render('port/phy/eight', {
        layout: 'layouts/main',
    });
};

export const nine = async (req, res) => {
    res.render('port/phy/nine', {
        layout: 'layouts/main',
    });
};

export const ten = async (req, res) => {
    res.render('port/phy/ten', {
        layout: 'layouts/main',
    });
};

export const eleven = async (req, res) => {
    res.render('port/phy/eleven', {
        layout: 'layouts/main',
    });
};

export const twelve = async (req, res) => {
    res.render('port/phy/twelve', {
        layout: 'layouts/main',
    });
};

export const thirteen = async (req, res) => {
    res.render('port/phy/thirteen', {
        layout: 'layouts/main',
    });
};

export const fourteen = async (req, res) => {
    res.render('port/phy/fourteen', {
        layout: 'layouts/main',
    });
};

export const fiveteen = async (req, res) => {
    res.render('port/phy/fiveteen', {
        layout: 'layouts/main',
    });
};

export const phycbt = async (req, res) => {
    const quest = await pool.query('SELECT * FROM physics');    
    res.render('port/phy/phy', {
        layout: 'layouts/main',
        questions: quest.rows
    });
};

export const submit = async (req, res) => {
    const correctAns = await pool.query('SELECT * FROM physics');
    const physics = req.body.physics;
    const reg = req.session.user.reg;
    let score = 0;

    const pickedAns = physics.map((item, index) => (
        {
            id: index + 1,
            value: item
        }
    ));

    pickedAns.forEach(ans => {
        const correct = correctAns.rows.find(answer => Number(answer.id) === Number(ans.id));

        if (correct && ans.value === correct.phy_answer) {
            score++;
        }
    });

    const result = await pool.query('UPDATE result SET phy = $1 WHERE reg = $2', [String(score), reg]);
    return res.redirect('/score');
}

export const score = async (req, res) => {
    const result = ((await pool.query('SELECT * FROM result WHERE reg=$1', [req.session.user.reg])).rows[0]);
    const total = Number(result.math) + Number(result.phy);

    return res.render('port/result', {
        total
    });
}
