import React from "react";
import Reviews from "./reviews";

const RevewsCard = ({reviews}) => {
    const {userName,review:testimonial, user_photoURL}= reviews 
  return (
    <div className="max-w-sm bg-gray-100 rounded-2xl p-6 shadow-sm">
      <div className="text-4xl text-teal-300 mb-4">&ldquo;</div>

      <p className="text-gray-700 mb-6 leading-relaxed">
       {testimonial}
      </p>

      <div className="border-t border-dashed border-teal-400 my-4"></div>

      <div className="flex items-center gap-4 mt-4">
        <div className="w-12 h-12 rounded-full bg-teal-800">
            <img src={user_photoURL}alt="" />
        </div>
        <div>
          <h3 className="text-lg font-semibold text-teal-800">{userName}</h3>
          <p className="text-gray-500 text-sm">Senior Product Designer</p>
        </div>
      </div>
    </div>
  );
};

export default RevewsCard;
