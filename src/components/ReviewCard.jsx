import profileIcon from "../assets/profile icon.png";

const ReviewCard = ({ review }) => {
  const { studentImage, studentName, studentRole, reviewText } = review;

  return (
    <div className="bg-[#ffffff] px-4 py-5 shadow-xl rounded-md border-2 border-transparent hover:border-[#39ff14] hover:shadow-lg transition-all duration-300">
      <p className="text-[#666] text-sm leading-relaxed italic mb-5 line-clamp-3">
        “{reviewText}”
      </p>

      <div className="flex items-center gap-2">
        <div className="w-16 h-16 rounded-full overflow-hidden">
          <img
            src={studentImage || profileIcon}
            alt={studentName}
            className="w-full h-full object-cover"
          />
        </div>
        <div className="text-left">
          <h2 className="text-[#3b3b3b] font-semibold">{studentName}</h2>
          <span className="text-[#a3a3a3] text-sm">{studentRole}</span>
        </div>
      </div>
    </div>
  );
};

export default ReviewCard;
