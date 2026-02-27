import { PiPlusBold, PiMinusBold } from "react-icons/pi";
import { useRef, useState } from "react";

const Accordions = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

    const toggle = (index: number) => {
        setOpenIndex(prev => (prev === index ? null : index));
    };

    return (
        <div className="pb-10 px-4">
            <h3 className="text-xl py-10 text-center">Հաճախ Տրվող Հարցեր Lovess - ի մասին</h3>
            {[
                {
                    title: "Ի՞նչ է Lovess - ը և ի՞նչ է առաջարկում:",
                    content: (
                       <p>Lovess-ն անհրաժեշտ ծառայությունների վստահելի հարթակ է, որը կամուրջ է հանդիսանում ծառայություններ որոնողների և տրամադրողների միջև։ Դուք կարող եք պատվիրել մաքրման, վերանորոգման, անձնական խնամքի և ցանկացած այլ ծառայություններ հավելվածի միջոցով։ Հարթակը թույլ է տալիս նաև իրական ժամանակում հետևել գործընթացին։</p>
                    )
                },
                {
                    title: "Արդյո՞ք Lovess հավելվածն անվճար է:",
                    content: (
                        <p>Այո, Lovess-ի հավելվածը ներբեռնելն ու հաշիվ բացելը անվճար է ինչպես ծառայություններ որոնողների, այնպես էլ ծառայություններ տրամադրողների համար: Վճարում պետք է կատարել միայն կատարված ծառայությունների համար:</p>
                    )
                },
                {
                    title: "Կարո՞ղ եմ ընտրել իմ նախընտրած մասնագետին։",
                    content: (
                        <p>Իհարկե: Ուսումնասիրեք ստուգված պրոֆիլները, կարդացեք կարծիքները և ընտրեք այն մասնագետին, որը լիովին համապատասխանում է ձեր կարիքներին: Վարձակալեք այն ստուգված մասնագետներին, որոնք համապատասխանում են ձեր պատկերացումներին։</p>
                    )
                },
                {
                    title: "Արդյո՞ք մասնագետները ստուգված են և վստահելի:",
                    content: (
                        <p>Այո, Lovess-ի յուրաքանչյուր աշխատող անցել է նախնական ստուգում, ունի գնահատականներ, ինչը թույլ է տալիս կարծիք կազմել:</p>
                    )
                },
                {
                    title: "Ինչպե՞ս գրանցվել որպես աշխատող Lovess-ում:",
                    content: (
                        <p>Ներբեռնեք հավելվածը, ստեղծեք աշխատողի պրոֆիլ, ավելացրեք տեղեկություն ձեր հմտությունների մասին, ինչպես նաև ձեր սերտիֆիկատները, և սկսեք ընդունել ձեր հմտություններին համապատասխան պատվերներ: Հարթակը հնարավորություն է տալիս կառավարել պատվերները, շփվել հաճախորդների հետ և բարձրացնել ձեր վարկանիշը հարթակի միջոցով:</p>
                    )
                },
                {
                    title: "Որո՞նք են Lovess հավելվածի հիմնական առավելությունները:",
                    content: (
                        <ul className='custom-list'>
                            <li>Անհրաժեշտ ծառայություններ տրամադրող վստահելի մասնագետների արագ որոնում</li>
                            <li>Պատվերների ձևակերպում և կառավարում ցանկացած վայրից</li>
                            <li>Հարմար հաղորդակցության հնարավորություն հավելվածում</li>
                            <li>Պատվերների ընթացքի հսկում իրական ժամանակում</li>
                            <li>Միավորների և բոնուսներ ստացում</li>
                        </ul>
                    )
                },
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

export default Accordions