const express = require('express');
const bodyParser = require('body-parser');
const classRoutes = require('./routes/classRoutes');
const cors = require('cors'); // Thêm thư viện CORS

const app = express();
const port = process.env.PORT || 3000;

// Middleware
app.use(cors()); // Sử dụng middleware CORS
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// Routes
app.use('/api/classes', classRoutes);

// Endpoint gốc
app.get('/', (req, res) => {
  res.send('Welcome to the Class Management API!');
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
})