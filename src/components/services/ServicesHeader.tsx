import google from '../../assets/images/2.png'
import app from '../../assets/images/3.png'


const ServicesHeader = () => {
  return (
    <div>
        <div className='bg-white px-4'>
                <div>
                    <h3 className='text-2xl text-center pb-10'>Բոլոր ծառայությունները մեկ հարթակում</h3>
                    <p className='pb-4'>Մենք ստեղծել ենք մի հավելված, որը միավորում է ձեզ անհրաժեշտ բոլոր ծառայությունները մեկ վայրում։ Հավելվածից օգտվելը շատ հեշտ է իր ինտուիտիվ դիզայնի շնորհիվ, իսկ յուրաքանչյուր ծառայություն և ծառայություն մատուցող մասնագետի գտնելը տևում է ընդամենը վայրկյաններ։ Մենք ունենք տարատեսակ ծառայություններ՝ կենցաղային ծառայություններից մինչև անձնական խնամք և ավելին։</p>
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
    </div>
  )
}

export default ServicesHeader