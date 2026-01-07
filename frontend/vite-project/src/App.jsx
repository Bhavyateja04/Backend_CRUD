import { useState } from 'react';
import './App.css';
import axios from 'axios';

function App() {

  const Getdata = async () => {
    const res = await axios.get('http://localhost:3000/get-data');
    console.log(res.data);
  };

  const Postdata = async () => {
    const res = await axios.post('http://localhost:3000/add-data', {
      id: 28,
      name: 'Haseetha',
      age: 21
    });
    console.log(res.data);
  };

  const Updatedata = async () => {
    const res = await axios.put('http://localhost:3000/update-data/28', {
      name: 'Hasi'
    });
    console.log(res.data);
  };

  const Deletedata = async () => {
    const res = await axios.delete('http://localhost:3000/delete-data/28');
    console.log(res.data);
  };

  return (
    <>
      <button onClick={Getdata}>GetData</button>
      <button onClick={Postdata}>PostData</button>
      <button onClick={Updatedata}>UpdateData</button>
      <button onClick={Deletedata}>DeleteData</button>
    </>
  );
}

export default App;
