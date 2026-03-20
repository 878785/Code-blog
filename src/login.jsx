import React, { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#020617] p-4 font-sans text-white">
      {/* Main Card Container */}
      <div className="flex flex-col md:flex-row w-full max-w-5xl rounded-3xl overflow-hidden shadow-2xl border border-blue-900/20 bg-[#0a192f]">
        
        {/* Left Side: Form Section */}
        <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center">
          <h2 className="text-4xl font-bold mb-2">Sign in</h2>
          <p className="text-gray-400 mb-8">
  Don't have an account? 
  <Link to="/signup" className="text-cyan-400 hover:underline">
    Create now
  </Link>
</p>

          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
              <input 
                type="email" 
                placeholder="example@gmail.com"
                className="w-full px-4 py-3 rounded-xl bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
              <div className="relative">
                <input 
                  type={showPassword ? "text" : "password"} 
                  placeholder="@#*%"
                  className="w-full px-4 py-3 rounded-xl bg-white text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
                {/* Custom SVG Eye Icon */}
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? (
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9.88 9.88L14.12 14.12"/><path d="M2 2l20 20"/><path d="M10.37 4.37a9 9 0 0 1 8.64 5.63"/><path d="M22 12a9 9 0 0 1-10 8.87"/><path d="M3 12a9 9 0 0 1 1.63-5.06"/><circle cx="12" cy="12" r="3"/></svg>
                  ) : (
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                  )}
                </button>
              </div>
            </div>

            <Link to ="/home">
            <button className="w-full bg-[#2563eb] hover:bg-blue-600 text-white font-semibold py-3.5 rounded-xl transition-all shadow-lg shadow-blue-500/25 active:scale-[0.98]">
              Sign in
            </button></Link>
          </form>

          {/* Divider */}
          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t border-gray-800"></span></div>
            <span className="relative flex justify-center"><span className="bg-[#0a192f] px-4 text-xs font-bold text-gray-500 tracking-widest uppercase">OR</span></span>
          </div>

          {/* Social Login Buttons */}
          <div className="space-y-3">
            <button className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-700 rounded-full hover:bg-white/5 transition-colors text-sm font-medium">
              <img src="https://www.svgrepo.com/show/475656/google-color.svg" className="w-5 h-5" alt="" />
              Continue with Google
            </button>
            <button className="w-full flex items-center justify-center gap-3 px-4 py-3 border border-gray-700 rounded-full hover:bg-white/5 transition-colors text-sm font-medium">
              <img src="https://www.svgrepo.com/show/475647/facebook-color.svg" className="w-5 h-5" alt="" />
              Continue with Facebook
            </button>
          </div>
        </div>

        {/* Right Side: Visual Asset Section */}
        <div className="hidden md:flex w-1/2 bg-[#020617] relative items-center justify-center overflow-hidden border-l border-white/5">
          {/* Futuristic Background Glows */}
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-blue-600/30 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/20 rounded-full blur-[140px]"></div>
          
          {/* Animated Mesh / Grid Pattern Overlay */}
          <div className="absolute inset-0 opacity-20" style={{backgroundImage: 'radial-gradient(#3b82f6 0.5px, transparent 0.5px)', backgroundSize: '24px 24px'}}></div>

          {/* Central Shield Graphic */}
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-56 h-64 relative flex items-center justify-center">
              {/* Outer Shield Shape */}
              <svg className="absolute w-full h-full text-cyan-500/20 drop-shadow-[0_0_20px_rgba(6,182,212,0.5)]" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
              </svg>
              {/* Shield Border/Circuit Detail */}
              <svg className="absolute w-full h-full text-cyan-400 stroke-current fill-none" viewBox="0 0 24 24" strokeWidth="0.2">
                <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" />
              </svg>
              {/* Keyhole */}
              <div className="z-20 w-8 h-12 bg-black rounded-full flex flex-col items-center justify-center shadow-inner">
                <div className="w-4 h-4 bg-[#020617] rounded-full mb-[-4px]"></div>
                <div className="w-2 h-4 bg-[#020617] rounded-sm"></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
