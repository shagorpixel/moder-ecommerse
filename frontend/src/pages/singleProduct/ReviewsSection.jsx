import Rating from "../shop/Rating";

const ReviewsSection = ({ reviews }) => {
  return (
    <section className="py-16 px-4 bg-gray-50">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl font-bold text-center mb-6 text-gray-900">
          What Our Customers Say
        </h2>

        <div className="grid grid-cols-1 gap-8">
          {/* Review 1 */}
          {reviews.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
            >
              <div className="flex items-center mb-4">
                <img
                 src={item.user.image?item.user.image : "https://aui.atlassian.com/aui/9.0/docs/images/avatar-person.svg"}
                  alt={item.user.name}
                  className="w-12 h-12 rounded-full mr-4"
                />
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {item.user.name}
                  </h3>
                  <Rating rating={item.rating} />
                </div>
              </div>
              <p className="text-gray-600 mb-3">{item.comment}</p>
              <span className="text-sm text-gray-400">{new Date(item.createdAt).toLocaleDateString()}</span>
            </div>
          ))}
        </div>
        <form action=""></form>
      </div>
    </section>
  );
};

export default ReviewsSection;
