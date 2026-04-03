const express = require('express'); 
const mysql = require('mysql2');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());    

const SECRET =12345;

const PORT = 3000;
const db = mysql.createConnection({
    host: 'localhost',
    user:'root',
    password: '',
    database: 'database'
});
db.connect((err) => {
    if (err) {
        console.error('Error connecting to the database:', err);        
    } else {
        console.log('Connected to the database');
    }   
});
app.post('/signup',async (req, res) => {
    const { email, password, name } = req.body;
    const check =[email];   
    const query = 'SELECT * FROM student WHERE email = ?';
    db.query(query, check, async (err, results) => {
        if (err) {
            res.status(500).json({ message: 'Database error' });
        }else if (results.length > 0) {
            res.status(201).json({ message: 'Email already exists' });
        }
        else {
            const hashedPassword = await bcrypt.hash(password, 10);
            const Signup = 'INSERT INTO student (email, password, name) VALUES (?, ?,?)';
            db.query(Signup, [email, hashedPassword, name], (err, results) => {
                if (err) {
                    res.status(500).json({ message: 'internal server error' });
                } else {
                    res.status(200).json({ message: 'User registered successfully' });
                }
            });
        }
    });
}); 

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});