import google from '../../../assets/images/2.png'
import app from '../../../assets/images/3.png'

const CarWashingHeader = () => {
  return (
    <div>
        <div className='bg-white px-4'>
                <div>
                    <h3 className='text-2xl text-center pb-10'>Ավտոլվացման ծառայություններ քեզ մոտ</h3>
                    <p>Մեքենան լվանալու ժամանակն է, բայց ավտոլվացման տանելու ժամանակ կամ ցանկություն չունե՞ք։ Lovess-ն այս գործընթացը հեշտացնում է․ ավելորդ ժամանակ ծախսելու կարիք այլևս չկա, ուղղակի ամրագրեք ծառայությունը, և մեր մասնագետները կմոտենան ձեր նշած տարածքում սպասարկելու։</p>
                    <p className='py-2 font-semibold'>Ինչո՞ւ ընտրել Lovess-ը</p>
                    <ul className='custom-list'>
                        <li>Ավտոլվացում ձեր նախընտրելի վայրում</li>
                        <li>Վստահելի և պրոֆեսիոնալ մասնագետներ</li>
                        <li>Չոր մաքրում, գոլորշիով լվացում, սրահի ամբողջական մաքրում</li>
                        <li>Ամրագրման ճկուն համակարգ</li>
                    </ul>
                </div>

                <div className='flex justify-center gap-3 py-8'>
                    <a href='https://play.google.com/store/apps?hl=en' target='_blank'>
                        <img src={google} className='rounded-xl w-full h-12' />
                    </a>
                    <a href='https://www.apple.com/app-store/' target='_blank'>
                        <img src={app} className='rounded-xl w-full h-12' />
                    </a>
                </div>

                <div>
                    <h3 className='text-xl text-center pt-5'>Բացահայտեք մեր ավտոլվացման ծառայությունները</h3>
                    <p className='text-sm py-8'>Lovess-ն առաջարկում է ծառայություններ, որոնք թեթևացնում են ձեր առօրյան։ Մեր հարթակը առաջարկում է ավտոլվացման տարբեր ծառայություններ, որոնց ամրագրելն արագ է, իսկ արդյունքը՝ բավարարող։ Միանալով մեր հավելվածին՝ դուք մի քանի հպումով կկարողանաք ամրագրել ձեզ անհրաժեշտ ծառայությունը ձեր նախընտրելի տարածքում։ Մեքենայի լվացումը չպետք է խախտի ձեր պլանները։</p>
                </div>
            </div>
    </div>
  )
}

export default CarWashingHeader