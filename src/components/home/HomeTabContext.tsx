import * as React from "react";
import Box from "@mui/material/Box";
import Tab from "@mui/material/Tab";
import { TabContext, TabList, TabPanel } from "@mui/lab";
import workerProfile from '../../assets/images/worker-profile.png'
import clientProfile from '../../assets/images/client-profile.png'

const HomeTabContext = () => {
    const [value, setValue] = React.useState("1");

    const handleChange = (_: any, newValue: React.SetStateAction<string>) => {
        setValue(newValue);
    };

    return (
        <div className="py-10 px-4 bg-white">
            <h3 className='text-2xl text-center pb-10'>Ինչպես ներբեռնել և օգտագործել <b>Lovess</b> հավելվածը</h3>
            <Box sx={{ width: "100%", typography: "body1" }}>
                <TabContext value={value}>

                    <Box sx={{ borderBottom: 1, borderColor: "divider" }}>
                        <TabList onChange={handleChange} variant="fullWidth">
                            <Tab label="Հաճախորդի համար" value="1" sx={{ fontSize: { xs: "12px", sm: "14px" } }} />
                            <Tab label="Մասնագետի համար" value="2" sx={{ fontSize: { xs: "12px", sm: "14px" } }} />
                        </TabList>
                    </Box>

                    <TabPanel value="1" sx={{ p: 0 }}>
                        <div className='flex flex-col gap-5 pt-5 text-sm'>
                            <img src={clientProfile} className="border-b-2 border-gray-300"/>
                            <div className="py-3">
                                <p>Lovess հավելվածում կարող եք գտնել ամենատարբեր ոլորտների ծառայություններ։ Մեր նպատակն է թեթևացնել հաճախորդների կենցաղը, ինչպես նաև հեշտացնել ծառայություններից օգտվելու գործընթացը։ Հավելվածից օգտվելը արագ է և պարզ, իսկ պատվեր կարող եք գրանցել ցանկացած վայրից ցանկացած ժամի։</p>
                                <p>Հավելվածը ներբեռնելուց մինչև բոնուսներ կուտակելը՝ անհրաժեշտ ծառայությունների հարթակի յուրաքանչյուր քայլ մտածված է ձեր ժամանակն ու էներգիան խնայելու համար։ Ահա անհրաժեշտ քայլերն ըստ հերթականության․</p>
                            </div>

                            <div className='flex gap-3'>
                                <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold'>
                                    <span className='px-3 mt-0.5'>1</span>
                                </div>
                                <div>
                                    <p className='text-lg font-semibold pb-4'>Ներբեռնեք հավելվածը</p>
                                    <p className='text-gray-600'>Գտեք Lovess - ը App Store-ում կամ Google Play-ում, ներբեռնեք վայրկյանների ընթացքում և բացեք հաշիվ։ Մուտք գործեք ձեր պրոֆիլը և գտեք ձեզ անհրաժեշտ մասնագետներին:</p>
                                </div>
                            </div>

                            <div className='flex gap-3'>
                                <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold'>
                                    <span className='px-3 mt-0.5'>2</span>
                                </div>
                                <div>
                                    <p className='text-lg font-semibold pb-4'>Կատարեք պատվեր</p>
                                    <p className='text-gray-600'>Պատվեր ստեղծելիս տրամադրեք հնարավորինս շատ տեղեկություն, որպեսզի ծառայություն տրամադրողները տեղյակ լինեն պատվերի մանրամասներից: Պատվերը հաստատելուց հետո կարող եք դիտել հասանելի մասնագետների ցանկը։</p>
                                </div>
                            </div>

                            <div className='flex gap-3'>
                                <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold'>
                                    <span className='px-3 mt-0.5'>3</span>
                                </div>
                                <div>
                                    <p className='text-lg font-semibold pb-4'>Հետևեք պատվերին սկզբից մինչև վերջ</p>
                                    <p className='text-gray-600'>Պատվերի սկզբից մինչև ավարտ հավելվածը հնարավորություն է տալիս ստանալ թարմացումներ իրական ժամանակում։
                                        Ստացեք ծանուցումներ աշխատանքի սկզբի և ընթացքի մասին և դիտեք «առաջ և հետո»-ի լուսանկարները՝ համոզվելու համար, որ կատարված աշխատանքը որակյալ է։</p>
                                </div>
                            </div>

                            <div className='flex gap-3'>
                                <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold'>
                                    <span className='px-3 mt-0.5'>4</span>
                                </div>
                                <div>
                                    <p className='text-lg font-semibold pb-4'>Բոնուսներ և միավորներ</p>
                                    <p className='text-gray-600'>Յուրաքանչյուր պատվերից դուք կստանաք միավորներ, որոնք կարող եք օգտագործել հետագա պատվերների համար։ Հրավիրեք ձեր ընկերներին միանալ Lovess-ին և ստացեք բոնուսներ, երբ նրանք կատարեն իրենց առաջին պատվերը։ Օգտագործեք ձեր հավաքած միավորները հաջորդ պատվերն ամբողջությամբ կամ մասամբ վճարելու համար։</p>
                                </div>
                            </div>

                            <div className='flex gap-3'>
                                <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold'>
                                    <span className='px-3 mt-0.5'>5</span>
                                </div>
                                <div>
                                    <p className='text-lg font-semibold pb-4'>Վայելեք հավելվածը և խնայեք ձեր ժամանակը</p>
                                    <p className='text-gray-600'>Ձեր կենցաղային գործերի մասին կհոգանք մենք, իսկ ձեր ժամանակը դուք կվայելեք՝ ինչպես ցանկանաք։ Lovess-ի շնորհիվ ձեր խնդիրները լուծվում են, իսկ դուք հասցնում եք վայելել կյանքը։</p>
                                </div>
                            </div>
                        </div>
                    </TabPanel>

                    <TabPanel value="2" sx={{ p: 0 }}>
                        <div className='flex flex-col gap-5 pt-5 text-sm'>
                            <img src={workerProfile} className="border-b-2 border-gray-300"/>
                            <p className="py-3">Lovess - ի հետ համագործակցելը բիզնեսներին բացառիկ հնարավորություն է ընձեռում առաջարկել իրենց ծառայությունները մեծ լսարանի։ Մենք խրախուսում ենք թե՛ մեծ թե՛ փոքր բիզնեսներին գրանցվել և սկսել արդյունավետ համագործակցություն մեր հարթակի հետ։</p>

                            <div className='flex gap-3'>
                                <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold'>
                                    <span className='px-3 mt-0.5'>1</span>
                                </div>
                                <div>
                                    <p className='text-lg font-semibold pb-4'>Ներբեռնեք հավելվածը</p>
                                    <p className='text-gray-600'>Գտեք Lovess - ը App Store-ում կամ Google Play-ում, ներբեռնեք վայրկյանների ընթացքում և բացեք հաշիվ։ Մուտք գործեք ձեր պրոֆիլը և գտեք ձեզ անհրաժեշտ մասնագետներին:</p>
                                </div>
                            </div>

                            <div className='flex gap-3'>
                                <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold'>
                                    <span className='px-3 mt-0.5'>2</span>
                                </div>
                                <div>
                                    <p className='text-lg font-semibold pb-4'>Ստեղծեք մասնագետի հաշիվ</p>
                                    <p className='text-gray-600'>Ձեր պրոֆիլը ձեր այցեքարտն է՝ ցույց տվեք հաճախորդներին, թե ինչու պետք է ընտրեն հենց ձեզ։ Նշեք ձեր փորձը և մասնագիտացումը ճիշտ հաճախորդներին գրավելու համար։ Ներբեռնեք ձեր լիցենզիաները, վերապատրաստման վկայականները կամ նախորդ աշխատանքների լուսանկարները։</p>
                                </div>
                            </div>

                            <div className='flex gap-3'>
                                <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold'>
                                    <span className='px-3 mt-0.5'>3</span>
                                </div>
                                <div>
                                    <p className='text-lg font-semibold pb-4'>Ստացեք ձեր առաջին պատվերը</p>
                                    <p className='text-gray-600'>Ուսումնասիրեք հասանելի պատվերները՝ ըստ ձեր հմտությունների և գրաֆիկի։ Ընտրեք այն առաջադրանքները, որոնք համապատասխանում են ձեր փորձին և գտնվելու վայրին։ Lovess - ը օգնում է մասնագետներին արագ կապ հաստատել ճիշտ հաճախորդների հետ։ Ընտրելուց հետո հաստատեք պատվերը և կապվեք հաճախորդի հետ հավելվածում։</p>
                                </div>
                            </div>

                            <div className='flex gap-3'>
                                <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold'>
                                    <span className='px-3 mt-0.5'>4</span>
                                </div>
                                <div>
                                    <p className='text-lg font-semibold pb-4'>Տեղյակ պահեք հաճախորդներին յուրաքանչյուր քայլի մասին</p>
                                    <p className='text-gray-600'>Հավելվածում կարող եք կիսվել աշխատանքի ընթացքի մասին թարմացումներով, լուսանկարներով կամ նշումներով։ Հաճախորդը կարող է իրական ժամանակում հետևել փոփոխություններին։</p>
                                </div>
                            </div>

                            <div className='flex gap-3'>
                                <div className='w-8 h-8 border-2 border-[#9845FE] rounded-full grid place-content-center text-[18px] text-[#9845FE] font-semibold'>
                                    <span className='px-3 mt-0.5'>5</span>
                                </div>
                                <div>
                                    <p className='text-lg font-semibold pb-4'>Ստացեք միավորներ և բոնուսներ</p>
                                    <p className='text-gray-600'>Հրավիրեք գործընկերներին միանալ Lovess-ին և ընդլայնել վստահելի մասնագետների համայնքը։ Յուրաքանչյուր հաջող պատվերի կամ հրավերի համար դուք վաստակում եք միավորներ, որոնք կարող եք փոխանակել բոնուսների, զեղչերի կամ հավելվածի կողմից առաջարկվող այլ հնարավորությունների հետ։ Որքան շատ եք աշխատում, այնքան շատ բոնուս եք կուտակում։</p>
                                </div>
                            </div>
                        </div>
                    </TabPanel>
                </TabContext>
            </Box>
        </div>
    );
}

export default HomeTabContext