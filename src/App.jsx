import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Fill from "./components/Fill";
import Titles from "./components/Titles";
import Details from "./components/Details";
function App() {
  let [blog,setBlog]=useState([])
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Fill  blog={blog} setBlog={setBlog}/>} />
          <Route path="/tittle" element={<Titles blog={blog}/>}  />
          <Route path="/details/:id" element={<Details  blog={blog}/>}/>
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
