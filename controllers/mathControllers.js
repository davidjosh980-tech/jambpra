import pool from '../config/cbt.js';

export const math = async (req, res) => {
    res.render('port/math/topics', {
        layout: 'layouts/main',
    });
};

export const firstMath = async (req, res) => {
    res.render('port/math/first', {
        layout: 'layouts/main',
    });
};

export const secondMath = async (req, res) => {
    res.render('port/math/second', {
        layout: 'layouts/main',
    });
};

export const thirdMath = async (req, res) => {
    res.render('port/math/third', {
        layout: 'layouts/main',
    });
};

export const fourMath = async (req, res) => {
    res.render('port/math/four', {
        layout: 'layouts/main',
    });
};

export const fiveMath = async (req, res) => {
    res.render('port/math/five', {
        layout: 'layouts/main',
    });
};

export const sixMath = async (req, res) => {
    res.render('port/math/six', {
        layout: 'layouts/main',
    });
};

export const sevenMath = async (req, res) => {
    res.render('port/math/seven', {
        layout: 'layouts/main',
    });
};

export const eightMath = async (req, res) => {
    res.render('port/math/eight', {
        layout: 'layouts/main',
    });
};

export const nineMath = async (req, res) => {
    res.render('port/math/nine', {
        layout: 'layouts/main',
    });
};

export const tenMath = async (req, res) => {
    res.render('port/math/ten', {
        layout: 'layouts/main',
    });
};

export const elevenMath = async (req, res) => {
    res.render('port/math/eleven', {
        layout: 'layouts/main',
    });
};

export const twelveMath = async (req, res) => {
    res.render('port/math/twelve', {
        layout: 'layouts/main',
    });
};

export const thirteenMath = async (req, res) => {
    res.render('port/math/thirteen', {
        layout: 'layouts/main',
    });
};

export const fourteenMath = async (req, res) => {
    res.render('port/math/fourteen', {
        layout: 'layouts/main',
    });
};

export const fifteenMath = async (req, res) => {
    res.render('port/math/fifteen', {
        layout: 'layouts/main',
    });
};

export const sixteenMath = async (req, res) => {
    res.render('port/math/sixteen', {
        layout: 'layouts/main',
    });
};

export const seventeenMath = async (req, res) => {
    res.render('port/math/seventeen', {
        layout: 'layouts/main',
    });
};

export const eighteenMath = async (req, res) => {
    res.render('port/math/eighteen', {
        layout: 'layouts/main',
    });
};

export const nineteenMath = async (req, res) => {
    res.render('port/math/nineteen', {
        layout: 'layouts/main',
    });
};

export const twentyMath = async (req, res) => {
    res.render('port/math/twenty', {
        layout: 'layouts/main',
    });
};

export const mathcbt = async (req, res) => {
    const quest = await pool.query('SELECT * FROM math');    
    res.render('port/math/math', {
        layout: 'layouts/main',
        questions: quest.rows
    });
};

export const submitMath = async (req, res) => {
    const correctAns = await pool.query('SELECT * FROM math');
    const math = req.body.math;
    const reg = req.session.user.reg;
    let score = 0;

    if (math) {
        const pickedAns = math.map((item, index) => (
            {
                id: index + 1,
                value: item
            }
        ));

        pickedAns.forEach(ans => {
            const correct = correctAns.rows.find(answer => Number(answer.id) === Number(ans.id));

            if (correct && ans.value === correct.math_answer) {
                score++;
            }
        });
    }

    const result = await pool.query('UPDATE result SET math = $1 WHERE reg = $2', [String(score), reg]);
    return res.redirect('/score');
}
