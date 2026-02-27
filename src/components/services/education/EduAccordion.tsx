import { PiPlusBold, PiMinusBold } from "react-icons/pi";
import { useRef, useState } from "react";

const EduAccordion = () => {
    const [openIndex, setOpenIndex] = useState<number | null>(null);
    const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

    const toggle = (index: number) => {
        setOpenIndex(prev => (prev === index ? null : index));
    };

    return (
        <div className="pb-10">
            <h3 className="text-xl py-10 text-center">Հաճախ Տրվող Հարցեր</h3>
            {[
                {
                    title: "Կարո՞ղ եմ գտնել մի քանի առարկա դասավանդող ուսուցչի։",
                    content: (
                        <p>Այո։ Lovess-ը հնարավորություն է տալիս գտնել ուսուցչի, որը դասավանդում է մի քանի առարկա մեկի փոխարեն։ Ուղղակի ամրագրում կատարելիս ընտրեք այն առարկաները, որը ցանկանում եք սովորել։</p>
                    )
                },
                {
                    title: "Lovess-ի ուսուցիչները սերտիֆիկացվա՞ծ են։",
                    content: (
                        <p>Lovess-ի ուսուցիչները, կրկնուսույցները, դասապատրաստողները և մնացած բոլոր մասնագետները անցնում են մասնագիտական ստուգումներ, որպեսզի օգտատերերը գտնեն միայն պրոֆեսիոնալների։ Բոլոր մասնագետներն անցնում են պարտադիր որակավորում և նույնականացում։</p>
                    )
                },
                {
                    title: "Ինչպիսի՞ն է ուսուցման գրաֆիկը։",
                    content: (
                        <p>Գրաֆիկը ընտրում եք դուք։ Ձեր նախընտրելի ժամին մասնագետը կգա ձեր նշված վայրը։</p>
                    )
                },
                {
                    title: "Կարո՞ղ եմ ուսուցչին ընտրել ըստ տեղանքի և հետադարձ կապի։",
                    content: (
                        <p>Իհարկե։ Առարկաների ուսուցումը, լեզուների ուսուցումը կամ դասապատրաստումը պետք է լինեն հարմար հենց ձեզ համար, այդ պատճառով պետք է ընդամենը նշել հարմար վայրը և նախքան ամրագրելը կարդալ տվյալ ուսուցչի մասին կարծիքները այլ հաճախորդների կողմից։</p>
                    )
                },
                {
                    title: "Առցանց դասընթացներ առկա՞ են։",
                    content: (
                        <p>Այո։ Եթե ձեզ հարմար չէ տուն կանչել մասնագետին, ապա կարող եք օգտվել ուսուցման առցանց տարբերակից։</p>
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

export default EduAccordion