const app = require('express');

const data = [
  { 
    id: 20, 
    name: 'Bhavya',
    age: 21
 },
  { 
    id: 22, 
    name: 'Satya',
    age: 22
 },
  { 
    id: 21,
     name: 'Tulasi',
    age: 23
}
];
const getData = (req, res) => {
    res.status(200).send(data);
};
const addData = (req, res) => {
        const newUser = req.body;
        data.push(newUser);
        res.status(201).send('User added successfully');
};

const updateData = (req, res) => {
    const userId = parseInt(req.params.id);
    const updatedUser = req.body;
    const userIndex = data.findIndex(user => user.id === userId);
    if (userIndex !== -1) {
      data[userIndex] = { ...data[userIndex], ...updatedUser };
      res.status(200).send('User updated successfully');
    } else {
      res.status(404).send('User not found');
    }
};

const deleteData = (req, res) => {
    const userId = parseInt(req.params.id);
    const userIndex = data.findIndex(user => user.id === userId);   
    if (userIndex !== -1) {
      data.splice(userIndex, 1);
      res.status(200).send('User deleted successfully');
    } else {
      res.status(404).send('User not found');
    }
};
module.exports={
  getData,
  addData,
  updateData,
  deleteData
};