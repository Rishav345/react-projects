import { useState } from "react";
import "./App.css";
import Card from "./Components/Card";

function App() {
  const [counter, setCounter] = useState(5);

  let add = () => {
    if (counter < 20) {
      setCounter(counter + 1);
    }
  };
  let remove = () => {
    if (counter > 0) {
      setCounter(counter - 1);
    }
  };

  let user = [
    {
      name: "rishav",
      age: 21,
      img: "https://i.pinimg.com/736x/d6/a0/93/d6a093302669f147f9e5d5d0c3d85c86.jpg",
    },
    {
      name: "harsh",
      age: 21,
      img: "https://i.pinimg.com/736x/d6/a0/93/d6a093302669f147f9e5d5d0c3d85c86.jpg",
    },
  ];

  
  return (
    <>
      <h1 className="font-bold">Counter With React</h1>
      <h2 className="font-bold m-2 text-2xl"> Count : {counter}</h2>
      <button className="m-2" onClick={add}>
        Add Count
      </button>
      <button onClick={remove}>Remove Count</button>
      {user.map(user =>{
        return <Card user={user} />
      })}
    </>
  );
}

export default App;
