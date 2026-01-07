// const express = require('express');
// const app = express();
// const userRoutes = require('./Routes/MyFirstRoute.js');
// const { Getdata,Adddata,UpdateData,Deletedata } = require('./Controllers/MyFirstController.js');
// app.use(express.json()); 
// app.use('/', userRoutes);
// app.get('/get-data',Getdata);
// app.post('/add-data',Adddata);
// app.put('/update-data/:id',UpdateData);
// app.delete('/delete-data/:id',Deletedata);
// module.exports = app;

const express = require('express');
const router = express.Router();

const {
  getData,
  addData,
  updateData,
  deleteData
} = require('../Controllers/MyFirstController');

router.get('/get-data', getData);

router.post('/add-data', addData);

router.put('/update-data/:id', updateData);

router.delete('/delete-data/:id', deleteData);

module.exports = router;
