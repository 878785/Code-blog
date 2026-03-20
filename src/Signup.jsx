import React from "react";
import {Link} from 'react-router-dom'

const Signup = () => {
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0f172a]">

      <div className="w-[900px] h-[550px] rounded-2xl overflow-hidden shadow-2xl flex">

        {/* LEFT SIDE FORM */}
        <div className="w-1/2 p-10 bg-gradient-to-br from-cyan-400 via-blue-500 to-indigo-900 text-white flex flex-col justify-center">
          
          <h1 className="text-3xl font-bold mb-2">Create Account</h1>
          <p className="text-sm mb-6">
            Already have an account?{" "}
            <span className="underline cursor-pointer">Login</span>
          </p>

          {/* Name */}
          <label className="text-sm mb-1">Full Name</label>
          <input
            type="text"
            placeholder="Your Name"
            className="mb-4 p-3 rounded-lg bg-white/80 text-black outline-none"
          />

          {/* Email */}
          <label className="text-sm mb-1">Email</label>
          <input
            type="email"
            placeholder="example@gmail.com"
            className="mb-4 p-3 rounded-lg bg-white/80 text-black outline-none"
          />

          {/* Password */}
          <label className="text-sm mb-1">Password</label>
          <input
            type="password"
            placeholder="Enter password"
            className="mb-4 p-3 rounded-lg bg-white/80 text-black outline-none"
          />

          {/* Confirm Password */}
          <label className="text-sm mb-1">Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm password"
            className="mb-6 p-3 rounded-lg bg-white/80 text-black outline-none"
          />

          {/* Button */}
         <Link 
              to="/" 
              className="bg-blue-600 hover:bg-blue-700 transition-all py-3 rounded-lg font-semibold text-center block"
            >
              Sign Up
            </Link>

        </div>

        {/* RIGHT SIDE */}
        <div className="w-1/2 relative bg-gradient-to-br from-blue-900 via-indigo-900 to-black flex items-center justify-center">
          
          <div className="absolute w-[300px] h-[300px] bg-cyan-400 rounded-full blur-3xl opacity-30"></div>

          <div className="relative z-10 text-6xl text-cyan-300">
            🧑‍💻
          </div>

        </div>

      </div>
    </div>
  );
};

export default Signup;