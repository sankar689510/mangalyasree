const pool = require("../db");

exports.searchMatches = async (req, res) => {

    try {

        const userId = req.user.id;

        // get logged-in user
        const userResult = await pool.query(
            "SELECT * FROM users WHERE id=$1",
            [userId]
        );

        const user = userResult.rows[0];

        // find opposite gender users
        const candidates = await pool.query(
            `SELECT * FROM users
             WHERE id != $1
             AND gender != $2`,
            [userId, user.gender]
        );

        let matches = [];

        for (const candidate of candidates.rows) {

            let score = 0;

            if (user.location === candidate.location) score += 25;
            if (user.education === candidate.education) score += 15;
            if (user.nakshatra === candidate.nakshatra) score += 20;
            if (user.salary === candidate.salary) score += 10;
            if (user.height === candidate.height) score += 5;

            // age compatibility
            if (user.dob && candidate.dob) {

                const age1 = new Date().getFullYear() - new Date(user.dob).getFullYear();
                const age2 = new Date().getFullYear() - new Date(candidate.dob).getFullYear();

                const diff = Math.abs(age1 - age2);

                if (diff <= 2) score += 20;
                else if (diff <= 5) score += 10;

            }

            matches.push({
                ...candidate,
                score
            });

        }

        // best matches first
        matches.sort((a, b) => b.score - a.score);

        res.json(matches);

    } catch (err) {

        console.error(err);
        res.status(500).json({ message: "Server error" });

    }

};