import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import click from '../../assets/images/pay.png'
import pay from '../../assets/images/safe.png'
import good from '../../assets/images/good.png'
import delivery from '../../assets/images/deliver.png'
import routine from '../../assets/images/routine.png'
import bonuses from '../../assets/images/bonuses.png'
import chat from '../../assets/images/chat.png'


const Advantages = () => {
    return (
        <div className='py-10 px-4'>
            <h3 className='text-2xl text-center pb-10 px-2'>Lovess - ի Առավելությունները</h3>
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
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-100'>
                        <img src={click} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Պատվերներ մեկ հպումով</h4>
                        <p className='text-[13px] text-gray-500'>Դուք ընտրում եք ծառայությունը, հաստատում մանրամասները և վայելում ձեր ազատ ժամանակը, մինչ մենք հոգ ենք տանում մնացածի համար:</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-100'>
                        <img src={good} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Հմուտ Մասնագետներ</h4>
                        <p className='text-[13px] text-gray-500'>Ընտրելով Lovess հարթակը՝ դուք հայտնվում եք ապահով ձեռքերում, քանի որ մեզ մոտ յուրաքանչյուր մասնագետ անցնում է պարտադիր ստուգում։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-100'>
                        <img src={pay} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Անվտանգ վճարումներ</h4>
                        <p className='text-[13px] text-gray-500'>Հավելվածի ներսում վճարումներ կատարելն անվտանգ է և հարմար։ Մեզ մոտ գները հասանելի են, իսկ միջնորդավճարները բացակայում են։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-100'>
                        <img src={chat} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize wrap-break-word w-full px-2'>Հաղորդակցություն</h4>
                        <p className='text-[13px] text-gray-500'>Ուղղակի հաղորդագրություն ուղարկեք կամ զանգահարեք աշխատողին հավելվածի միջոցով: Կապ հաստատեք նրա հետ՝ առանց:</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-100'>
                        <img src={routine} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Ճկուն գրաֆիկ</h4>
                        <p className='text-[13px] text-gray-500'>Lovess - ը միշտ բաց է։ Պատվեր գրանցեք այն ժամանակ, երբ ձեզ է հարմար։ Մեզ մոտ պատվեր կարող եք գրանցել անգամ նույն օրը։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-100'>
                        <img src={bonuses} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Բոնուսներ և միավորներ</h4>
                        <p className='text-[13px] text-gray-500'>Յուրաքանչյուր պատվերից դուք կստանաք միավորներ, որոնք կարող եք օգտագործել հետագա պատվերների համար։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-100'>
                        <img src={delivery} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Հետևեք պատվերին</h4>
                        <p className='text-[13px] text-gray-500'>Դուք ընտրում եք ծառայությունը, հաստատում մանրամասները և վայելում ձեր ազատ ժամանակը, մինչ մենք հոգ ենք տանում մնացածի համար:</p>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    )
}

export default Advantages