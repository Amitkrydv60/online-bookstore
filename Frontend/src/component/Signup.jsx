import React from 'react'
import { useForm } from "react-hook-form"

import { Link } from 'react-router-dom'
import Login from '../component/Login'
export default function Signup() {
    const {
      register,
      handleSubmit,
      formState: { errors },
    } = useForm()
    const onSubmit = (data) => console.log(data)
  return (
    <>
 <div className="flex h-screen items-center justify-center">
      <div id="my_modal_4" className="border-[2px] shadow-md p-5 rounded-md ">
  <div className="">
    <form  method="dialog" onSubmit={handleSubmit(onSubmit)} >
      {/* if there is a button in form, it will close the modal */}
      <Link to="/" className="btn btn-sm btn-circle btn-ghost absolute right-2 top-2">✕</Link>
    <h3 className="font-bold text-lg"> Sign up </h3>
<div className="mt-4 space-y-2">
    <span> Name</span>
    <br></br>
<input type="text"
placeholder="Enter your fullname"
className="w-80 px-3 py-1 border rounded-md outline-none"
{...register("Name", { required: true })}

/>
      {errors.Name && <span>This field is required</span>}

</div>

<div className="mt-4 space-y-2">
    <span> Email</span>
    <br></br>
<input type="text"
placeholder="Enter your Email"
className="w-80 px-3 py-1 border rounded-md outline-none"
{...register("email", { required: true })}

/>
      {errors.Email && <span>This field is required</span>}

</div>

<div className="mt-4 space-y-2">
    <span> Password </span>
    <br></br>
<input type="email"
placeholder="Enter yourpassword"
className="w-80 px-3 py-1 border rounded-md outline-none"
{...register("password", { required: true })}

/>
      {errors.password && <span>This field is required</span>}

</div >

<div className="flex justify-around mt-4">              
<button  className="bg-pink-500 text-white rounded-md px-3 py-1 hover:bg-pink-700 duration-200">

Signup </button>
<p>    have account? {""}
    <button  className="underline text-blue-500 cursor-pointer"
    onClick={()=>
        document.getElementById("my_modal_3").showModal()
    }>
    
     login </button> {""}
     <Login/>
     </p>
</div>
    </form>

  </div>
</div>
    </div>

    </>
  )
}
