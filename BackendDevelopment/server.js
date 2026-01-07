const express = require('express');
const app = express();

const FirstRoute = require('./Routes/MyFirstRoute');

const cors = require('cors');
app.use(cors());
app.use(express.json());
app.use('/', FirstRoute);
app.listen(3000, () => {
  console.log('Server running on port 3000');
});