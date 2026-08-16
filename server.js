const express = require("express");
const mysql = require("mysql");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "student_portal"
});

// Connect Database
db.connect((err) => {
    if (err) {
        console.log("Database Connection Failed");
        console.log(err);
    } else {
        console.log("Database Connected Successfully");
    }
});

// Test Route
app.get("/", (req, res) => {
    res.send("Backend Server Running...");
});
app.post("/register", (req, res) => {

    const { full_name, email, phone, password } = req.body;

    const sql = `
        INSERT INTO users (full_name, email, phone, password)
        VALUES (?, ?, ?, ?)
    `;

    db.query(sql, [full_name, email, phone, password], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                success: false,
                message: "Registration Failed"
            });
        }

        res.json({
            success: true,
            message: "Registration Successful"
        });

    });

});
app.post("/login", (req, res) => {

    const { email, password } = req.body;

    const sql = "SELECT * FROM users WHERE email = ? AND password = ?";

    db.query(sql, [email, password], (err, result) => {

        if (err) {
            console.log(err);
            return res.status(500).json({
                success: false,
                message: "Server Error"
            });
        }

        if (result.length > 0) {
            res.json({
                success: true,
                message: "Login Successful",
                user: result[0]
            });
        } else {
            res.json({
                success: false,
                message: "Invalid Email or Password"
            });
        }

    });

});
// Start Server
const PORT = 5000;

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});