import pool from '../config/cbt.js';

export const chem = async (req, res) => {
    res.render('port/chem/topics', {
        layout: 'layouts/main',
    });
};

export const firstChem = async (req, res) => {
    res.render('port/chem/first', {
        layout: 'layouts/main',
    });
};

export const secondChem = async (req, res) => {
    res.render('port/chem/second', {
        layout: 'layouts/main',
    });
};

export const thirdChem = async (req, res) => {
    res.render('port/chem/third', {
        layout: 'layouts/main',
    });
};

export const fourChem = async (req, res) => {
    res.render('port/chem/four', {
        layout: 'layouts/main',
    });
};

export const fiveChem = async (req, res) => {
    res.render('port/chem/five', {
        layout: 'layouts/main',
    });
};

export const sixChem = async (req, res) => {
    res.render('port/chem/six', {
        layout: 'layouts/main',
    });
};

export const sevenChem = async (req, res) => {
    res.render('port/chem/seven', {
        layout: 'layouts/main',
    });
};

export const eightChem = async (req, res) => {
    res.render('port/chem/eight', {
        layout: 'layouts/main',
    });
};

export const nineChem = async (req, res) => {
    res.render('port/chem/nine', {
        layout: 'layouts/main',
    });
};

export const tenChem = async (req, res) => {
    res.render('port/chem/ten', {
        layout: 'layouts/main',
    });
};

export const elevenChem = async (req, res) => {
    res.render('port/chem/eleven', {
        layout: 'layouts/main',
    });
};

export const twelveChem = async (req, res) => {
    res.render('port/chem/twelve', {
        layout: 'layouts/main',
    });
};

export const thirteenChem = async (req, res) => {
    res.render('port/chem/thirteen', {
        layout: 'layouts/main',
    });
};

export const fourteenChem = async (req, res) => {
    res.render('port/chem/fourteen', {
        layout: 'layouts/main',
    });
};

export const fifteenChem = async (req, res) => {
    res.render('port/chem/fifteen', {
        layout: 'layouts/main',
    });
};

export const sixteenChem = async (req, res) => {
    res.render('port/chem/sixteen', {
        layout: 'layouts/main',
    });
};

export const seventeenChem = async (req, res) => {
    res.render('port/chem/seventeen', {
        layout: 'layouts/main',
    });
};

export const eighteenChem = async (req, res) => {
    res.render('port/chem/eighteen', {
        layout: 'layouts/main',
    });
};

export const chemcbt = async (req, res) => {
    const quest = await pool.query('SELECT * FROM chemistry');    
    res.render('port/chem/chem', {
        layout: 'layouts/main',
        questions: quest.rows
    });
};

export const submitChem = async (req, res) => {
    const correctAns = await pool.query('SELECT * FROM chemistry');
    const chem = req.body.chemistry;
    const reg = req.session.user.reg;
    let score = 0;

    if (chem) {
        const pickedAns = chem.map((item, index) => (
            {
                id: index + 1,
                value: item
            }
        ));

        pickedAns.forEach(ans => {
            const correct = correctAns.rows.find(answer => Number(answer.id) === Number(ans.id));

            if (correct && ans.value === correct.chem_answer) {
                score++;
            }
        });
    }

    const result = await pool.query('UPDATE result SET chem = $1 WHERE reg = $2', [String(score), reg]);
    return res.redirect('/score');
}
