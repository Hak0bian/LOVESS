import google from '../../assets/images/2.png'
import app from '../../assets/images/3.png'

const ClientHeader = () => {
    return (
        <div>
            <div className='bg-white px-4'>
                <div>
                    <h3 className='text-2xl text-center pb-10'>Ընտրեք ձեր նախընտրած մասնագետին Lovess-ի միջոցով</h3>
                    <p>Գործերը շատ են, ժամանակը՝ քիչ. Lovess-ն գալիս է օգնության։ Այսուհետ կարող եք գտնել ձեզ անհրաժեշտ ծառայություն մատուցող մասնագետի րոպեների ընթացքում։ Մեր հավելվածում կարող եք գտնել վարպետների, որոնք առաջարկում են ծառայություններ տարբեր ոլորտներից՝ մաքրություն, վերանորոգում, անձնական խնամք, ավտոլվացում և այլն։ Հավելվածում գտեք ձեզ անհրաժեշտ ծառայությունները՝ համեմատելով մասնագետների վարկանիշները, զբաղվածությունը և այլ մանրամասներ։</p>
                </div>

                <div className='flex justify-center gap-3 py-8'>
                    <a href='https://play.google.com/store/apps?hl=en' target='_blank'>
                        <img src={google} className='rounded-xl w-full h-12' />
                    </a>
                    <a href='https://www.apple.com/app-store/' target='_blank'>
                        <img src={app} className='rounded-xl w-full h-12' />
                    </a>
                </div>
            </div>


            <div className='py-5 px-4 text-sm'>
                <h3 className='text-2xl text-center py-5'>Ինչպե՞ս պատվեր գրանցել՝ քայլ առ քայլ ուղեցույց</h3>
                <p className='pb-8'>Մենք ձեզ համար կազմել ենք քայլ առ քայլ ուղեցույց, որպեսզի վարպետին գտնելու գործընթացը ավելի պարզ լինի։</p>

                <div className='flex flex-col gap-5'>
                    <div className='flex gap-3'>
                        <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold mt-1'>
                            <span className='px-3 py-2'>1</span>
                        </div>
                        <div>
                            <p className='text-lg font-semibold pb-4'>Ներբեռնեք հավելվածը և գրանցվեք</p>
                            <p>Այս գործընթացն ընդամենը րոպեներ է տևում. ներբեռնեք Lovess-ի հավելվածը, ստեղծեք ձեր պրոֆիլը և կարող եք սկսել պատվերների ձևակերպումը։</p>
                        </div>
                    </div>

                    <div className='flex gap-3'>
                        <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold mt-1'>
                            <span className='px-3 py-2'>2</span>
                        </div>
                        <div>
                            <p className='text-lg font-semibold pb-4'>Բացահայտեք հասանելի ծառայությունները</p>
                            <p>Հավելված մուտք գործելուց հետո, թերթեք անհրաժեշտ ծառայությունների ցանկը. մեզ մոտ կգտնեք ամենատարբեր ծառայությունները՝ մաքրում, վերանորոգում, անձնական խնամք, այգեգործություն, կենդանիների խնամք, միջոցառումների կազմակերպում և շատ ավելին։</p>
                        </div>
                    </div>

                    <div className='flex gap-3'>
                        <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold mt-1'>
                            <span className='px-3 py-2'>3</span>
                        </div>
                        <div>
                            <p className='text-lg font-semibold pb-4'>Ընտրեք և հաստատեք Ձեր պատվերը</p>
                            <p>Ձեզ անհրաժեշտ ծառայությունը գտնելուց հետո, ընտրեք մասնագետին. ստուգեք նրա վարկանիշը, այլ պատվիրատուների կողմից ստացած կարծիքներն ու մեկնաբանությունները և գրանցեք պատվեր։</p>
                        </div>
                    </div>

                    <div className='flex gap-3'>
                        <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold mt-1'>
                            <span className='px-3 py-2'>4</span>
                        </div>
                        <div>
                            <p className='text-lg font-semibold pb-4'>Հետևեք գործընթացին իրական ժամանակում</p>
                            <p>Մեր հավելվածը հնարավորություն է տալիս իրական ժամանակում հետևել պատվերի ընթացքին. արդյո՞ք վարպետը պատվերի կատարման վայրում է արդեն, ի՞նչ փուլում է գործընթացը և այլն։ Հավելվածում կարող եք հաղորդակցվել վարպետի հետ և հարցնել ձեզ հետաքրքրող մանրամասները, ինչպես նաև տալ ուղղորդումներ։</p>
                        </div>
                    </div>

                    <div className='flex gap-3'>
                        <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold mt-1'>
                            <span className='px-3 py-2'>5</span>
                        </div>
                        <div>
                            <p className='text-lg font-semibold pb-4'>Ստացեք բոնուսներ և միավորներ</p>
                            <p>Յուրաքանչյուր պատվեր ձեզ բերում է միավորներ, որոնք դուք կարող եք օգտագործել՝ ստանալով զեղչեր։</p>
                        </div>
                    </div>

                    <div className='flex gap-3'>
                        <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold mt-1'>
                            <span className='px-3 py-2'>6</span>
                        </div>
                        <div>
                            <p className='text-lg font-semibold pb-4'>Խնայեք Ձեր ժամանակն ու էներգիան</p>
                            <p>Հիանալի զգացողություն է. մտնել տուն և տեսնել, որ տնային գործերն արված են, իսկ ձեզ մնում է միայն հանգստանալ և ժամանակն անցկացնել սիրելի մարդկանց հետ կամ կարևոր զբաղմունքների վրա։</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className='px-4 pt-5 pb-10 bg-white text-sm'>
                <h3 className='text-2xl text-center py-5'>Lovess-ի հետ ծառայություններ պատվիրելը հեշտ է</h3>
                <p className='pb-5'>Վստահելի մասնագետի գտնելը բավականին բարդ գործընթաց է, ինչը սովորաբար ցանկալի արդյունք չի տալիս։ Փորձելով հեշտացնել այդ փնտրտուքները՝ մենք ստեղծեցինք Lovess հավելվածը։ Ձեզ անհրաժեշտ մասնագետին գտնելն այժմ շատ հեշտ է, քանի որ մեր հավելվածում կենտրոնացած են տարբեր ոլորտների ծառայություններ մատուցող լավագույն վարպետները։</p>

                <div className='grid gap-6'>
                    <div>
                        <h4 className='font-semibold text-lg pb-2'>Ձեր վստահելի մասնագետները մեկ հավելվածում</h4>
                        <p>Lovess հավելվածում յուրաքանչյուր մասնագետ հուսալի է և ստուգված մեր հարթակի կողմից։ Ինչ հանձնարարություն էլ ունենաք, Zoreli-ի հավելվածում կարող եք գտնել ձեզ անհրաժեշտ ծառայություն մատուցող մասնագետին։</p>
                    </div>

                    <div>
                        <h4 className='font-semibold text-lg pb-2'>Ձեզ անհրաժեշտ ծառայությունները՝ մեկ հպում այն կողմ</h4>
                        <p>Մի վատնեք ձեր ժամանակն անվերջ որոնումների ու հեռախոսազանգերի վրա, մենք առաջարկում ենք ձեզ անհրաժեշտ ծառայությունները մեկ հարթակում։ Ներբեռնեք Loves հավելվածը և կառավարեք ձեր բոլոր պատվերները մեկ տեղում։</p>
                    </div>

                    <div>
                        <h4 className='font-semibold text-lg pb-2'>Արագ, վստահելի, թափանցիկ</h4>
                        <p>Մեզ մոտ ամեն ինչ հեշտ է. պատվեր գրանցելուց մինչև դրա ավարտը։ Ներբեռնեք Loves հավելվածը և վայելեք ձեր օրը, մինչ մեր մասնագետները կհոգան ձեր գործերի մասին։</p>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ClientHeader