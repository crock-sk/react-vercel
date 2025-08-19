import { useState, useMemo } from "react";
import "./App.css";

function App() {
  const [number, setNumber] = useState(0);
  const [dark, setDark] = useState(false);
  const calculation = useMemo(() => slowFunction(number), [number]);



  const themeStyles = {
    backgroundColor: dark ? "black" : "grey",
    color: dark ? "grey" : "black",
    width: "100vw",
  };
  console.log("dark", dark);
  // const doubleNumber = slowFunction(number);

  return (
    <div>
      <input
        type="number"
        name="number"
        id="number"
        value={number}
        onChange={(e) => setNumber(e.target.value)}
      />
      <button type="button" onClick={() => setDark((prev) => !prev)}>
        Change theme
      </button>
      <div style={themeStyles}>
        <h1>{calculation}</h1>
      </div>
    </div>
  );
}

export default App;

  function slowFunction(number) {
    console.log("Calling slow function");
    for (let i = 0; i < 2000000000; i++) {
      /* empty */
    }
    return number * 2;
  }
