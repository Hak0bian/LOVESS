import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import edu1 from '../../../assets/images/edu1.jpg'
import edu2 from '../../../assets/images/edu2.jpg'
import edu3 from '../../../assets/images/edu3.jpg'


const EducationServices = () => {
    return (
        <div className='bg-[#E5DBFD] pt-12 pb-5'>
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
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-120'>
                        <img src={edu1} className='rounded-2xl w-45 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Նախադպրոցական ուսուցում տանը</h4>
                        <p className='text-[13px] text-gray-500'>Մինչև դպրոց հաճախելը ցանկալի է, որ երեխաները ունենան գիտելիքների որոշակի բազա՝ ամուր հիմք ստեղծելու համար։ Ուսուցումը տանը կազմակերպելը լավագույն տարբերակներից է, քանի որ տունը երեխաների համար ապահով վայր է, և նոր ոլորտի հետ ծանոթանալը նախընտրելի է սկսել հենց ապահով միջավայրում։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-120'>
                        <img src={edu2} className='rounded-2xl w-45 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Տարրական դասարանների դասապատրաստում տանը</h4>
                        <p className='text-[13px] text-gray-500'>Տարրական դասարանների գիտելիքները հիմք են հանդիսանում ավելի խորացված ուսուցման համար, այդ պատճառով էլ կարևոր է, որ ոչ մի անհասկանալի խնդիր չմնա։ Մեր մասնագետները մատչելի կերպով բացատրում են նույնիսկ ամենաբարդ մաթեմատիկական խնդիրները, և այս ամենը տանը՝ երեխաներին հաճելի պայմաններում։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-120'>
                        <img src={edu3} className='rounded-2xl w-45 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Լեզուների ուսուցում</h4>
                        <p className='text-[13px] text-gray-500'>Լեզուներ սովորելու համար տարիքային սահմանափակում չկա. երբեք էլ ուշ չէ նոր լեզու սովորելու համար։ Zoreli-ն առաջարկում է լեզուների ուսուցում տանը, որպեսզի կարիք չլինի աշխատանքից հետո այլ տեղ շտապելու կամ խցանումների միջով մի կերպ տեղ հասնելու։</p>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    )
}

export default EducationServices