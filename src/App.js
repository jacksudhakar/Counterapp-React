  import logo from './logo.svg';
import "./styles.css";
import { useState } from 'react';

function App() {
  const[count ,setCount] = useState(0);

  const increament =() =>{
    setCount(count +1);
  }
  const decreament =() =>{
    setCount(count -1);
  }
  const reset =() =>{
    setCount(0);
  }
  return (
    <div className="container">
      <h1>Counter App</h1>
      <h2>{count}</h2>
      <button onClick={increament}>Increament</button>
      <button onClick={reset}>Reset</button>
      <button onClick={decreament}>Decreament</button>
    </div>
  )
}

export default App;
  