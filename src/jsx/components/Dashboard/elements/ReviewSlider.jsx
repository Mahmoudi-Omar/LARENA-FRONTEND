import { Swiper, SwiperSlide } from 'swiper/react';
import { IMAGES } from "../../../constant/theme";
import { Autoplay, Pagination, EffectFade } from 'swiper/modules';

const reviews = [
  {
    name: "Ethan Carter",
    avatar: IMAGES.smallavatar1,
    stars: 4,
    review:
      "Absolutely love this product! Great quality, fast shipping, and excellent customer service. It exceeded my expectations in every way. I’ll definitely be a repeat customer. Highly recommended to everyone!"
  },
  {
    name: "James Carter",
    avatar: IMAGES.smallavatar2,
    stars: 5,
    review:
      "Absolutely love this product! Great quality, fast shipping, and excellent customer service. It exceeded my expectations in every way. I’ll definitely be a repeat customer. Highly recommended to everyone!"
  },
  {
    name: "Daniel Rivera",
    avatar: IMAGES.smallavatar3,
    stars: 3,
    review:
      "Absolutely love this product! Great quality, fast shipping, and excellent customer service. It exceeded my expectations in every way. I’ll definitely be a repeat customer. Highly recommended to everyone!"
  },
  {
    name: "Robert Bennett",
    avatar: IMAGES.smallavatar4,
    stars: 2,
    review:
      "Absolutely love this product! Great quality, fast shipping, and excellent customer service. It exceeded my expectations in every way. I’ll definitely be a repeat customer. Highly recommended to everyone!"
  },
  {
    name: "Anthony Wallace",
    avatar: IMAGES.smallavatar5,
    stars: 5,
    review:
      "Absolutely love this product! Great quality, fast shipping, and excellent customer service. It exceeded my expectations in every way. I’ll definitely be a repeat customer. Highly recommended to everyone!"
  }
];

const ReviewSlider = () =>{
    return(
        <Swiper className="swiper swiper-reviews"
            effect = "fade"
            autoplay= {{
                delay: 3000,
            }}            
            pagination={{ 
                type : "fraction",
                clickable: true ,
                el: ".reviews-swiper-pagination"
            }}
            modules={[Pagination, Autoplay, EffectFade ]}
        >           
            {reviews.map((item, ind)=>(
                <SwiperSlide key={ind}>
                    <div className="card-reviews">
                        <div className="d-flex gap-2 align-items-center border-bottom pb-4 mb-4 border-light">
                            <img src={item.avatar} className="avatar avatar-xs rounded-circle" alt={item.name} />
                            <div className="clearfix">
                                <h6 className="fw-semibold mb-0">{item.name}</h6>
                                <div className="d-flex fs-sm">
                                    <i className="fa-solid fa-star text-warning" />
                                    <i className="fa-solid fa-star text-warning" />
                                    <i className="fa-solid fa-star text-warning" />
                                    <i className="fa-solid fa-star text-warning" />
                                    <i className="fa-solid fa-star text-warning" />
                                </div>
                            </div>
                        </div>
                        <p className="mb-0 text-gray-600">{item.review}</p>
                    </div>
                </SwiperSlide>
            ))}
        </Swiper>
    )
}
export default ReviewSlider;