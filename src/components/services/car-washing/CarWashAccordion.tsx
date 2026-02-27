import { PiPlusBold, PiMinusBold } from "react-icons/pi";
import { useRef, useState } from "react";

const CarWashAccordion = () => {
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
          title: "Կարո՞ղ եմ ավտոլվացում պատվիրել իմ տուն կամ աշխատանքի վայր։",
          content: (
            <p>Իհարկե։ Ամրագրեք ծառայությունը՝ որտեղ կցանկանաք, և մեր մասնագետները կմոտենան ձեր նշված հասցե։ Zoreli-ն ապահովում է առավելագույն հարմարություն իր հաճախորդների համար։</p>
          )
        },
        {
          title: "Ո՞րն է չոր և գոլորշիով ավտոլվացումների տարբերությունը:",
          content: (
            <p>Մեքենայի չոր լվացումը կատարվում է հատուկ նյութերի օգտագործմամբ և առանց ջրի։ Այս տարբերակը նախընտրելի է արագ մաքրման համար։ Գոլորշիով սրահի քիմմաքրումը ավելի երկարատև գործընթաց է, որը ներառում է մեքենայի սրահի մանրակրկիտ մաքրում։</p>
          )
        },
        {
          title: "Ինչքա՞ն է տևում ավտոլվացման գործընթացը։",
          content: (
            <p>Ավտոլվացման տևողությունը կախված է ծառայության տեսակից, բայց առավել հաճախ տևում է մեկից մեկուկես ժամ։ Ստանդարտ ավտոլվացումը, օրինակ, ավելի արագ է ընթանում, քան գոլորշիով մաքրումը։</p>
          )
        },
        {
          title: "Օգտագործվող նյութերը չե՞ն վնասի մեքենայիս ներկը։",
          content: (
            <p>Ոչ։ Մեր մասնագետները օգտագործում են հատուկ նյութեր, որոնք նախատեսված են մեքենաների համար, այսինքն, մեքենային վնաս չեն տալիս։</p>
          )
        },
        {
          title: "Կարո՞ղ եմ կրկնվող ավտոլվացման ծառայություն ամրագրել Lovess-ում:",
          content: (
            <p>Իհարկե։ Եթե չեք ցանկանում ամեն անգամ առանձին ամրագրում անել, կարող եք ընտրել ավտոլվացման հաճախականությունը և հստակ ժամկետը (օրինակ՝ ամեն երկուշաբթի, ժամը 18:00-ին), և համակարգը կպահպանի տվյալները։</p>
          )
        },
        {
          title: "Ինչպե՞ս կարող եմ հետևել պատվերի ընթացքին:",
          content: (
            <p>Ամրագրումից հետո հավելվածում կարող եք գտնել տեղեկություն պատվերի ընթացքի մասին. կտեսնեք ՝ երբ է մասնագետը ընդունել պատվերը, երբ է հասել պատվերի կատարման վայր, երբ է սկսել աշխատանքը և այլ մանրամասներ։</p>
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

export default CarWashAccordion