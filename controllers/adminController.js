exports.getAllUsers = async (req, res) => {

    try {

        const result = await pool.query(
            `SELECT id,name,email,location,education,profile_photo
FROM users
ORDER BY id DESC`
        )

        res.json(result.rows)

    }
    catch (err) {

        console.error(err.message)
        res.status(500).send("Server error")

    }

}



exports.deleteUser = async (req, res) => {

    try {

        const { id } = req.params

        await pool.query(
            "DELETE FROM users WHERE id=$1",
            [id]
        )

        res.json({ message: "User deleted" })

    }
    catch (err) {

        console.error(err.message)
        res.status(500).send("Server error")

    }

}