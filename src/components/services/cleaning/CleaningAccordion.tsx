import { PiPlusBold, PiMinusBold } from "react-icons/pi";
import { useRef, useState } from "react";

const CleaningAccordion = () => {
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
                    title: "Կարո՞ղ եմ պատվիրել մի քանի մաքրման ծառայություն մեկ այցի ժամանակ։",
                    content: (
                        <p>Այո։ Դուք կարող եք ընտրել միանգամից մի քանի ծառայություն մեկ այցի ժամանակ, օրինակ՝ տան ամբողջական մաքրում, գոլորշով մաքրում և քիմմաքրում։</p>
                    )
                },
                {
                    title: "Lovess-ի մաքրության մասնագետները ունե՞ն որակավորում։",
                    content: (
                        <p>Lovess-ն աշխատում է միայն որակավորված և փորձառու մասնագետների հետ։ Բնականների մաքրումը միայն տրամադրվում է փորձառու մասնագետների կողմից։</p>
                    )
                },
                {
                    title: "Ի՞նչ հիգիենայի կանոնների են մասնագետները հետևում։",
                    content: (
                        <p>Մաքրողները հետևում են հիգիենայի կանոններին՝ մաքուր պահելով իրենց գործիքները, հագուստը և այլ անհրաժեշտ պարագաներ։</p>
                    )
                },
                {
                    title: "Կարո՞ղ եմ մաքրուհի ընտրել ըստ տեղանքի և վարկանիշի։",
                    content: (
                        <p>Այո։ Երբ պատվեր գրանցեք ծրագիրը ավտոմատ կերպով ձեզ առաջարկելու է նշված վայրի մոտակայքում գտնվող մասնագետներին։ Իսկ մասնագետին ըստ վարկանիշի նույնպես հնարավոր է ընտրել. օրինակ, եթե դուք ցանկանում եք բարձր վարկանիշով մասնագետ, սակայն ծրագիրը ձեզ առաջարկել է այլ բան, դուք կարող եք հրաժարվել և նորից փնտրել։</p>
                    )
                },
                {
                    title: "Մաքրողները արդյո՞ք բերում են իրենց գործիքները։",
                    content: (
                        <p>Բազմաթիվ դեպքերում՝ այո։ Մաքրողները սովորաբար ժամանում են իրենց գործիքներով, սակայն եթե դուք տրամադրելու եք անհրաժեշտ գործիքները, ապա կարող եք տեղեկացնել մասնագետին այդ մասին, որպեսզի նա չմոտեցնի իր գործիքները և նյութերը։</p>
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

export default CleaningAccordion