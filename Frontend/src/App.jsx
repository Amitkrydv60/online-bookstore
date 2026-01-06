import React from 'react'

import Home from "./home/Home";
import Courses from './courses/courses';
import Signup from './component/Signup';
import {  Route,Routes } from "react-router-dom";
export default function App() {
  return (
       <>                         

<div>

<Routes>
  <Route path='/' element={<Home/>}/>
    <Route path='/Course' element={<Courses/>}/>
        <Route path='/Signup' element={<Signup/>}/>


</Routes>
</div>
      </>
  
  )
}
