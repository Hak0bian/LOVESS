import { PiPlusBold, PiMinusBold } from "react-icons/pi";
import { useRef, useState } from "react";

const ServicesAccordion = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

    const toggle = (index: number) => {
        setOpenIndex(prev => (prev === index ? null : index));
    };

    return (
        <div className="pb-10 px-4">
            <h3 className="text-xl py-10 text-center">Հաճախ Տրվող Հարցեր</h3>
            {[
                {
                    title: "Ինչպե՞ս կարող եմ պատվեր ամրագրել",
                    content: (
                        <>
                            <p>Անհրաժեշտ ծառայություններ ամրագրելը Zoreli-ի հեշտ է, ուղղակի հետևեք ստորև նշված քայլերին՝</p>
                            <ul className="custom-list">
                                <li>Ներբեռնեք հավելվածը</li>
                                <li>Ստեղծեք հաշիվ</li>
                                <li>Կատեգորիաներից ընտրեք ձեզ անհրաժեշտ ծառայությունը</li>
                                <li>Ավելացրեք պատվերի մանրամասները</li>
                                <li>Ընտրեք մասնագետին</li>
                                <li>Հաստատեք պատվերը</li>
                            </ul>
                        </>
                    )
                },
                {
                    title: "Lovess-ը գործո՞ւմ է և՛ հաճախորդների և՛ մասնագետների համար",
                    content: (
                        <p>Այո։ Lovess-ն նախատեսված է բոլորի համար։ Հաճախորդները կարող են ամրագրել պատվերներ, մասնագետները՝ վերցնել պատվերներ և կատարել, իսկ կազմակերպությունները կարող են առաջարկել իրենց ծառայությունները մեր հարթակում։</p>
                    )
                },
                {
                    title: "Ի՞նչ ծառայություններ կարող եմ գտնել հավելվածում",
                    content: (
                        <p>Lovess-ի հավելվածում կարող եք գտնել տարատեսակ անհրաժեշտ ծառայություններ՝ կենցաղային, խնամակալություն, ավտոլվացում, խնամք և գեղեցկություն, կրթություն, կենդանիների խնամք և շատ ավելին։ Առաջարկվող ծառայությունների ամբողջական ցանկին ծանոթացեք հավելվածում։</p>
                    )
                },
                {
                    title: "Ինչպե՞ս է Lovess-ն ապահովում որակ",
                    content: (
                        <p>Անհրաժեշտ ծառայություններ մատուցող մեր բոլոր մասնագետները անցնում են նույնականացում, ստուգումներ և միայն հետո իրավունք ստանում ընդունելու պատվերներ։</p>
                    )
                },
                {
                    title: "Կարո՞ղ եմ հետևել իմ ամրագրմանը և վճարումներին",
                    content: (
                        <p>Իհարկե։ Lovess-ը թույլ է տալիս հետևել ձեր պատվերի ամբողջ ընթացքին՝ սկզբից մինչև ավարտ։ Դուք նաև կարող եք հետևել ձեր գործարքների պատմությանը՝ առանց հավելվածից դուրս գալու։</p>
                    )
                },
                {
                    title: "Ինչպե՞ս կարող եմ կապ հաստատել հաճախորդների սպասարկման հետ",
                    content: (
                        <p>Եթե բախվեք ինչ-որ խնդրի, կապ հաստատեք Zoreli հաճախորդների սպասարկման թիմի հետ հենց հավելվածի ներսում կամ ուղարկեք հաղորդագրություն մեր էլեկտրոնային հասցեին։</p>
                    )
                }
            ].map((item, i) => {
                const isOpen = openIndex === i;

                return (
                    <div key={i} className="mb-2 border border-[#502E90] rounded-xl">
                        <button
                            onClick={() => toggle(i)}
                            className={`w-full min-h-15 flex justify-between items-center gap-2 px-4 bg-white border-b-0 text-start ${isOpen ? 'rounded-t-xl' : 'rounded-xl'}`}
                        >
                            <h3 className="text-[14px] flex-1 font-semibold">{item.title}</h3>
                            {isOpen
                                ? (<PiMinusBold className="text-[16px] shrink-0 text-[#502E90]" />)
                                : (<PiPlusBold className="text-[16px] shrink-0 text-[#502E90]" />)
                            }
                        </button>

                        <div
                            ref={el => { contentRefs.current[i] = el }}
                            style={{ height: isOpen ? contentRefs.current[i]?.scrollHeight : 0 }}
                            className="overflow-hidden transition-all duration-300 bg-[#eaeaea] rounded-b-xl"
                        >
                            <div className="p-5 text-[12px]">{item.content}</div>
                        </div>
                    </div>
                );
            })}
        </div>
    )
}

export default ServicesAccordion