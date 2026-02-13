import React from "react";
import { HiOutlineArrowLeft, HiOutlineHome } from "react-icons/hi";
import { useNavigate } from "react-router-dom";
import Navbar from "./Navber";

const ErrorePage = ({ errorCode = "404", message = "Page Not Found", description = "Sorry, the page you are looking for doesn't exist or has been moved." }) => {
  const navigate = useNavigate();

  return (
    <>
     <Navbar />
    <section className="relative min-h-screen flex items-center justify-center px-4 py-16 overflow-hidden">
       
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-r from-primary/5 to-secondary/5 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 max-w-2xl w-full">
        <div className="text-center">
       
          {/* Error Code */}
          <div className="mb-6">
            <h1 className="text-7xl lg:text-8xl font-black bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
              {errorCode}
            </h1>
            <div className="h-1 w-24 bg-gradient-to-r from-primary to-secondary mx-auto rounded-full"></div>
          </div>

          {/* Error Message */}
          <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-4">
            {message}
          </h2>

          {/* Error Description */}
          <p className="text-lg text-gray-600 mb-8 max-w-xl mx-auto leading-relaxed">
            {description}
          </p>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center space-x-2 px-8 py-3 rounded-lg bg-gray-200 text-gray-900 font-semibold hover:bg-gray-300 transition-all duration-300 group"
            >
              <HiOutlineArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
              <span>Go Back</span>
            </button>

            <button
              onClick={() => navigate("/")}
              className="inline-flex items-center space-x-2 px-8 py-3 rounded-lg bg-gradient-to-r from-primary to-secondary text-white font-semibold hover:shadow-lg shadow-primary/30 transition-all duration-300 group"
            >
              <HiOutlineHome className="h-5 w-5" />
              <span>Back to Home</span>
            </button>
          </div>

        </div>
      </div>
    </section>
    </>
  );
};

export default ErrorePage;
