import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import connect from '../../assets/images/connect.png'
import works from '../../assets/images/works.png'
import rating from '../../assets/images/rating.png'
import graphic from '../../assets/images/graphic.png'
import increase from '../../assets/images/increase.png'
import coins from '../../assets/images/coins.png'
import onTime from '../../assets/images/on-time.png'


const WorkerAdvantages = () => {
    return (
        <div className='py-10'>
            <h3 className='text-2xl text-center pb-10 px-2'>Lovess-ի ձեզ անհրաժեշտ ծառայությունները օգտագործելու առավելությունները</h3>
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
                        <img src={connect} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Ուղիղ կապ պատվիրատուի հետ</h4>
                        <p className='text-[13px] text-gray-500'>Աշխատանքի մանրամասները ճշտելու համար լավագույն եղանակը շփումն է։ Մեր՝ ծառայություններ տրամադրողի հավելվածը, հնարավորություն է տալիս ուղիղ կապ հաստատել պատվիրատուների հետ՝ ավելի պարզ և հստակ արդյունքներ ստանալու համար։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-100'>
                        <img src={works} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Հազարավոր աշխատանքներ</h4>
                        <p className='text-[13px] text-gray-500'>Գտեք ձեզ մոտ աշխատանքներ՝ աշխատանքներ Երևանում, տարբեր մարզերում կամ քաղաքներում, որոնք համապատասխանում են ձեր հմտություններին։ Մեր հարթակը օգնում է ձեր աշխատանքային առօրյան հնարավորինս ճկուն դարձնել։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-100'>
                        <img src={rating} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Ստեղծեք բարձր վարկանիշ</h4>
                        <p className='text-[13px] text-gray-500'>Բարձր վարկանիշ ունենալը կարևոր է։ Այն մասնագետները, որոնք ունեն բարձր վարկանիշ դառնում են ավելի նախընտրելի պատվիրատուների կողմից։ Ստացեք դրական կարծիքներ և բարձր գնահատական գոհ պատվիրատուներից, ինչը ապագայում կարող է ձեզ օգնել ստանալու ավելի շատ պատվերներ։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-100'>
                        <img src={graphic} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize wrap-break-word w-full px-2'>Սահմանեք գնացուցակը և գրաֆիկը</h4>
                        <p className='text-[13px] text-gray-500'>Դուք եք որոշում, թե ինչքան եք վաստակելու և երբ։ Այս հարթակը ձեզ առաջարկում է աշխատանքներ, այլ ոչ պարտադրում։ Առաջադրանքները կարող եք ընդունել, երբ ձեր գրաֆիկը ձեզ թույլ է տալիս՝ մի քանի ժամով, թե ամբողջ օրը, որոշում եք դուք։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-100'>
                        <img src={increase} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Բարձրացրեք ձեր հեղինակությունը</h4>
                        <p className='text-[13px] text-gray-500'>Ամեն մի առաջադրանքի լավ կատարում բարձրացնում է ձեր հեղինակությունը։ Լավ մեկնաբանություններ ու կարծիքներ ունենալով՝ նոր հաճախորդների մոտ կստեղծեք վստահության զգացողություն։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-100'>
                        <img src={coins} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Ստացեք բոնուսներ և միավորներ</h4>
                        <p className='text-[13px] text-gray-500'>Zoreli-ում ինչպես ծառայություն մատուցողները, այնպես էլ ծառայությունից օգտվողները ստանում են բոնուսներ։ Աշխատանքը կատարելու համար ստացեք բոնուսներ, նաև ստացեք միավորներ՝ ձեր ընկերներին հարթակ հրավիրելու համար։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-100'>
                        <img src={onTime} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Ստացեք ապահով վճարումներ առանց ուշացումների</h4>
                        <p className='text-[13px] text-gray-500'>L:ovess-ում բոլոր աշխատանքները վճարվում են հավելվածի ներսում և ժամանակին։ Դուք կարող եք կենտրոնանալ ձեր աշխատանքի վրա, իսկ մենք կհոգանք մնացածի մասին։</p>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    )
}

export default WorkerAdvantages