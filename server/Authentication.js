const express = require('express'); 
const mysql = require('mysql2');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const app = express();
app.use(express.urlencoded({ extended: true }));
app.use(express.json());    

const SECRET = 'your_secret_key_here';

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
    if (name.length >= 10) {
        return res.status(400).json({ message: 'Name must be less than 10 characters' });
    }
    const check =[email];   
    const query = 'SELECT * FROM student WHERE email = ?';
    db.query(query, check, async (err, results) => {
        if (err) {
            res.status(500).json({ message: 'Database error' });
        }else if (results.length > 0) {
            res.status(200).json({ message: 'Email already exists' });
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

app.post('/login', async (req, res) => {
    const { email, password } = req.body;
    const query = 'SELECT * FROM student WHERE email = ?';
    db.query(query, [email], async (err, results) => {
        if (err) {
            return res.status(500).json({ message: 'Database error' });
        }
        if (results.length === 0) {
            return res.status(200).json({ message: 'Invalid email or password' });
        }
        const user = results[0];
        const passwordMatch = await bcrypt.compare(password, user.password);
        if (!passwordMatch) {
            return res.status(200).json({ message: 'Invalid email or password' });
        }
        const token = jwt.sign({ id: user.id, email: user.email, name: user.name }, SECRET, { expiresIn: '1h' });
        res.status(200).json({ message: 'Login successful', token });
    });
});

app.post('/profile', (req, res) => {
    const token = req.headers.authorization?.split(' ')[1];
    if (!token) {
        return res.status(401).json({ message: 'No token provided' });
    }
    try {
        const decoded = jwt.verify(token, SECRET);
        const query = 'SELECT id, email, name FROM student WHERE id = ?';
        db.query(query, [decoded.id], (err, results) => {
            if (err) {
                return res.status(500).json({ message: 'Database error' });
            }
            if (results.length === 0) {
                return res.status(404).json({ message: 'User not found' });
            }
            res.status(200).json({ user: results[0] });
        });
    } catch (error) {
        res.status(401).json({ message: 'Invalid token' });
    }
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
