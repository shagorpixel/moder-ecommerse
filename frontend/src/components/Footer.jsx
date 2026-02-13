import React from "react";
import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaPinterestP, 
  FaYoutube 
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Main Footer */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">
              Shop<span className="text-primary">Hub</span>
            </h2>
            <p className="text-gray-600 mb-4">
              Your premier destination for curated fashion and accessories.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-8 h-8 rounded-full bg-gray-200 hover:bg-primary text-gray-600 hover:text-white flex items-center justify-center transition-colors">
                <FaFacebookF className="h-4 w-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-200 hover:bg-secondary text-gray-600 hover:text-white flex items-center justify-center transition-colors">
                <FaTwitter className="h-4 w-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-200 hover:bg-primary text-gray-600 hover:text-white flex items-center justify-center transition-colors">
                <FaInstagram className="h-4 w-4" />
              </a>
              <a href="#" className="w-8 h-8 rounded-full bg-gray-200 hover:bg-secondary text-gray-600 hover:text-white flex items-center justify-center transition-colors">
                <FaPinterestP className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Categories */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-primary">Women's Clothing</a></li>
              <li><a href="#" className="text-gray-600 hover:text-primary">Men's Collection</a></li>
              <li><a href="#" className="text-gray-600 hover:text-primary">Accessories</a></li>
              <li><a href="#" className="text-gray-600 hover:text-primary">Footwear</a></li>
              <li><a href="#" className="text-gray-600 hover:text-primary">Beauty & Wellness</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li><a href="#" className="text-gray-600 hover:text-secondary">Contact Us</a></li>
              <li><a href="#" className="text-gray-600 hover:text-secondary">FAQs</a></li>
              <li><a href="#" className="text-gray-600 hover:text-secondary">Shipping & Delivery</a></li>
              <li><a href="#" className="text-gray-600 hover:text-secondary">Returns & Exchanges</a></li>
              <li><a href="#" className="text-gray-600 hover:text-secondary">Order Tracking</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Contact Us</h3>
            <ul className="space-y-2">
              <li className="text-gray-600">123 Fashion Avenue</li>
              <li className="text-gray-600">New York, NY 10001</li>
              <li className="text-gray-600">Email: support@shophub.com</li>
              <li className="text-gray-600">Phone: +1 (800) 123-4567</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-8 pt-6 border-t border-gray-200 flex flex-col md:flex-row items-center justify-between text-sm text-gray-500">
          <p>© {new Date().getFullYear()} ShopHub. All rights reserved.</p>
          <div className="flex space-x-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary">Privacy Policy</a>
            <a href="#" className="hover:text-secondary">Terms of Use</a>
            <a href="#" className="hover:text-primary">Cookie Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;