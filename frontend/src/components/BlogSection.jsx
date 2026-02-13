import React from "react";
import { HiOutlineCalendar, HiOutlineArrowRight } from "react-icons/hi";

const BlogSection = () => {
  const blogPosts = [
    {   
      id: 1,
      category: "Timeless Elegance",
      title: "Mastering the Art of Capsule Wardrobes",
      date: "12th August 2022",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      color: "primary"
    },
    {
      id: 2,
      category: "Summer Breeze",
      title: "Unveiling the Hottest Beachwear Trends",
      date: "18th January 2023",
      image: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      color: "secondary"
    },
    {
      id: 3,
      category: "Power Dressing",
      title: "Navigating the World of Women's Tailoring",
      date: "5th January 2025",
      image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      color: "primary"
    },
    {
      id: 4,
      category: "Power Dressing",
      title: "Navigating the World of Women's Tailoring",
      date: "5th January 2025",
      image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80",
      color: "secondary"
    }
  ];

  return (
    <section className="py-12 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-2xl lg:text-3xl font-bold text-gray-900 mb-2">
            Latest From <span className="text-primary">Blog</span>
          </h2>
          <p className="text-sm text-gray-600 max-w-2xl mx-auto">
            Elevate your wardrobe with our freshest style tips, trends, and inspiration on our blog.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {blogPosts.map((post) => (
            <div key={post.id} className="group cursor-pointer">
              <div className="relative h-40 rounded-lg overflow-hidden mb-2">
                <img 
                  src={post.image} 
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <span className={`absolute top-4 left-4 px-3 py-1 rounded-full text-xs font-semibold text-white
                  ${post.color === 'primary' ? 'bg-primary' : 'bg-secondary'}`}>
                  {post.category}
                </span>
              </div>
              <div className="flex items-center text-xs text-gray-500 mb-1">
                <HiOutlineCalendar className="h-3 w-3 mr-1" />
                <span className="line-clamp-1">{post.date}</span>
              </div>
              <h3 className="text-sm font-bold text-gray-900 mb-2 line-clamp-2 group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              <button className="inline-flex items-center space-x-1 text-primary font-medium text-xs group/btn">
                <span>Read More</span>
                <HiOutlineArrowRight className="h-3 w-3 group-hover/btn:translate-x-1 transition-transform" />
              </button>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default BlogSection;