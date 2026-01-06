import React from 'react'
import list from "/public/list.json";
import Cards  from"../component/Cards";
export default function Course() {
  return (
    <>
<div className=" max-w-screen-2*1 container mx-auto md:px-20 px-4">
  <div className="mt-28 items-center justify-centre text-center">
    <h1  className="text-2xl md:text-4*1">
We are delighted to have to  you {""}
<span className="text-pink-500"> Here!</span>
    </h1>
<p className="mt-12"> Lorem ipsum dolor sit amet consectetur adipisicing elit. Atque qui alias, harum omnis aspernatur nulla voluptates, quis odit praesentium exercitationem soluta mollitia unde. Veniam ducimus praesentium itaque omnis, fuga sint?</p>
<button className= " mt-6 bg-pink-500 text-white px-4 py-2 rounded-md hover:bg-pink-700 duration-300">
  Back
</button>
  </div>
   <div className="mt-12 grid grid-cols md:grid-cols-4">
{list.map((item)=>(
  <Cards key={item.id} item={item} />
))}
 

  </div>
  </div>    </>
  )
}
