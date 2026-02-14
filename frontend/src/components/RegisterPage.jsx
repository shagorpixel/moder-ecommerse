import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useRegisterUserMutation } from "../redux/Feater/auth/authApi";
const initialUserData = {
  name: "",
  email: "",
  password: ""  
}
const RegisterPage = () => {
  const [userData, setUserData] = useState(initialUserData);
  const [errormessage, setErrorMessage] = useState("");
  const [registerUser, { isLoading, error }] = useRegisterUserMutation();
  const navigate = useNavigate();
  const changeHandler = (e) => {
    setUserData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if(!userData.name || !userData.email || !userData.password){
      setErrorMessage("All fields are required.");
      return;
    }
    try{
      const response = await registerUser(userData).unwrap();
      if(response.success){
        alert(response.message);
        setUserData(initialUserData);
        navigate("/login");
      }
    }catch(error){
      console.log(error.data.message || "Registration failed. Please try again.");
    } 
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Create Account
          </h2>
          <p className="text-gray-600">
            Join ShopHub today
          </p>
        </div>

        {/* Register Form */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Full Name */}
            <div>
             
              <input
                name="name"
                type="text"
                value={userData.name}
                onChange={changeHandler}
                placeholder="John Doe"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
              />
            </div>

            {/* Email */}
            <div>
              <input
                name="email"
                type="email"
                value={userData.email}
                onChange={changeHandler}
                placeholder="you@example.com"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
              />
            </div>

            {/* Password */}
            <div>
            
              <input
                name="password"
                type="password"
                value={userData.password}
                onChange={changeHandler}
                placeholder="••••••••"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
              />
            </div>

            {errormessage && <p className="text-red-500 text-sm">{errormessage}</p>}

            {/* Register Button */}
            <button
              type="submit"
              className="w-full bg-primary text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary/90 transition duration-300"
            >
              Sign Up
            </button>

            {/* Login Link */}
            <div className="text-center pt-4 border-t border-gray-200">
              <span className="text-sm text-gray-600">
                Already have an account?{' '}
                <Link to="/login" className="text-primary hover:text-secondary font-semibold">
                  Sign in
                </Link>
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;