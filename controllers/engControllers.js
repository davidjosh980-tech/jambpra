import pool from '../config/cbt.js';

export const eng = async (req, res) => {
    res.render('port/eng/topic', {
        layout: 'layouts/main',
    });
};

export const engcbt = async (req, res) => {
    const quest = await pool.query('SELECT * FROM english');    
    res.render('port/chem/chem', {
        layout: 'layouts/main',
        questions: quest.rows
    });
};

export const submitEng = async (req, res) => {
    const correctAns = await pool.query('SELECT * FROM english');
    const eng = req.body.english;
    const reg = req.session.user.reg;
    let score = 0;

    if (eng) {
        const pickedAns = eng.map((item, index) => (
            {
                id: index + 1,
                value: item
            }
        ));

        pickedAns.forEach(ans => {
            const correct = correctAns.rows.find(answer => Number(answer.id) === Number(ans.id));

            if (correct && ans.value === correct.eng_answer) {
                score++;
            }
        });
    }

    const result = await pool.query('UPDATE result SET eng = $1 WHERE reg = $2', [String(score), reg]);
    return res.redirect('/score');
}
