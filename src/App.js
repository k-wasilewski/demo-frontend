import './App.css';
import React, { useState } from 'react';
import { getAll } from './requests.ts';

export const App = () => {
  const [all, setAll] = useState([]);

  React.useEffect(() => {
    getAll().then(res => res.data).then(res => setAll(res));
  }, []);

  return (
    <div className="App">
      Get all items:
      {all.map((item, i) => {
        return <div key={`item-${i}`}>{JSON.stringify(item)}</div>
      })}
    </div>
  );
}

export default App;
