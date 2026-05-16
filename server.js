const express = require('express');
const cors = require('cors');
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('../frontend'));
app.use('/api/employees',   require('./routes/employees'));
app.use('/api/departments', require('./routes/departments'));
app.listen(3000, function() {
  console.log('Server running on http://localhost:3000');
});