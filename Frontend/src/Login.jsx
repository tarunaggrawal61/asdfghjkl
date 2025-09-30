
import React, { useState } from "react";
//import React,{useEffect, useState} from "react";
// import axios from 'axios';
function Login(){
   
    const[name,setName]=useState('');
    const[email,setEmail]=useState('');
    const[password,setPassword]=useState('');
    const[phone,setPhone]=useState('');
    const[user,setUser]=useState([]);
   // const[profilephoto,setProfilephoto]=useState('');

    function handlesubmit(e){
      e.preventDefault();
      //data backend tk le jane ke liye
      //axios ka use karte hai
      //axios do tarike se data ko bhejta hai post and get
      //get request me url me hi data chala jata hai
      //post request me data body me jata hai
      //axios.post(url,data)
      //axios.get(url)
      const ans = axios.post(
        'http://localhost:8000/api/register',
        {
          name ,email,password,phone,
        }
      );
      console.log("data aa gya",ans.data);
      setUser(ans.data);
      //save a token in local storage (token fetch from backend)
      localStorage.setItem('token',ans.data.token);
      alert('form submit with name: ${name} and email: ${email}')
      console.log("name: ", name);
      console.log("email: ", email);
      console.log("password:", password);
      console.log("phone:",phone)
    }
    return(
        <>
    <div className="min-h-screen flex items-center justify-center bg-white text-white"
    >
      <div className="w-full max-w-sm bg-gray-900 p-6 rounded-xl shadow-lg">
        <h2 className="text-2xl font-bold text-center mb-6">Login</h2>

        <form className="space-y-4"
       onSubmit={handlesubmit}>
          <div>
            <label className="block mb-1 text-sm">Name</label>
            <input
              type="text"
              value={name}
              onChange={(e)=> setName(e.target.value)}
              placeholder="Enter your name"
              className="w-full px-3 py-2 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

       
          <div>
            <label className="block mb-1 text-sm">Email</label>
            <input
              type="email"
               value={email}
              onChange={(e)=> setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full px-3 py-2 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          
          <div>
            <label className="block mb-1 text-sm">Password</label>
            <input
              type="password"
               value={password}
              onChange={(e)=> setPassword(e.target.value)}
              placeholder="Enter your password"
              className="w-full px-3 py-2 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div>
            <label className="block mb-1 text-sm">Phone</label>
            <input
              type="text"
               value={phone}
              onChange={(e)=> setPhone(e.target.value)}
              placeholder="Enter your phone number"
              className="w-full px-3 py-2 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          {/* <div> */}
            {/* <label className="block mb-1 text-sm">Profile photo</label> */}
            {/* <input */}
              {/* type="text" */}
               {/* value={profilephoto}
              onChange={(e)=> setProfilephoto(e.target.value)}
              placeholder="give your profile photo"
              className="w-full px-3 py-2 rounded-md bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500" */}
            {/* /> */}
          {/* </div> */}

         
          <button
            type="submit"
            className="w-full py-2 rounded-md bg-blue-600 hover:bg-blue-700">
            Submit
          </button>
        </form>
      </div>
    </div>
        </>
    );}
export default Login;