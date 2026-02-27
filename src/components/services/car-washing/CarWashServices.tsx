import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';
import 'swiper/swiper-bundle.css';
import standart from '../../../assets/images/standart-wash.png'
import engine from '../../../assets/images/engine-wash.png'
import salon from '../../../assets/images/salon.png'
import salonClean from '../../../assets/images/salon-clean.png'
import salonVapor from '../../../assets/images/salon-vapor.png'

const CarWashServices = () => {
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
                        <img src={standart} className='rounded-2xl w-40 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Ստանդարտ ավտոլվացում</h4>
                        <p className='text-[13px] text-gray-500'>Ամենօրյա ավտոլվացման տարբերակ, որը մեքենային թարմ տեսք կհաղորդի։ Այս ավտոլվացման տարբերակը ներառում է արտաքին կեղտերի, փոշու մաքրում՝ ջրի և մաքրման տարբեր գործիքների օգտագործմամբ։ Ամրագրեք հավելվածում, և մենք կկատարենք արագ և արդյունավետ մաքրում։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-120'>
                        <img src={engine} className='rounded-2xl w-40 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Շարժիչի լվացում</h4>
                        <p className='text-[13px] text-gray-500'>Սովորաբար նշանակություն չենք տալիս շարժիչի լվացմանը, ինչը կարող է հանգեցնել անսպասելի խնդիրների։ Եթե ձեր մեքենայի շարժիչի վրա հավաքվել են վառելայուղի մնացորդներ կամ կեղտ, ապա հարկավոր է կատարել շարժիչի լվացում հետագա անսարքություններից խուսափելու համար։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-120'>
                        <img src={salonClean} className='rounded-2xl w-40 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Սրահի քիմմաքրում</h4>
                        <p className='text-[13px] text-gray-500'>Մեքենայի սրահի մաքրությունը նույնքան կարևոր է, որքան արտաքին փայլը, միգուցե ավելի կարևոր, քանի որ ժամանակի մեծ մասը անցկացնում ենք ներսում։ Սրահում հավաքվում են բակտերիաներ, փոշի, ուտելիքի կամ խմիչքի հետքեր, և այլն։ Հատուկ նյութերով սրահի քիմմաքրումը ազատում է մեքենան բոլոր տեսակի կեղտերից, և խնդրեմ․ այն ասես հենց նոր է վաճառասրահից դուրս եկել։</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-120'>
                        <img src={salonVapor} className='rounded-2xl w-40 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Գոլորշիով սրահի քիմմաքրում</h4>
                        <p className='text-[13px] text-gray-500'>Ավելի մանրամասն մաքրման համար առաջարկում ենք գոլորշիով սրահի քիմմաքրում։ Բարձր ջերմաստիճանը կոչնչացնի բոլոր բակտերիաները, կվերացնի բոլոր հետքերը, և դուք կունենաք կոկիկ և բուրումնավետ սրահ։ Գոլորշիով սրահի քիմմաքրումը հիմնականում կհետաքրքրի ընտանիքներին, որտեղ կան փոքր երեխաներ կամ կենդանիներ:</p>
                    </div>
                </SwiperSlide>

                <SwiperSlide >
                    <div className='bg-white px-4 py-5 text-center rounded-2xl flex flex-col items-center min-h-120'>
                        <img src={salon} className='rounded-2xl w-40 mb-5' />
                        <h4 className='text-lg font-semibold pb-5 capitalize'>Մաքրող նյութերով լվացում</h4>
                        <p className='text-[13px] text-gray-500'>Ավտոլվացման ծառայություններ ամրագրելուց առաջ գնահատեք մեքենայի վիճակը։ Եթե մեքենան կարիք ունի ավելի մանրակրկիտ լվացման, ապա ընտրեք մաքրող նյութերով լվացումը, որը կօգնի ազատվել նույնիսկ դժվար մաքրվող հետքերից։</p>
                    </div>
                </SwiperSlide>
            </Swiper>
        </div>
    )
}

export default CarWashServices