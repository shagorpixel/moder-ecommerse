import React, { useState } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import { HiOutlineSearch } from "react-icons/hi";
import { HiOutlineShoppingCart } from "react-icons/hi";
import { HiOutlineUser } from "react-icons/hi";
import { useDispatch, useSelector } from "react-redux";
import { useLogOutUserMutation } from "../redux/Feater/auth/authApi";
import { removeUserFromLocalStorage } from "../redux/Feater/auth/authSlice";
import CartSideber from "./CartSideber";

const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { user } = useSelector((state) => state.auth);
  const [isUserDropdownOpen, setIsUserDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const [logOutUser] = useLogOutUserMutation();
  const dispatch = useDispatch();
  const handleLogout = async ()=>{
    try{
      const response = await logOutUser().unwrap();
      if(response.success){
        dispatch(removeUserFromLocalStorage());
        navigate("/");
        alert(response.message);
        setIsUserDropdownOpen(false);
      }
    }catch(error){
      alert(error.message || "Logout failed. Please try again.");
    }
  }
  const [isCartSideberOpen,setIsCartSideberOpen] = useState(false);
  const toggleisUserDropdown = () => {
    setIsUserDropdownOpen(prev=>!prev);
  };
  // cart Products Selector
  const {products} = useSelector(state=>state.cart);
  
  const userDropdownMenus = [
    { label: "Dashboard", path: "/dashboard" },
    { label: "Profile", path: "/dashboard/profile" },
    { label: "Payments", path: "/dashboard/payments" },
    { label: "Orders", path: "/dashboard/orders" },
  ];
  const adminDropdownMenus = [
    { label: "Dashboard", path: "/dashboard/admin" },
    { label: "Manage Items", path: "/dashboard/manage-products" },
    { label: "All Orders", path: "/dashboard/manage-orders" },
    { label: "Add Product", path: "/dashboard/add-product" },
  ];

  // role based dropdown menu
  const userDrowpdown =
    user?.role === "admin" ? [...adminDropdownMenus] : [...userDropdownMenus];
  const handleSearch = (e) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery);
    // Add your search logic here
  };

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "Shop", href: "/shop" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <>
    {isCartSideberOpen &&
    <CartSideber setIsCartSideberOpen={setIsCartSideberOpen} />
    }
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo and Mobile Menu Toggle */}
          <div className="flex items-center">
            {/* Hamburger Icon (Mobile) */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none"
            >
              {isMobileMenuOpen ? (
                <HiOutlineX className="h-6 w-6" />
              ) : (
                <HiOutlineMenu className="h-6 w-6" />
              )}
            </button>
            {/* Brand Logo */}
            <div className="flex-shrink-0 ml-2 lg:ml-0">
              <Link to="/" className="text-2xl font-bold text-gray-800">
                Alltime<span className="text-primary">Bazar</span>
              </Link>
            </div>
          </div>

          {/* Desktop Navigation Links (Center) */}
          <div className="hidden lg:flex lg:space-x-8">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.href}
                className={({ isActive }) =>
                  isActive
                    ? "text-primary border-b-2 border-primary px-3 py-2 text-sm font-medium transition-colors"
                    : "text-gray-700 hover:text-primary px-3 py-2 text-sm font-medium transition-colors"
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* Desktop Search Bar */}
          <div className="hidden md:flex flex-1 max-w-lg mx-4 lg:mx-8">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search products..."
                  className="w-full px-4 py-2 pl-10 pr-12 text-sm text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                />
                <HiOutlineSearch className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
                <button
                  type="submit"
                  className="absolute right-2 top-1.5 px-2 py-1 bg-primary text-white text-xs font-medium rounded-md hover:bg-primary/80 transition"
                >
                  Go
                </button>
              </div>
            </form>
          </div>

          {/* Icons: Cart and User */}
          <div className="flex items-center space-x-4 relative">
            {/* Cart Icon */}
            <button onClick={()=>setIsCartSideberOpen(true)} className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full relative cursor-pointer">
              <HiOutlineShoppingCart className="h-5 w-5" />
              <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/2 bg-red-500 rounded-full">
                {products.length}
              </span>
            </button>

            {/* User Icon and Dropdown */}
            <div className="relative">
              {/* User Icon (hidden on smallest) */}
              {user ? (
                user.profileImage ? (
                  <img
                  onClick={toggleisUserDropdown}
                    src={user.profileImage}
                    alt="Profile"
                    className="h-8 w-8 rounded-full object-cover cursor-pointer"
                  />
                ) : (
                  <img onClick={toggleisUserDropdown}
                    src="https://media.istockphoto.com/id/2171382633/vector/user-profile-icon-anonymous-person-symbol-blank-avatar-graphic-vector-illustration.jpg?s=612x612&w=0&k=20&c=ZwOF6NfOR0zhYC44xOX06ryIPAUhDvAajrPsaZ6v1-w="
                    alt="Profile"
                    className="h-8 w-8 rounded-full object-cover cursor-pointer"
                  />
                )
              ) : (
                <Link
                  to="/login"
                  className="p-2 text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-full hidden sm:block"
                >
                  <HiOutlineUser className="h-5 w-5" />
                </Link>
              )}

              {/* Dropdown Menu */}
              {isUserDropdownOpen && (
                <ul className="absolute right-0 top-full mt-2 w-56 bg-white border border-gray-200 rounded-lg shadow-2xl overflow-hidden z-50">
                  {userDrowpdown.map((menu) => (
                    <li key={menu.label}>
                      <Link
                      onClick={()=>setIsMobileMenuOpen(false)}
                        to={menu.path}
                        className="block px-5 py-3 text-sm text-gray-700 hover:text-primary hover:bg-gray-50 transition-colors"
                      >
                        {menu.label}
                      </Link>
                    </li>
                  ))}
                 
                    <li onClick={handleLogout} className="block w-full px-5 py-3 text-sm text-gray-700 hover:text-primary hover:bg-gray-50 transition-colors cursor-pointer font-semibold">
                      Logout
                    </li>
                
                </ul>
              )}
            </div>
          </div>
          
        </div>

        {/* Mobile Search Bar (visible below md) */}
        <div className="md:hidden py-3 border-t border-gray-200">
          <form onSubmit={handleSearch} className="w-full">
            <div className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search products..."
                className="w-full px-4 py-2 pl-10 pr-12 text-sm text-gray-900 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <HiOutlineSearch className="absolute left-3 top-2.5 h-4 w-4 text-gray-400" />
              <button
                type="submit"
                className="absolute right-2 top-1.5 px-2 py-1 bg-primary text-white text-xs font-medium rounded-md hover:bg-primary/80 transition"
              >
                Go
              </button>
            </div>
          </form>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMobileMenuOpen && (
          <div className="lg:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1 border-t border-gray-200">
              {navLinks.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.href}
                  className={({ isActive }) =>
                    isActive
                      ? "block px-3 py-2 rounded-md text-base font-medium text-primary bg-gray-50"
                      : "block px-3 py-2 rounded-md text-base font-medium text-gray-700 hover:text-primary hover:bg-gray-50"
                  }
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </NavLink>
              ))}
            </div>
          </div>
        )}
        
      </div>
    </nav>
    </>
  );
};

export default Navbar;
