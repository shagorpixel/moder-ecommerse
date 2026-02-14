
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLoginUserMutation } from "../redux/Feater/auth/authApi";
import { useDispatch } from "react-redux";
import { setUser } from "../redux/Feater/auth/authSlice";
  const initialUserData = {
    email: "",
    password: ""
  }
const LoginPage = () => {
  const [data,setData] = useState(initialUserData);
  const [loginUser,{isLoading,error}] = useLoginUserMutation();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const changeHandler=(e)=>{
    setData(prev=>({...prev,[e.target.name]:e.target.value}))
  }
  
  const handleSubmit=async (e)=>{
    e.preventDefault();
    try{
      const response = await loginUser(data).unwrap();
      if(response.success){
        alert(response.message);
        setData(initialUserData);
        dispatch(setUser({user:response.data.user}));
        navigate("/");
      }
    }
    catch(error){
      alert(error.data.message || "Login failed. Please try again.");
    } 
  } 
 
  return (
    <div className="min-h-screen bg-white flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">
            Welcome Back
          </h2>
          <p className="text-gray-600">
            Sign in to your account
          </p>
        </div>

        {/* Login Form */}
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email */}
            <div>
              <input
                type="email"
                name="email"
                value={data.email}
                onChange={changeHandler}
                placeholder="you@example.com"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
              />
            </div>

            {/* Password */}
            <div>
              <input
                type="password"
                name="password"
                value={data.password}
                onChange={changeHandler}
                placeholder="••••••••"
                required
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition"
              />
            </div>

            {/* Login Button */}
            <button
              type="submit"
              className="w-full bg-primary text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary/90 transition duration-300"
            >
              Sign In
            </button>

            {/* Sign Up Link */}
            <div className="text-center pt-4 border-t border-gray-200">
              <span className="text-sm text-gray-600">
                New to ShopHub?{' '}
                <Link to="/register" className="text-primary hover:text-secondary">
                  Create an account
                </Link>
              </span>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;