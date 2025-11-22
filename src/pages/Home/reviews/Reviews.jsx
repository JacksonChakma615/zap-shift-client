import React from "react";
import { use } from "react";
import { Autoplay, EffectCoverflow, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import RevewsCard from "./RevewsCard";

const Reviews = ({ reviewsPromises }) => {
  const reviews = use(reviewsPromises);
  console.log(reviews);
  return (
    <div className="my-24">
      <div className="text-center mb-25">
        <h3 className="text-3xl text-accent font-bold my-8"></h3>
        <p>
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Accusamus
          quisquam blanditiis ipsa sed placeat non illo corrupti sunt
          consectetur. In, debitis repellat! Non, asperiores dolores quae
          dolorem incidunt quisquam doloremque!
        </p>
      </div>

      <Swiper
        effect={"coverflow"}

        loop={true}
        grabCursor={true}
        centeredSlides={true}
        slidesPerView={3}
        coverflowEffect={{
          rotate: 30,
          stretch: '50%',
          depth: 200,
          modifier: 1,
          scale:0.75,
          slideShadows: true,
        }}

            //  modules={[Autoplay]}
      autoplay={{
        delay: 2000,
        disableOnInteraction: false,
      }}
        pagination={true}
        modules={[EffectCoverflow, Pagination , Autoplay]}
        className="mySwiper">
        {/* repet korle ay rokom hobe  */}
        {reviews.map((reviews) => (
          <SwiperSlide key={reviews.id}>
            <RevewsCard reviews={reviews}></RevewsCard>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default Reviews;
