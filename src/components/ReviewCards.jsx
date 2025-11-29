import { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay } from "swiper/modules";
import ReviewCard from "./ReviewCard";

// Import Swiper styles
import "swiper/css";
import "swiper/css/pagination";

const ReviewCards = () => {
  const [reviews, setReviews] = useState([]);

  useEffect(() => {
    fetch("/studentsData.json")
      .then((res) => res.json())
      .then((data) => setReviews(data))
      .catch((err) => console.error("Error fetching reviews:", err));
  }, []);

  return (
    <section className="md:pt-18 py-3 md:pb-10 md:px-5 px-3 bg-linear-to-b from-purple-50 via-white to-purple-50 mt-6">
      <div className="md:px-4 px-2 text-center md:max-w-9/12 mx-auto">
        <h2 className="md:text-4xl md:font-extrabold text-2xl font-semibold text-gray-800 mb-3">
          Student Success Stories
        </h2>
        <p className="text-gray-500 mb-10 md:max-w-2xl mx-auto">
          Real feedback from learners who upgraded their creative & technical
          skills through our courses.
        </p>

        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          autoplay={{
            delay: 3500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            640: {
              slidesPerView: 2,
            },
            768: {
              slidesPerView: 3,
            },
            1024: {
              slidesPerView: 3,
            },
          }}
          modules={[Pagination, Autoplay]}
          className="mySwiper"
        >
          <div className="md:py-5">
            {reviews.map((review) => (
              <SwiperSlide key={review.id}>
                <ReviewCard review={review} />
              </SwiperSlide>
            ))}
          </div>
        </Swiper>
      </div>
    </section>
  );
};

export default ReviewCards;
