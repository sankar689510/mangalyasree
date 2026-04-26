const pool = require("../db");

exports.createProfile = async (req, res) => {

    try {

        const userId = req.user.id;

        const {
            height,
            education,
            profession,
            location,
            nakshatra,
            rashi
        } = req.body;

        const profile = await pool.query(
            `UPDATE users
       SET height=$1,
           education=$2,
           profession=$3,
           location=$4,
           nakshatra=$5,
           rashi=$6
       WHERE id=$7
       RETURNING *`,
            [height, education, profession, location, nakshatra, rashi, userId]
        );

        res.json({
            message: "Profile created successfully",
            profile: profile.rows[0]
        });

    } catch (err) {
        console.error(err.message);
        res.status(500).send("Server error");
    }

};
exports.getProfile = async (req, res) => {

    const id = req.params.id

    const result = await pool.query(
        "SELECT * FROM users WHERE id=$1",
        [id]
    )

    res.json(result.rows[0])

}
exports.uploadPhoto = async (req, res) => {

    try {

        const userId = req.user.id;
        const photo = req.file.filename;

        const result = await pool.query(
            `UPDATE users
       SET profile_photo=$1
       WHERE id=$2
       RETURNING *`,
            [photo, userId]
        );

        res.json({
            message: "Photo uploaded",
            profile: result.rows[0]
        });

    } catch (err) {

        console.error(err.message);
        res.status(500).send("Server error");

    }
}
exports.getMyProfile = async (req, res) => {

    try {

        const userId = req.user.id

        const result = await pool.query(
            "SELECT * FROM users WHERE id=$1",
            [userId]
        )

        if (result.rows.length === 0) {
            return res.status(404).json({ message: "Profile not found" })
        }

        res.json(result.rows[0])

    } catch (err) {

        console.error(err)
        res.status(500).json({ message: "Server error" })

    }

}
exports.updateProfile = async (req, res) => {

    try {

        const userId = req.user.id

        const {
            name,
            gender,
            dob,
            phone,
            height,
            education,
            profession,
            salary,
            location,
            nakshatra,
            rashi
        } = req.body


        const result = await pool.query(
            `UPDATE users
SET name=$1,
gender=$2,
dob=$3,
phone=$4,
height=$5,
education=$6,
profession=$7,
salary=$8,
location=$9,
nakshatra=$10,
rashi=$11
WHERE id=$12
RETURNING *`,
            [
                name,
                gender,
                dob,
                phone,
                height,
                education,
                profession,
                salary,
                location,
                nakshatra,
                rashi,
                userId
            ]
        )

        res.json(result.rows[0])

    } catch (err) {

        console.log(err)
        res.status(500).json({ message: "Server error" })

    }

}