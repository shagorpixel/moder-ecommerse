import { useState } from "react";
import { FaRegStar, FaStar } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { useCreateReviewMutation } from "../../redux/Feater/reviews/reviewApi";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";


const PostReview = ({ closereviewPopup, product,refetch}) => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState("");
  const [createReview] = useCreateReviewMutation();
  const user = useSelector(state=>state.auth.user);
  const navigate = useNavigate();
  
  const submitHandle = async (e) => {
    e.preventDefault();
    if(!user){
        alert("Login Please")
        navigate('/login')
    }
    try {
      const response = await createReview({
        rating,
        comment,
        product,
      }).unwrap();
      if(response.success){
        alert(response.message);
      }else{
        alert(response.message);
      }
      closereviewPopup();
      refetch()
    } catch (error) {
      alert(error.message);
    }
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      {/* Popup Container */}
      <form
        onSubmit={submitHandle}
        className="bg-white rounded-2xl max-w-md w-full p-6 relative shadow-2xl"
      >
        {/* Close Button (X) */}
        <button
          onClick={closereviewPopup}
          className="absolute text-2xl right-4 top-4 text-gray-400 hover:text-gray-600 cursor-pointer"
        >
          <IoClose />
        </button>

        {/* Star Rating Section - Using Emoji Stars */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-3 text-center">
            Rate Your Experience
          </label>
          <div className="flex justify-center gap-3 text-4xl">
            {[1, 2, 3, 4, 5].map((item) =>
              item <= rating ? (
                <FaStar
                  key={item}
                  onClick={() => setRating(item)}
                  className="text-yellow-500 cursor-pointer"
                />
              ) : (
                <FaRegStar
                  key={item}
                  onClick={() => setRating(item)}
                  className="text-yellow-500 cursor-pointer"
                />
              ),
            )}
          </div>
        </div>

        {/* Review Textarea */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Review
          </label>
          <textarea
            onChange={(e) => setComment(e.target.value)}
            rows="5"
            placeholder="Tell us what you think about this product..."
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none"
            defaultValue=""
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 rounded-lg transition duration-200 ease-in-out transform hover:scale-[1.02]"
        >
          Submit Review
        </button>
      </form>
    </div>
  );
};

export default PostReview;
