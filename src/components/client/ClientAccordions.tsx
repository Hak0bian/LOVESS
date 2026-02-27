import { PiPlusBold, PiMinusBold } from "react-icons/pi";
import { useRef, useState } from "react";

const ClientAccordions = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  const toggle = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  return (
    <div className="pb-10">
      <h3 className="text-xl py-10 text-center">Հաճախորդի Կողմից Հաճախ Տրվող Հարցեր</h3>
      {[
        {
          title: "Ինչպե՞ս գտնել ծառայություն մատուցող մասնագետի",
          content: (
            <p>Բացեք Lovess-ի հավելվածը, ընտրեք ձեզ անհրաժեշտ ծառայությունը և վարպետների ցանկից գտեք ձեր նախընտրած վարպետին։ Հավելվածում կարող եք կարդալ նրանց մասին տեղեկությունները, այնուհետև պատվեր գրանցել։</p>
          )
        },
        {
          title: "Պատվիելու համար անհրաժե՞շտ է զանգահարել կամ նամակ գրել",
          content: (
            <p>Ոչ, զանգահարելու կամ նամակ ուղարկելու կարիք չկա։ Հավելվածում պատվեր գրանցելը բավական է գործընթացը հաստատելու համար։</p>
          )
        },
        {
          title: "Բոլոր մասնագետները ստուգումներ անցե՞լ են",
          content: (
            <p>Այո, յուրաքանչյուր Zoreli-ի մասնագետ անցնում է որակավորման ստուգումներ և նույնականացման գործընթաց։ Մեր հավելվածը նաև թույլ է տալիս պատվիրատուներին գնահատական տալ մասնագետին՝ կարծիքների և մեկնաբանությունների տեսքով։ Կարդալով մասնագետի մասին բոլոր տեղեկությունները՝ դուք կարող եք կայացնել տեղեկացված որոշումներ։</p>
          )
        },
        {
          title: "Կարո՞ղ եմ հետևել պատվերի ընթացքին",
          content: (
            <p>Մեզ մոտ վճարումները կատարվում են հավելվածի ներսում բանկային քարտով։</p>
          )
        },
        {
          title: "Վճարումների ի՞նչ եղանակներ են հասանելի",
          content: (
            <p>Ներբեռնեք հավելվածը, ստեղծեք աշխատողի պրոֆիլ, ավելացրեք տեղեկություն ձեր հմտությունների մասին, ինչպես նաև ձեր սերտիֆիկատները, և սկսեք ընդունել ձեր հմտություններին համապատասխան պատվերներ: Հարթակը հնարավորություն է տալիս կառավարել պատվերները, շփվել հաճախորդների հետ և բարձրացնել ձեր վարկանիշը հարթակի միջոցով:</p>
          )
        },
        {
          title: "Կարո՞ղ եմ տեղափոխել պատվերը կամ չեղարկել այն",
          content: (
            <p>Իհարկե։ Մեր հավելվածը հնարավորություն է տալիս չեղարկել կամ տեղափոխել ձեր պատվերը (ծանոթացեք չեղարկման պայմաններին նախօրոք)։</p>
          )
        },
        {
          title: "Կարո՞ղ եմ իմանալ ծառայության արժեքը պատվերը գրանցելուց առաջ",
          content: (
            <p>Գնացուցակը հասանելի է բոլոր օգտատերերին։ Դուք կարող եք ծանոթանալ ծառայությունների արժեքին, ինչպես նաև մասնագետների գնացուցակին և ապա պատվեր գրանցել։</p>
          )
        },
        {
          title: "Հավելվածից օգտվելու համար գրանցվել պե՞տք է",
          content: (
            <p>Այո, հավելվածից օգտվելու համար պետք է գրանցվել։ Գրանցվելն անվճար է և կատարվում է րոպեների ընթացքում։</p>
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

export default ClientAccordions