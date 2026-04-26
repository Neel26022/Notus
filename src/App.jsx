import { useState } from 'react';
import './App.css';
import Home from './Components/Home/Home';
function App() {

  const [isNew, setIsNew] = useState(false);

  return (
    <>
      <Home />
    </>
  );
};

export default App;
