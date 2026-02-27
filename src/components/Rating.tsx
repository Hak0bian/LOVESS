import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import { GoStarFill } from "react-icons/go";
import { GoStar } from "react-icons/go";
import rating1 from "../assets/images/rating1.png"
import rating2 from "../assets/images/rating2.png"
import rating3 from "../assets/images/rating3.png"
import rating4 from "../assets/images/rating4.png"
import rating5 from "../assets/images/rating5.png"
import rating6 from "../assets/images/rating6.png"


const Rating = () => {
    return (
        <div className="bg- px-4 pb-10">
            <h3 className='text-2xl text-center px-2 py-10 capitalize'>Կարծիքներ ու գնահատականներ</h3>

            <Swiper
                modules={[Autoplay]}
                pagination={{ clickable: true }}
                slidesPerView={1}
                slidesPerGroup={1}
                spaceBetween={12}
                loop={true}
                autoplay={{ delay: 1500, disableOnInteraction: false }}
                breakpoints={{
                    640: { slidesPerView: 3 },
                    1024: { slidesPerView: 4, spaceBetween: 24, pagination: false },
                }}
            >
                <SwiperSlide >
                    <div className='bg-white px-4 py-5 rounded-2xl flex flex-col min-h-80'>
                        <div className='flex items-center gap-2 pb-5'>
                            <img src={rating1} className='w-15 h-15 rounded-full' />
                            <div className='text-start'>
                                <p className='font-semibold'>Michael</p>
                                <p className='text-sm text-gray-500'>Car Service Specialist</p>
                            </div>
                        </div>
                        <div>
                            <p className='text-sm text-gray-700'>«Ավտոսպասարկման ոլորտում աշխատում եմ արդեն 10+ տարի։ Ինձ համար կարևոր է, որ հաճախորդը ստանա որակյալ և արագ սպասարկում։ Միշտ փորձում եմ լուծումներ առաջարկել, որոնք երկարաժամկետ են և վստահելի։»</p>
                        </div>
                        <div className='flex gap-1 text-[20px] text-[#FFC83D] pt-4'>
                            <GoStarFill />
                            <GoStarFill />
                            <GoStarFill />
                            <GoStarFill />
                            <GoStar />
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 rounded-2xl flex flex-col min-h-80'>
                        <div className='flex items-center gap-2 pb-5'>
                            <img src={rating2} className='w-15 h-15 rounded-full' />
                            <div className='text-start'>
                                <p className='font-semibold'>Anna</p>
                                <p className='text-sm text-gray-500'>Customer Support & Service Manager</p>
                            </div>
                        </div>
                        <div>
                            <p className='text-sm text-gray-700'>«Լավ սպասարկումը սկսվում է ճիշտ հաղորդակցությունից։ Ես համոզվում եմ, որ հաճախորդները միշտ տեղեկացված են և իրենց հարմարավետ են զգում։ Ինձ համար ամենակարևորը վստահությունն ու երկարաժամկետ համագործակցությունն է։»</p>
                        </div>
                        <div className='flex gap-1 text-[20px] text-[#FFC83D] pt-4'>
                            <GoStarFill />
                            <GoStarFill />
                            <GoStarFill />
                            <GoStarFill />
                            <GoStarFill />
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 rounded-2xl flex flex-col min-h-80'>
                        <div className='flex items-center gap-2 pb-5'>
                            <img src={rating3} className='w-15 h-15 rounded-full' />
                            <div className='text-start'>
                                <p className='font-semibold'>Robert</p>
                                <p className='text-sm text-gray-500'>Senior Technician</p>
                            </div>
                        </div>
                        <div>
                            <p className='text-sm text-gray-700'>«Մասնագիտացած եմ տեխնիկական սպասարկման և վերանորոգման մեջ։ Իմ նպատակն է առաջարկել գործնական լուծումներ, որոնք իրական արդյունք են տալիս։ Յուրաքանչյուր աշխատանքին մոտենում եմ պատասխանատվությամբ և մանրակրկիտ ուշադրությամբ։»</p>
                        </div>
                        <div className='flex gap-1 text-[20px] text-[#FFC83D] pt-4'>
                            <GoStarFill />
                            <GoStarFill />
                            <GoStarFill />
                            <GoStarFill />
                            <GoStar />
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 rounded-2xl flex flex-col min-h-80'>
                        <div className='flex items-center gap-2 pb-5'>
                            <img src={rating4} className='w-15 h-15 rounded-full' />
                            <div className='text-start'>
                                <p className='font-semibold'>Sophia</p>
                                <p className='text-sm text-gray-500'>Marketing & Client Engagement</p>
                            </div>
                        </div>
                        <div>
                            <p className='text-sm text-gray-700'>«Հաճախորդներին ճիշտ ծառայությունների հետ կապելը իմ գործն է։ Ես կենտրոնանում եմ հաճախորդի կարիքները հասկանալու և արժեքավոր լուծումներ առաջարկելու վրա։ Լավ սպասարկումը սկսվում է ճիշտ մոտեցումից։»</p>
                        </div>
                        <div className='flex gap-1 text-[20px] text-[#FFC83D] pt-4'>
                            <GoStarFill />
                            <GoStarFill />
                            <GoStarFill />
                            <GoStarFill />
                            <GoStarFill />
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 rounded-2xl flex flex-col min-h-80'>
                        <div className='flex items-center gap-2 pb-5'>
                            <img src={rating5} className='w-15 h-15 rounded-full' />
                            <div className='text-start'>
                                <p className='font-semibold'>David</p>
                                <p className='text-sm text-gray-500'>Project & Service Coordinator</p>
                            </div>
                        </div>
                        <div>
                            <p className='text-sm text-gray-700'>«Օգնում եմ ծառայությունները կազմակերպել այնպես, որ ամեն ինչ ընթանա սահուն և արդյունավետ։ Իմ փորձը թույլ է տալիս օպտիմալացնել գործընթացները և ապահովել հաճախորդների գոհունակությունը։»</p>
                        </div>
                        <div className='flex gap-1 text-[20px] text-[#FFC83D] pt-4'>
                            <GoStarFill />
                            <GoStarFill />
                            <GoStarFill />
                            <GoStarFill />
                            <GoStar />
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 rounded-2xl flex flex-col min-h-80'>
                        <div className='flex items-center gap-2 pb-5'>
                            <img src={rating6} className='w-15 h-15 rounded-full' />
                            <div className='text-start'>
                                <p className='font-semibold'>Elena</p>
                                <p className='text-sm text-gray-500'>Client Experience Specialist</p>
                            </div>
                        </div>
                        <div>
                            <p className='text-sm text-gray-700'>«Հաճախորդների կարծիքը կարևոր է զարգացման համար։ Ես համոզված եմ, որ յուրաքանչյուր արձագանք օգնում է բարելավել ծառայությունները։ Իմ նպատակն է ստեղծել դրական և հարմարավետ փորձ յուրաքանչյուր հաճախորդի համար։»</p>
                        </div>
                        <div className='flex gap-1 text-[20px] text-[#FFC83D] pt-4'>
                            <GoStarFill />
                            <GoStarFill />
                            <GoStarFill />
                            <GoStarFill />
                            <GoStarFill />
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    )
}

export default Rating