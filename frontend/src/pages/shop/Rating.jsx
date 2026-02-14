import { IoIosStar } from "react-icons/io";
import { FaRegStarHalfStroke } from "react-icons/fa6";

const Rating = ({ rating }) => {
  const ratingArray = [];
  for (let i = 1; i <= 5; i++) {
    ratingArray.push(i <= rating ? true : false);
  }
  return (
    <div className="flex items-center mt-2 text-yellow-500">
      {ratingArray.map((rat,index) =>
        rat ? <IoIosStar key={index} /> : < FaRegStarHalfStroke key={index}  />,
      )}
      <span className="text-gray-600 text-sm ml-2">({rating})</span>
    </div>
  );
};

export default Rating;
