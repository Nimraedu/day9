import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
// import Sample from "./components/Sample";
// import NimraComponent from "./components/NimraComponent";
import NewComponent from "./components/NewComponent";
// import TestComponent from "./components/TestComponent";

function App() {
  return (
    <>
      {/* <Sample n={37} /> */}
      {/* <NimraComponent num1={4} num2={6} num3={8} /> */}
      <NewComponent value={2} radius={3} n={3} />
      {/* <TestComponent value1={"nimra"} value2={"fatima"} val={2}/> */}
    </>
  );
}

export default App;
