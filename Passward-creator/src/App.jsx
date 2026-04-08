import { useCallback, useEffect, useState, useRef } from "react";
import "./App.css";

function App() {
  const [length, setLength] = useState(8);
  const [numAllow, setNumAllow] = useState(false);
  const [charAllow, setCharAllow] = useState(false);
  const [password, setPassword] = useState("");

  let passGenerator = () => {
    let pass = "";
    let str = "ABCDEFGHIJKLMNOPQESTUVWXYZabcdefghijklmnopqrstuvwxyz";

    if (numAllow) str += "0123456789";
    if (charAllow) str += "!@#$%^&*()";

    for (let i = 1; i <= length; i++) {
      let num = Math.floor(Math.random() * str.length + 1);

      pass += str.charAt(num);
    }
    setPassword(pass);
  };

  let passRef = useRef(null);
  

  let checkref = () => {
    a.current = a.current + 1;
    console.log(a.current);
  };

  useEffect(() => {
    // checkref();
    passGenerator();
  }, [charAllow, numAllow, length]);

  return (
    <>
      <div className="p-10 w-full flex align-center justify-center">
        <div className=" flex flex-col items-center bg-zinc-900 p-10 rounded-xl border-2 border-solid border-zinc-800 shadow-md">
          <div className="mb-5 p-5">
            <label className="m-2">Password : </label>
            <input
              className="px-5 py-3 bg-zinc-800 rounded-l-lg outline-none"
              type="text"
              value={password}
              placeholder="Enter Your Pass"
              readOnly
              ref = {passRef}
            />
            <button
              onClick={() => {
                navigator.clipboard.writeText(password);
                passRef.current?.select();
              }}
              className="bg-blue-500 px-2 py-3 rounded-r-lg hover:bg-blue-600"
            >
              Copy
            </button>
          </div>
          <div className="flex gap-2 p-5 items-center">
            <label>Length</label>
            <input
              className="accent-blue-500 cursor-pointer"
              type="range"
              min={6}
              max={20}
              onChange={(e) => {
                setLength(e.target.value);
              }}
            />
            <label className="bg-zinc-800 px-2 rounded"> {length} </label>
            <input
              id="num"
              className="ml-4 accent-blue-500"
              type="checkbox"
              onClick={() => {
                setNumAllow((prev) => !prev);
              }}
            />
            <label className="cursor-pointer" for="num" >Numbers</label>
            <input
            id="char"
              className="cursor-pointer ml-4 accent-blue-500"
              type="checkbox"
              onClick={() => {
                setCharAllow((prev) => !prev);
              }}
            />
            <label for="char" className="cursor-pointer" >Characters</label>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
