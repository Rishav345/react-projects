import { useState } from "react";
import "./App.css";
import Button from "./Components/Button";

function App() {
  const [bgcolor, setBgcolor] = useState("#222");
  let colors = ["red", "blue", "green", "black","lavender", "purple", "olive"];

  return (
    <div className="w-full h-screen" style={{ backgroundColor: bgcolor }}>
      <div className="fixed flex justify-center flex-wrap bottom-10 inset-x-0">
        <div className="bg-white px-3 py-2 rounded-2xl flex gap-2 text-white">
          {colors.map((color) => {
            return <Button key={color} color = {color} setBgcolor= {setBgcolor} />
          })}
        </div>
      </div>
    </div>
  );
}

export default App;
