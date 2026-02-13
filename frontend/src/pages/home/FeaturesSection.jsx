import { BiSupport } from "react-icons/bi";

import { HiOutlineTruck, HiOutlineRefresh } from "react-icons/hi";

const FeaturesSection = () => {
  const services = [
    {
      id: 1,
      title: "Free Delivery",
      description: "Offers convenience and the ability to shop from anywhere, anytime.",
      icon: <HiOutlineTruck className="h-8 w-8" />,
      color: "primary"
    },
    {
      id: 2,
      title: "100% Money Back Guaranty",
      description: "E-commerce have a review system where customers can share feedback.",
      icon: <HiOutlineRefresh className="h-8 w-8" />,
      color: "secondary"
    },
    {
      id: 3,
      title: "Strong Support",
      description: "Offer customer support services to assist customers with queries and issues.",
      icon: <BiSupport className="h-8 w-8" />,
      color: "primary"
    }
  ];

  return (
    <section className="py-16 px-4 sm:px-6 lg:px-8 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-xl p-8 shadow-md hover:shadow-xl transition-shadow duration-300 border border-gray-100"
            >
              <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${
                service.color === 'primary' ? 'bg-primary/10 text-primary' : 'bg-secondary/10 text-secondary'
              } mb-6`}>
                {service.icon}
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {service.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;