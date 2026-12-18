require("dotenv").config();
const express = require("express");

const app = express();

const notificationRoutes = require("./routes/notificationRoutes");
const authRoutes = require("./routes/authRoutes");
const db = require("./config/db");

const PORT = 5000;

app.use(express.json());

app.use("/",notificationRoutes);
app.use("/auth",authRoutes);

app.get("/check-users-table", (req, res) => {
    db.query("DESCRIBE users", (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error checking users table",
                error: err.message
            });
        }

        res.status(200).json({
            message: "Users table exists",
            columns: result
        });
    });
});

app.get("/create-users-table", (req, res) => {

    const query = `
        CREATE TABLE users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(100) NOT NULL,
            email VARCHAR(150) NOT NULL UNIQUE,
            password VARCHAR(255) NOT NULL
        )
    `;

    db.query(query, (err, result) => {
        if (err) {
            return res.status(500).json({
                message: "Error creating users table",
                error: err.message
            });
        }

        res.status(201).json({
            message: "Users table created successfully"
        });
    });

});

app.listen(PORT,()=>{
   console.log(`Server is running on port ${PORT}`);
});
 