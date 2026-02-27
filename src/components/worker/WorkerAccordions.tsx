import { PiPlusBold, PiMinusBold } from "react-icons/pi";
import { useRef, useState } from "react";

const WorkerAccordions = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const contentRefs = useRef<(HTMLDivElement | null)[]>([]);

  const toggle = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  return (
    <div className="pb-10">
      <h3 className="text-xl py-10 text-center">Մասնագետի Կողմից Հաճախ Տրվող Հարցեր</h3>
      {[
        {
          title: "Ինչպե՞ս կարող եմ միանալ Lovess հարթակին",
          content: (
            <p>Ներբեռնեք հավելվածը, ստեղծեք աշխատողի պրոֆիլը, ավելացրեք ձեր հմտությունները, և սկսեք թերթել ձեր տեղանքին մոտ պատվերները ծառայություններ մատուցող հավելվածի ներսում։ Առաջադրանքը հավանելու դեպքում առաջարկեք ձեր գնացուցակը և ընդունեք պատվերը։</p>
          )
        },
        {
          title: "Աշխատանքային փորձ կամ փորձը հաստատող փաստաթուղթ պե՞տք է։",
          content: (
            <p>Ոչ միշտ։ Lovess-ի հավելվածում գտնվող մի շարք ծառայություններ պաշտոնական աշխատանքային փորձ կամ փորձը հաստատող փաստաթուղթ չեն պահանջում, համապատասխան հմտությունները կարող են բավարար համարվել։ Սակայն, վկայականներ ունենալու դեպքում խորհուրդ է տրվում դրանք ավելացնել ձեր պրոֆիլում։</p>
          )
        },
        {
          title: "Ինչպե՞ս ստանալ առաջին պատվերը",
          content: (
            <p>Լրացրեք ձեր մասին ամբողջական ինֆորմացիան, ձեր լուսանկարը և ձեր հմտությունների մասին մանրամասն նկարագիրը։ Պատվերների հարցումներին արագ արձագանգեք, ինչը նույնպես կօգնի արագ ստանալ ձեր առաջին աշխատանքը։</p>
          )
        },
        {
          title: "Կարո՞ղ եմ առաջարկել իմ գրաֆիկը և գնացուցակը",
          content: (
            <p>Այո։ Մեր հարթակում դուք եք կառավարում ձեր ժամանակը և սահմանում գնացուցակը։</p>
          )
        },
        {
          title: "Ինչպե՞ս են վճարումները կատարվում",
          content: (
            <p>Բոլոր վճարումները կատարվում են հավելվածի ներսում։ Աշխատանքի ավարտից և հաճախորդի ընդունումից հետո ձեր վաստակած գումարը կփոխանցվի ձեր հաշվին։</p>
          )
        },
        {
          title: "Ինչպե՞ս կարող եմ բարձրացնել իմ վարկանիշը",
          content: (
            <p>Մի ուշացեք աշխատանքից, եղեք պարտաճանաչ և մատուցեք որակյալ աշխատանք, ահա և ամենը լավ վարկանիշ ունենալու համար։ Հաճախորդները միշտ բարձր են գնահատում որակյալ աշխատանք կատարող և պարտաճանաչ մասնագետներին։</p>
          )
        },
        {
          title: "Արդյո՞ք հաճախորդները ստուգված են և վստահելի",
          content: (
            <p>Այո։ Lovess-ն անցկացնում է ստուգումներ, որպեսզի համոզված լինի, որ մասնագետները պատվերները կատարելու են անվտանգ միջավայրում։ Ավելի համոզված լինելու համար, կարող եք ուսումնասիրել հաճախորդների պրոֆիլները և միայն հետո ընդունել պատվերը։</p>
          )
        },
        {
          title: "Ինչպե՞ս կարող եմ ստանալ բոնուսներ",
          content: (
            <p>Lovess-ը պարգևատրում է յուրաքանչյուր լավ աշխատանք մատուցած մասնագետի։ Լավ արդյունք մատուցելով և պարբերաբար պատվերներ կատարելով՝ դուք հարթակի կողմից կստանաք բոնուսներ, նաև միավորներ՝ ձեր ընկերներին հարթակ հրավիրելու համար։</p>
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

export default WorkerAccordions