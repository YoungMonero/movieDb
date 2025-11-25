import React from 'react'
import Home from './Pages/Home'
import {BrowserRouter, Routes, Route} from "react-router-dom";
import Detail from "./Pages/Detail.jsx";

const App = () => {
  return (
    <BrowserRouter>
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/movie/:id" element={<Detail />} />
        </Routes>
    </BrowserRouter>
  )
}

export default App