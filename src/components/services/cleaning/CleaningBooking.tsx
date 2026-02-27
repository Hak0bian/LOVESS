
const CleaningBooking = () => {
    return (
        <div className='flex flex-col gap-5 pt-5 text-sm'>
            <h3 className='text-2xl text-center py-5'>Ինչպե՞ս ամրագրել մաքրման ծառայություն</h3>
            <p>Տան մաքրման ծառայություն պատվիրելը մեր հավելվածում իրենից բարդություն չի ներկայացնում։ Ընդամենը պետք է ընտրել անհրաժեշտ ծառայությունը և հաստատել պայմանները։ Ահա՝ ինչպես գրանցել տան մաքրման ծառայություններ Lovess հավելվածում.</p>

            <div className='flex gap-3'>
                <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold'>
                    <span className='px-3 mt-0.5'>1</span>
                </div>
                <div>
                    <p className='text-lg font-semibold pb-4'>Բացեք Lovess հավելվածը</p>
                    <p className='text-gray-600'>Եթե արդեն գրանցված եք, ուղղակի մուտք գործեք Lovess հավելված, իսկ եթե ոչ՝ ներբեռնեք հավելվածը և գրանցվեք։</p>
                </div>
            </div>

            <div className='flex gap-3'>
                <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold'>
                    <span className='px-3 mt-0.5'>2</span>
                </div>
                <div>
                    <p className='text-lg font-semibold pb-4'>Ընտրեք «Մաքրում» կատեգորիան</p>
                    <p className='text-gray-600'>Բազմաթիվ ծառայությունների շարքում կգտնեք «Մաքրություն» կատեգորիան։</p>
                </div>
            </div>

            <div className='flex gap-3'>
                <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold'>
                    <span className='px-3 mt-0.5'>3</span>
                </div>
                <div>
                    <p className='text-lg font-semibold pb-4'>Ընտրեք ձեզ անհրաժեշտ մաքրման ծառայությունը</p>
                    <p className='text-gray-600'>Ո՞ր մաքրության տեսակն է անհրաժեշտ՝ գոլորշով մաքրում, քիմմաքրում կամ ուրիշ ինչ-որ բան։ Սկզբում պետք է հասկանալ դա, այնուհետև ընտրել համապատասխան ծառայությունը։</p>
                </div>
            </div>

            <div className='flex gap-3'>
                <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold'>
                    <span className='px-3 mt-0.5'>4</span>
                </div>
                <div>
                    <p className='text-lg font-semibold pb-4'>Վճարեք հավելվածի ներսում</p>
                    <p className='text-gray-600'>Ընտրեք պատվերի կատարման ժամանակը, այլ անհրաժեշտ մանրամասներ և վերջում՝ անցեք վճարմանը։</p>
                </div>
            </div>

            <div className='flex gap-3'>
                <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold'>
                    <span className='px-3 mt-0.5'>5</span>
                </div>
                <div>
                    <p className='text-lg font-semibold pb-4'>Հետևեք ձեր պատվերի թարմացումներին</p>
                    <p className='text-gray-600'>Ամրագրումը կատարելուց հետո դուք պարբերաբար կստանաք թարմացումներ ձեր պատվերի կատարման վերաբերյալ։ Դուք նույնպես կարող եք հարցեր ուղղել մասնագետին։</p>
                </div>
            </div>
        </div>
    )
}

export default CleaningBooking