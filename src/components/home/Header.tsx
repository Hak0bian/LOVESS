import headerImg from '../../assets/images/app.png'
import google from '../../assets/images/2.png'
import app from '../../assets/images/3.png'

const Header = () => {
    return (
        <div className="text-[15px] pb-5 px-4">
            <div className='flex flex-col gap-6'>
                <h1 className="text-center text-3xl pt-10"><b>Lovess - </b><br />Անհրաժեշտ ծառայությունների ձեր հուսալի հարթակը</h1>
                <p>Մեր անհրաժեշտ ծառայությունների հարթակը թույլ է տալիս առանց տնից դուրս գալու օգտվել հմուտ մասնագետների ծառայություններից՝ մաքրությունից և վերանորոգումից մինչև առօրյա գործեր ու անձնական խնամքի ծառայություններ։</p>
                <p>Անկախ նրանից՝ ցանկանում եք աշխատել տեղական մասնագետների հետ, թե պարզապես օգտվել մեր առցանց ծառայություններից, Lovess - ը ձեր տուն է բերում հուսալիություն, հարմարավետություն և հանգստություն։</p>

                <div className='flex gap-3'>
                    <a href='https://play.google.com/store/apps?hl=en' target='_blank'>
                        <img src={google} className='rounded-xl w-full h-12' />
                    </a>
                    <a href='https://www.apple.com/app-store/' target='_blank'>
                        <img src={app} className='rounded-xl w-full h-12' />
                    </a>
                </div>
            </div>
            <img src={headerImg} className='mt-5 object-cover' />

            <div className='flex flex-col gap-5 pb-10 text-sm'>
                <h3 className='text-2xl text-center'>Ի՞նչ է <b>Lovess - ը</b></h3>
                <p>Lovess - ը այն հուսալի հարթակն է, որը ստեղծվել է իր օգտատերերին տան գործերում օգնելու համար։ Մաքրություն, այգեգործություն, տան սպասարկում և այլ ծառայություններ․ Lovess - ը ձեզ կկապի փորձառու մասնագետների հետ, որոնք անթերի կկատարեն ցանկացած հանձնարարություն։</p>
                <p>Ինչո՞ւ են նախապատվությունը տալիս Lovess-ին․</p>
                <ul className='custom-list'>
                    <li>Վստահելի մասնագետներ․ մենք ստուգում ենք բոլոր մասնագետներին, որպեսզի դուք անհոգ լինեք նրանց ծառայություններից օգտվելիս։</li>
                    <li>Կենցաղային ծառայություններ․ ամենօրյա գործերից մինչև հատուկ առաջադրանքներ։</li>
                    <li>Հարմարավետություն․ պատվիրեք, պլանավորեք և կառավարեք ամեն ինչ անմիջապես հավելվածով։</li>
                    <li>Ստուգված պրոֆիլներ․ նախքան աշխատող վարձելը տեսեք գնահատականները, կարծիքներն ու վկայականները։</li>
                </ul>
            </div>




        </div>
    )
}

export default Header