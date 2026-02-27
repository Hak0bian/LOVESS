import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import daily from '../../../assets/images/daily.png'
import allHome from '../../../assets/images/all-home.jpg'
import dry from '../../../assets/images/dry.png'
import vapor from '../../../assets/images/vapor-clean.png'
import office from '../../../assets/images/office.png'
import garden from '../../../assets/images/garden.jpg'
import disinfection from '../../../assets/images/disinfection.jpg'


const CleaningServices = () => {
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
                        <img src={daily} className='rounded-2xl w-45 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Առօրյա մաքրություն</h4>
                        <p className='text-[13px] text-gray-500'>Այս ծառայությունը հիանալի է ամենօրյա գործերի համար, օրինակ՝ հատակի, կահույքի, լոգասենյակի մաքրում և այլն։ Այն հարմար է ամրագրել պարբերաբար, որպեսզի տունը միշտ մաքուր և թարմ տեսք ունենա։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-120'>
                        <img src={allHome} className='rounded-2xl w-45 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Ամբողջական մաքրում</h4>
                        <p className='text-[13px] text-gray-500'>Ամբողջական մաքրումը իրենից ենթադրում է տանը գտնվող ամեն ինչի մանրակրկիտ մաքրությունը, այսինքն՝ բոլոր սենյակները՝ դրանց հատակը, պատուհանները, լոգասենյակները՝ զուգարանակոնքերը, լվացարանը և այլն։ Այս ծառայությունը ավելի նպատակային է պատվիրել, երբ իսկապես կարիք կա տունը ամբողջությամբ մաքրելու։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-120'>
                        <img src={dry} className='rounded-2xl w-45 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Քիմմաքրում</h4>
                        <p className='text-[13px] text-gray-500'>Պատահում են այնպիսի հետքեր, որոնց դժվար է մաքրել սովորական մաքրման միջոցներով։ Այդ դեպքերում նախընտրելի է պատվիրել քիմմաքրման ծառայություն, որը կօգնի վերացնել նույնիսկ տարիներով գոյություն ունեցող հետքերը։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-120'>
                        <img src={vapor} className='rounded-2xl w-45 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Գոլորշով մաքրում</h4>
                        <p className='text-[13px] text-gray-500'>Գոլորշով մաքրումը կատարելապես վերացնում է բոլոր կեղտերը բազկաթոռներից, բազմոցներից, ինչպես նաև գորգերից։ Գոլոշին օգնում է վերացնել ոչ միայն կեղտերը, այլև տհաճ հոտը։ Փոքր երեխաներ կամ կենդանիներ ունեցող ընտանիքների համար հրաշալի տարբերակ է։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-120'>
                        <img src={office} className='rounded-2xl w-45 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Օֆիսային և կոմերցիոն տարածքների մաքրում</h4>
                        <p className='text-[13px] text-gray-500'>Մեր մաքրման ծառայությունները տրամադրվում են նաև օֆիսային և կոմերցիոն տարածքների համար։ Պետք է նշել օֆիսի գտնվելու վայրը, և ձեզ հարմար ժամը, իսկ մեր մաքրուհին կմոտենա ճիշտ ժամին։ Այս ծառայությունը նախընտրելի է թե՛ փոքր թե՛ մեծ օֆիսային և կոմերցիոն տարածքների համար։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-120'>
                        <img src={garden} className='rounded-2xl w-45 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Տան շրջակայքի մաքրում</h4>
                        <p className='text-[13px] text-gray-500'>Մինչև տան մաքրմանն անցնելը, երբեմն անհրաժեշտ է լինում մաքրել նաև մուտքը, աստիճանները, իսկ երբեմն էլ՝ այգին կամ դրսի տարածքը։ Մեր մասնագետները տրամադրում են այս ծառայությունը ինչպես առանձին, այնպես էլ այլ ծառայությունների հետ միասին։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-120'>
                        <img src={disinfection} className='rounded-2xl w-45 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Վնասատուների դեմ պայքար և ախտահանում</h4>
                        <p className='text-[13px] text-gray-500'>Այս ծառայության նպատակն է թե՛ տունը, թե՛ օֆիսային տարածքները մաքրել վնասատուներից և ախտահանել։ Իսկ հետագայում վնասատուներից զերծ մնալու համար մասնագետները կատարում են նաև ախտահանում՝ հատուկ լուծույթներով։</p>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    )
}

export default CleaningServices