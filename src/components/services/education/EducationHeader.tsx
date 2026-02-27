import google from '../../../assets/images/2.png'
import app from '../../../assets/images/3.png'

const EducationHeader = () => {
  return (
        <div>
        <div className='bg-white px-4'>
                <div>
                    <h3 className='text-2xl text-center pb-10'>Տնային պարապմունքների ծառայություններ</h3>
                    <p>Եթե փնտրում եք առարկաների ուսուցում, լեզուների ուսուցում կամ դասապատրաստում, մենք առաջարկում ենք օգտվել այս ծառայություններից հենց ձեր տանը։ Zoreli հավելվածում դուք կգտնեք տարբեր առարկաների ուսուցիչների, կրկնուսույցի կամ հենց դասապատրաստողների, որոնք մոտակայքում են և կմոտենան ձեր նշված վայր։ Մեր հարթակը առանձնանում է մի շարք առավելություններով՝</p>
                    <ul className='custom-list'>
                        <li>Նախադպրոցական ուսուցում, դասապատրաստում և լեզուների ուսուցում</li>
                        <li>Սերտիֆիկացված և վստահելի մասնագետներ</li>
                        <li>Անհատական կամ փոքր խմբով պարապմունքներ</li>
                        <li>Հեշտ և արագ ամրագրում Zoreli հավելվածում</li>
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
                    <h3 className='text-xl text-center pt-5'>Բացահայտեք մեր ուսուցման ծառայությունները</h3>
                    <p className='text-sm py-8'>Հայաստանի լավագույն ուսուցիչներն այստեղ են և պատրաստ են կիսվելու իրենց գիտելիքներով հենց ձեզ հետ։ Մեր հարթակում դուք կգտնեք կրթության տարբեր ճյուղեր դասավանդող մասնագետների։</p>
                </div>
            </div>
    </div>
  )
}

export default EducationHeader