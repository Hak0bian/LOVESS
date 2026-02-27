import google from '../../../assets/images/2.png'
import app from '../../../assets/images/3.png'

const CleaningHeader = () => {
  return (
        <div>
        <div className='bg-white px-4'>
                <div>
                    <h3 className='text-2xl text-center pb-10'>Պրոֆեսիոնալ մաքրման ծառայություններ</h3>
                    <p>Մաքրման ծառայություններ գտնելը Zoreli-ի հետ մի քանի հպման հաշիվ է։ Առանց երկար զանգերի և հարցուփորձ անելու՝ պարզապես բացում եք Lovess հավելվածը, ծառայությունների բաժնում փնտրում «Մաքրություն» ծառայությունը և գրանցում պատվեր։</p>
                    <p>Մաքրման տարբերակները այնքան շատ են, որ կարող եք միանգամից մի քանի ծառայություն ամրագրել, օրինակ ՝ գոլորշով մաքրում, քիմմաքրում, կահույքի մաքրում և այլն։</p>
                    <p>Lovess-ը գործում է ոչ միայն Երևանում, այլև Հայաստանի ողջ տարածքում, որը բոլորի համար հասանելի է դարձնում տան մաքրման որակյալ ծառայությունները։ Ուղղակի ընտրում եք՝ ինչը պետք է մաքրել, և պատվիրում համապատասխան ծառայությունը։</p>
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
                    <h3 className='text-xl text-center pt-5'>Բացահայտեք մեր մաքրման ծառայությունները</h3>
                    <p className='text-sm py-8'>LOvess-ի մասնագետները տրամադրում են ոչ միայն բնակարանի մաքրության ծառայություններ, այլև՝ մեծ տների և օֆիսային տարածքների։ Մենք չունենք տարածքային սահմանափակումներ, դուք գրանցում եք պատվեր, մենք՝ կատարում ենք այն բարձր որակով։</p>
                </div>
            </div>
    </div>
  )
}

export default CleaningHeader