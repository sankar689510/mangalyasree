const pool = require("../db");

exports.sendInterest = async (req, res) => {

    try {

        const senderId = req.user.id
        const { receiver_id } = req.body

        await pool.query(
            `INSERT INTO interests (sender_id, receiver_id, status)
VALUES ($1,$2,'pending')`,
            [senderId, receiver_id]
        )

        res.json({ message: "Interest sent" })

    } catch (err) {

        if (err.code === "23505") {
            return res.status(400).json({ message: "Interest already sent" })
        }

        console.error(err)
        res.status(500).json({ message: "Server error" })

    }

}
exports.getReceivedInterests = async (req, res) => {
    try {

        const userId = req.user.id;

        const result = await pool.query(
            `SELECT 
                interests.id,
                sender_id,
                users.name,
                users.education,
                users.location,
                users.profile_photo,
                interests.status
            FROM interests
            JOIN users ON users.id = interests.sender_id
            WHERE receiver_id = $1`,
            [userId]
        );

        res.json(result.rows);

    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
};
exports.acceptInterest = async (req, res) => {
    try {

        const { interest_id } = req.body;

        const result = await pool.query(
            `UPDATE interests
       SET status='accepted'
       WHERE id=$1
       RETURNING *`,
            [interest_id]
        );

        res.json({
            message: "Interest accepted",
            interest: result.rows[0]
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
};
exports.rejectInterest = async (req, res) => {
    try {

        const { interest_id } = req.body;

        const result = await pool.query(
            `UPDATE interests
       SET status='rejected'
       WHERE id=$1
       RETURNING *`,
            [interest_id]
        );

        res.json({
            message: "Interest rejected",
            interest: result.rows[0]
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
};
exports.getSentInterests = async (req, res) => {
    try {

        const userId = req.user.id;

        const result = await pool.query(
            `SELECT 
                interests.id,
                interests.receiver_id,
                users.name,
                users.education,
                users.location,
                users.profile_photo,
                interests.status
            FROM interests
            JOIN users ON users.id = interests.receiver_id
            WHERE interests.sender_id = $1`,
            [userId]
        );

        res.json(result.rows);

    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }
};