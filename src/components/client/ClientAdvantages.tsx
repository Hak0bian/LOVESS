import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import good from '../../assets/images/good.png'
import team from '../../assets/images/team.png'
import all from '../../assets/images/all-in.png'
import manage from '../../assets/images/manage.png'
import day from '../../assets/images/24-7.png'
import bonuses from '../../assets/images/bonuses.png'
import save from '../../assets/images/save-time.png'


const ClientAdvantages = () => {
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
                        <img src={good} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Հուսալի մասնագետներ</h4>
                        <p className='text-[13px] text-gray-500'>Lovess հարթակում յուրաքանչյուր մասնագետ ստուգված է։ Պատվիրատուն կարող է ծանոթանալ յուրաքանչյուր մասնագետի մասին կարծիքներին, ինչպես նաև տեսնել մասնագետի վարկանիշը։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-100'>
                        <img src={team} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Սպասարկման փորձառու թիմ</h4>
                        <p className='text-[13px] text-gray-500'>Հարցե՞ր ունեք կամ առաջարկնե՞ր։ Lovess-ի հաճախորդների սպասարկման թիմը միշտ պատրաստ է պատասխանելու ձեր բոլոր հարցերին։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-100'>
                        <img src={all} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Ամեն ինչ մեկ վայրում</h4>
                        <p className='text-[13px] text-gray-500'>Lovess-ին առաջարկում է ամեն ինչ մեկում. սա հարթակ է, որտեղ պատվերի սկզբից մինչև վճարումներ և ավարտ կատարվում են մեկ հավելվածում։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-100'>
                        <img src={manage} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize wrap-break-word w-full px-2'>Պատվերի կառավարում</h4>
                        <p className='text-[13px] text-gray-500'>Ստացեք թարմացումներ պատվերի սկզբից մինչև ավարտ։ Մեր հավելվածը թույլ է տալիս իրական ժամանակում հետևել գործընթացին և նաև տեսնել «առաջ և հետո» լուսանկարները։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-100'>
                        <img src={day} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Մշտական հասանելիություն</h4>
                        <p className='text-[13px] text-gray-500'>Մեր հարթակը թույլ է տալիս իր օգտատերերին գրանցել պատվեր ցանկացած վայրից ցանկացած ժամի։ Չէ՞ որ գործերը չեն սպասում. եթե օգնության կարիք ունեք, մտեք մեր հավելված և գրանցեք պատվեր։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-100'>
                        <img src={bonuses} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Բոնուսներ և միավորներ</h4>
                        <p className='text-[13px] text-gray-500'>Մենք ոչ միայն մատուցում ենք որակյալ ծառայություններ և առաջարկում հուսալի մասնագետներ, այլև բաժանում ենք բոնուսներ և միավորներ՝ մեզ ընտրելու համար։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-100'>
                        <img src={save} className='rounded-2xl w-35 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Խնայել Ժամանակը</h4>
                        <p className='text-[13px] text-gray-500'>Ժամերով, նույնիսկ օրերով փնտրտուքները այլևս ավարտված են. Lovess հավելվածում կարող եք գտնել ձեզ անհրաժեշտ ծառայություններ մատուցող մասնագետին մի քանի րոպեում՝ ուղղակի թերթելով հավելվածը։</p>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    )
}

export default ClientAdvantages