import { useState } from "react";
import { NavLink, useNavigate } from 'react-router-dom';
import axios from "axios";

const Signup = () => {
  const navigate = useNavigate();
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSignup = async (e) => {
  e.preventDefault();
  if (password !== confirmPassword) {
     alert("Passwords do not match!");
      return; 
    }
  try { 
    const res = await axios.post("http://localhost:5000/auth/signup", { username, password }); 
    alert(res.data.message); navigate("/login", { replace: true }); 
    } catch (err) {
     console.log(err.response?.data); 
     alert("Signup failed"); 
    } 
  };


  return (
    <div id='signup-container' className="w-full max-w-md mx-auto mt-20 px-8 py-10 bg-white shadow-sm border border-gray-100 rounded-xl">
      
      {/* --- Side-by-Side Toggle Header --- */}
      <div className="flex border-b border-gray-200 mb-8">
        <NavLink 
          to="/signup" 
          className={({ isActive }) => 
            `flex-1 text-center pb-4 text-lg font-semibold transition-all duration-200 ${
              isActive ? 'border-b-2 border-black text-black' : 'text-gray-400 hover:text-gray-600'
            }`
          }
        >
          Sign Up
        </NavLink>
        <NavLink 
          to="/login" 
          className={({ isActive }) => 
            `flex-1 text-center pb-4 text-lg font-semibold transition-all duration-200 ${
              isActive ? 'border-b-2 border-black text-black' : 'text-gray-400 hover:text-gray-600'
            }`
          }
        >
          Login
        </NavLink>
      </div>

      <div className='flex justify-between items-center mb-6'>
        <h2 className='text-2xl font-bold text-gray-800'>Create Account</h2>
        <button 
          onClick={()=>navigate('/', {replace:true})}
          id='close-btn' 
          className="btn btn-ghost btn-circle p-2 rounded-full hover:bg-gray-100" 
        >
          <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor" className="size-6 text-gray-600">
            <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
          </svg>
        </button>
      </div>

      <form className="signup-form-tailwind" onSubmit={handleSignup}>
        {/* Username Input */}
        <div className="input-group-tailwind relative mb-8">
          <input 
            type="text" 
            id="username" 
            required 
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="w-full pb-2 border-b-2 border-gray-300 outline-none bg-transparent text-base focus:border-black transition-colors" 
            placeholder='Username'
          />
        </div>
        
        {/* Password Input */}
        <div className="input-group-tailwind relative mb-8">
          <input 
            type="password" 
            id="password" 
            required 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full pb-2 border-b-2 border-gray-300 outline-none bg-transparent text-base focus:border-black transition-colors" 
            placeholder='Password'
          />
        </div>

        {/* Confirm Password Input */}
        <div className="input-group-tailwind relative mb-8">
          <input 
            type="password" 
            id="confirmPassword" 
            required 
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="w-full pb-2 border-b-2 border-gray-300 outline-none bg-transparent text-base focus:border-black transition-colors" 
            placeholder='Confirm Password'
          />
        </div>

        <button 
          type="submit" 
          className="w-full py-3 mt-4 bg-black rounded-lg text-white text-base font-medium cursor-pointer transition duration-300 hover:bg-black/90"
        >
          Sign Up
        </button>
      </form>
    </div>
  );
};

export default Signup;
