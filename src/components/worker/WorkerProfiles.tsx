import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import { GoStarFill } from "react-icons/go";
import { MdWifiCalling3 } from "react-icons/md";
import { RiMessage2Fill } from "react-icons/ri";
import worker1 from "../../assets/images/rating1.png"
import worker2 from "../../assets/images/rating2.png"
import worker3 from "../../assets/images/rating3.png"
import worker4 from "../../assets/images/rating4.png"
import worker5 from "../../assets/images/rating5.png"
import worker6 from "../../assets/images/rating6.png"


const WorkerProfiles = () => {
    return (
        <div className='pb-10'>
            <h3 className='text-2xl text-center py-8'>Ի՞նչ տեսք ունի մասնագետի պրոֆիլը</h3>
            <p className='pb-3'>Մասնագետի պրոֆիլի էջում կարելի է տեսնել նրա լուսանկարը, անունը և մասնագիտությունը, որպեսզի հաճախորդը հասկանա, թե ում հետ է գործ ունենալու։ Ներքևում ցուցադրվում է գնահատականը (ռեյտինգը) և աշխատանքային փորձը, ինչը օգնում է գնահատել մասնագետի հուսալիությունն ու փորձառությունը։ Կա նաև կարճ բիո, որտեղ մասնագետը նկարագրում է իր մոտեցումը և աշխատանքային ուղղվածությունը, որպեսզի հաճախորդը պատկերացում կազմի ծառայության որակի մասին։</p>
            <p className='pb-5'>Կապ հաստատելու համար պրոֆիլում նախատեսված են «Call» և «Message» կոճակները։ «Call» կոճակը թույլ է տալիս անմիջապես զանգահարել մասնագետին, իսկ «Message»-ը՝ ուղարկել հաղորդագրություն և քննարկել ծառայության մանրամասները։ Այսպիսով, հաճախորդը կարող է արագ կապվել մասնագետի հետ և պատվիրել անհրաժեշտ ծառայությունը կամ ստանալ լրացուցիչ տեղեկատվություն։</p>
            <Swiper
                modules={[Autoplay]}
                pagination={{ clickable: true }}
                slidesPerView={1}
                slidesPerGroup={1}
                spaceBetween={12}
                loop={true}
                autoplay={{ delay: 2000, disableOnInteraction: false }}
                breakpoints={{
                    640: { slidesPerView: 3 },
                    1024: { slidesPerView: 4, spaceBetween: 24, pagination: false },
                }}
            >

                <SwiperSlide>
                    <div className='bg-white px-4 py-10 rounded-2xl flex flex-col min-h-120 items-center gap-2'>
                        <img src={worker1} className='w-40 rounded-full self-center' />
                        <div className='text-center'>
                            <h4 className='font-semibold'>Միքայել Սարդարյան</h4>
                            <p>Ավտոսպասարկման մասնագետ</p>
                        </div>

                        <div className='flex'>
                            <div className='flex items-center gap-1 pr-3 border-r border-gray-500 font-semibold'>
                                <GoStarFill className='text-[#FFC83D] text-[16px]' />
                                <p>4.9</p>
                            </div>
                            <div className='pl-3'>
                                <p><span className='font-semibold'>10+</span> տարի</p>
                            </div>
                        </div>
                        <p className='text-xs text-gray-700'>Ավտոսպասարկման ոլորտում աշխատում եմ ավելի քան 10 տարի։ Իմ նպատակն է ապահովել որակյալ և հուսալի սպասարկում: Մոտենում եմ յուրաքանչյուր աշխատանքին պատասխանատվությամբ և մանրակրկիտ ուշադրությամբ։</p>

                        <div className='flex gap-3 w-full px-4 pt-3'>
                            <button className='w-full h-9 rounded-full bg-[#502E90] text-white flex gap-2 items-center justify-center font-semibold'>
                                <MdWifiCalling3 size={18} />
                                Call
                            </button>
                            <button className='w-full h-9 flex gap-2 items-center justify-center border border-[#502E90] text-[#502E90] rounded-full font-semibold'>
                                <RiMessage2Fill size={18} />
                                Message
                            </button>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className='bg-white px-4 py-10 rounded-2xl flex flex-col min-h-120 items-center gap-2'>
                        <img src={worker2} className='w-40 rounded-full self-center' />
                        <div className='text-center'>
                            <h4 className='font-semibold'>Աննա Միքայելյան</h4>
                            <p>Հաճախորդների սպասարկման մասնագետ</p>
                        </div>

                        <div className='flex'>
                            <div className='flex items-center gap-1 pr-3 border-r border-gray-500 font-semibold'>
                                <GoStarFill className='text-[#FFC83D] text-[16px]' />
                                <p>4.9</p>
                            </div>
                            <div className='pl-3'>
                                <p><span className='font-semibold'>7+</span> տարի</p>
                            </div>
                        </div>
                        <p className='text-xs text-gray-700'>Լավ սպասարկումը սկսվում է ճիշտ հաղորդակցությունից։ Ես գնահատում եմ երկարաժամկետ համագործակցությունը և միշտ փորձում եմ ապահովել դրական փորձ յուրաքանչյուր փոխգործակցության ընթացքում։</p>

                        <div className='flex gap-3 w-full px-4 pt-3'>
                            <button className='w-full h-9 rounded-full bg-[#502E90] text-white flex gap-2 items-center justify-center font-semibold'>
                                <MdWifiCalling3 size={18} />
                                Call
                            </button>
                            <button className='w-full h-9 flex gap-2 items-center justify-center border border-[#502E90] text-[#502E90] rounded-full font-semibold'>
                                <RiMessage2Fill size={18} />
                                Message
                            </button>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className='bg-white px-4 py-10 rounded-2xl flex flex-col min-h-120 items-center gap-2'>
                        <img src={worker3} className='w-40 rounded-full self-center' />
                        <div className='text-center'>
                            <h4 className='font-semibold'>Ռոբերտ Հովհաննիսյան</h4>
                            <p>Տեխնիկական մասնագետ</p>
                        </div>

                        <div className='flex'>
                            <div className='flex items-center gap-1 pr-3 border-r border-gray-500 font-semibold'>
                                <GoStarFill className='text-[#FFC83D] text-[16px]' />
                                <p>4.9</p>
                            </div>
                            <div className='pl-3'>
                                <p><span className='font-semibold'>8+</span> տարի</p>
                            </div>
                        </div>
                        <p className='text-xs text-gray-700'>Մասնագիտացած եմ տեխնիկական սպասարկման և վերանորոգման ոլորտում։ Իմ մոտեցումը հիմնված է գործնական և երկարաժամկետ լուծումների վրա։ Յուրաքանչյուր աշխատանքին մոտենում եմ պատասխանատվությամբ՝ ապահովելով բարձր որակ և վստահելի արդյունք։</p>

                        <div className='flex gap-3 w-full px-4 pt-3'>
                            <button className='w-full h-9 rounded-full bg-[#502E90] text-white flex gap-2 items-center justify-center font-semibold'>
                                <MdWifiCalling3 size={18} />
                                Call
                            </button>
                            <button className='w-full h-9 flex gap-2 items-center justify-center border border-[#502E90] text-[#502E90] rounded-full font-semibold'>
                                <RiMessage2Fill size={18} />
                                Message
                            </button>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className='bg-white px-4 py-10 rounded-2xl flex flex-col min-h-120 items-center gap-2'>
                        <img src={worker4} className='w-40 rounded-full self-center' />
                        <div className='text-center'>
                            <h4 className='font-semibold'>Սոնա Անդրեասյան</h4>
                            <p>Մարքեթինգի մասնագետ</p>
                        </div>

                        <div className='flex'>
                            <div className='flex items-center gap-1 pr-3 border-r border-gray-500 font-semibold'>
                                <GoStarFill className='text-[#FFC83D] text-[16px]' />
                                <p>4.9</p>
                            </div>
                            <div className='pl-3'>
                                <p><span className='font-semibold'>14+</span> տարի</p>
                            </div>
                        </div>
                        <p className='text-xs text-gray-700'>Մարքեթինգը մարդկանց ճիշտ լուծումների հետ կապելու արվեստ է։ Ես կենտրոնանում եմ հաճախորդի կարիքները հասկանալու և արժեքավոր առաջարկներ ստեղծելու վրա։ Իմ նպատակն է ապահովել արդյունավետ հաղորդակցություն։</p>

                        <div className='flex gap-3 w-full px-4 pt-3'>
                            <button className='w-full h-9 rounded-full bg-[#502E90] text-white flex gap-2 items-center justify-center font-semibold'>
                                <MdWifiCalling3 size={18} />
                                Call
                            </button>
                            <button className='w-full h-9 flex gap-2 items-center justify-center border border-[#502E90] text-[#502E90] rounded-full font-semibold'>
                                <RiMessage2Fill size={18} />
                                Message
                            </button>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className='bg-white px-4 py-10 rounded-2xl flex flex-col min-h-120 items-center gap-2'>
                        <img src={worker5} className='w-40 rounded-full self-center' />
                        <div className='text-center'>
                            <h4 className='font-semibold'>Դավիթ Մարտիրոսյան</h4>
                            <p>Ծրագրերի համակարգող</p>
                        </div>

                        <div className='flex'>
                            <div className='flex items-center gap-1 pr-3 border-r border-gray-500 font-semibold'>
                                <GoStarFill className='text-[#FFC83D] text-[16px]' />
                                <p>4.9</p>
                            </div>
                            <div className='pl-3'>
                                <p><span className='font-semibold'>5+</span> տարի</p>
                            </div>
                        </div>
                        <p className='text-xs text-gray-700'>Օգնում եմ ծառայությունների կազմակերպումն ու գործընթացների կառավարումը դարձնել ավելի արդյունավետ։ Իմ փորձը թույլ է տալիս օպտիմալացնել աշխատանքը և ապահովել հաճախորդների գոհունակությունը՝ յուրաքանչյուր քայլում պահպանելով որակը և ճշգրտությունը։</p>

                        <div className='flex gap-3 w-full px-4 pt-3'>
                            <button className='w-full h-9 rounded-full bg-[#502E90] text-white flex gap-2 items-center justify-center font-semibold'>
                                <MdWifiCalling3 size={18} />
                                Call
                            </button>
                            <button className='w-full h-9 flex gap-2 items-center justify-center border border-[#502E90] text-[#502E90] rounded-full font-semibold'>
                                <RiMessage2Fill size={18} />
                                Message
                            </button>
                        </div>
                    </div>
                </SwiperSlide>

                <SwiperSlide>
                    <div className='bg-white px-4 py-10 rounded-2xl flex flex-col min-h-120 items-center gap-2'>
                        <img src={worker6} className='w-40 rounded-full self-center' />
                        <div className='text-center'>
                            <h4 className='font-semibold'>Էլենա Պետրոսյան</h4>
                            <p>Հաճախորդների փորձի մասնագետ</p>
                        </div>

                        <div className='flex'>
                            <div className='flex items-center gap-1 pr-3 border-r border-gray-500 font-semibold'>
                                <GoStarFill className='text-[#FFC83D] text-[16px]' />
                                <p>4.9</p>
                            </div>
                            <div className='pl-3'>
                                <p><span className='font-semibold'>11+</span> տարի</p>
                            </div>
                        </div>
                        <p className='text-xs text-gray-700'>Հաճախորդների փորձը կարևոր է յուրաքանչյուր բիզնեսի հաջողության համար։ Ես համոզված եմ, որ յուրաքանչյուր կարծիք և արձագանք օգնում է բարելավել ծառայությունները։ Իմ նպատակն է ստեղծել հարմարավետ և վստահելի փորձ յուրաքանչյուր հաճախորդի համար։</p>

                        <div className='flex gap-3 w-full px-4 pt-3'>
                            <button className='w-full h-9 rounded-full bg-[#502E90] text-white flex gap-2 items-center justify-center font-semibold'>
                                <MdWifiCalling3 size={18} />
                                Call
                            </button>
                            <button className='w-full h-9 flex gap-2 items-center justify-center border border-[#502E90] text-[#502E90] rounded-full font-semibold'>
                                <RiMessage2Fill size={18} />
                                Message
                            </button>
                        </div>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    )
}

export default WorkerProfiles