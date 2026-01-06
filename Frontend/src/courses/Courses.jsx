import React from 'react'
import Navbar from "../component/Navbar";
import Course from "../component/Course";
import Footer from "../component/Footer";
export default function courses() {
  return (
<>
<div>
    <Navbar/>
   <div className="min-h-screen">
     <Course/></div>
    <Footer/>
</div>
</>
  )
}
