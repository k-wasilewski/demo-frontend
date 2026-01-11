import './App.css';
import React, { useState } from 'react';
import { getAll, save } from './requests.ts';

export const App = () => {
  const [all, setAll] = useState([]);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');

  React.useEffect(() => {
    getAll().then(res => res.data).then(res => setAll(res));
  }, []);

  const saveItem = async () => {
    const res = await save(name, age).then(res => {
      console.log(res.data)
      return res.data;
    });
    setAll(all => [...all, res]);
  }

  return (
    <div style={{ display: 'flex' }}>
      <div className="getall">
        Get all items:
        {all.map((item, i) => {
          return <div key={`item-${i}`}>{JSON.stringify(item)}</div>
        })}
      </div>
      <div className="save">
        Save item:
        <br/>
        Name: <input name='name' value={name} onChange={e => setName(e.target.value)}></input>
        Age: <input name='age' value={age} onChange={e => setAge(e.target.value)}></input>
        <button onClick={saveItem}>Save</button>
      </div>
    </div>
  );
}

export default App;
