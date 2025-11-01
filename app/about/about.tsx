import Link from "next/link";
import { mohave } from "../fonts";
import Image from "next/image";
import { statementData, communityData, teamData, edgeData } from "../lib/data";

export default function About() {

    return (

        <div className="flex flex-col justify-center items-center">

            {/* About us & meet our team section  */}
            <div className="bg-cover bg-center w-full h-full bg-[#615F36] flex flex-col justify-center items-center space-y-10 px-12 md:px-14 lg:px-20 my-auto pt-28 pb-16">

                {/* About us info  */}
                <div className="flex flex-col space-y-8 max-w-[920px]">
                    <p className={`${mohave.className} font-bold text-[35px] self-center lg:text-[40px] text-white`}>About Us</p>
                    <p className={`${mohave.className} font-normal lg:text-[20px] text-[18px] text-white`}>Cedro Adventures is a safari company born from the passion and expertise of a young African woman who, after working with prestigious five-star hotels in Tsavo and Maasai Mara National Parks and leading travel agencies across Africa, set out to fulfill her dream—crafting unforgettable travel experiences. Inspired by the calming, sweet-scented cedar tree, Cedro embodies adventure, comfort, and authenticity, ensuring every journey is as enriching as the landscapes we explore.</p>
                    <p className={`${mohave.className} font-normal lg:text-[20px] text-[18px] text-white`}>Specializing in tailor-made safaris across East Africa, we offer wildlife safaris, hiking expeditions, and beach getaways, all designed to suit your preferences, budget, and schedule. With expert local guides, a commitment to sustainability, and a deep respect for nature and communities, we provide immersive, responsible tourism experiences that leave lasting memories while preserving Africa’s breathtaking beauty.</p>
                </div>

                {/* Meet our team section  */}
                <div className="flex flex-col justify-center items-center space-y-8">
                    <p className={`${mohave.className} font-bold md:text-[35px] text-[30px] lg:text-[40px] self-center text-white`}>Meet Our Team</p>
                    <div className="grid grid-cols-2 gap-x-2 gap-y-0 md:grid-cols-4 p-2">
                        {teamData.map((item, index) => (
                            <Link key={index} href={`${item.website}`} target="_blank">
                                <div className="p-4 flex flex-col items-center shadow-2xl bg-white bg-opacity-50 space-y-4 mb-2 rounded-lg lg:h-72 lg:w-40 h-72 w-36">
                                    {/* Image */}
                                    <Image
                                        src={item.path}
                                        alt={item.alt}
                                        width={140}
                                        height={0}
                                        className="w-auto rounded-full shadow-2xl"
                                    />

                                    {/* Description - name and designation  */}
                                    <div className="flex flex-col justify-center items-center space-y-2">
                                        <p className={`${mohave.className} text-white font-bold text-[20px] text-center`}>{item.name}</p>
                                        <p className={`${mohave.className} text-white font-light italic text-[18px] text-center`}>{item.designation}</p>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                </div>

            </div >

            {/* Mission, vision and pillars section  */}
            <div className="bg-cover bg-center w-full h-full bg-[#CEC4B1] flex flex-col justify-center items-center space-y-10 my-auto py-16">
                <div className="flex flex-col space-y-8">
                    <p className={`${mohave.className} font-bold md:text-[35px] text-[30px] lg:text-[40px] self-center text-center text-[#603813]`}>Mission, Vision & Pillars</p>
                    <div className="self-center grid grid-cols-1 md:grid-cols-3 gap-2 sm:columns-2 p-2">
                        {statementData.map((item, index) => (
                            <div key={index} className="bg-[#603813] lg:h-[400px] h-80 w-72 mb-2 flex flex-col rounded-lg lg:space-y-14 space-y-10 lg:py-8 py-4 px-4 justify-center md:justify-start items-center">
                                {/* Icon */}
                                <Image
                                    src={item.iconPath}
                                    alt={item.alt}
                                    width={80}
                                    height={0}
                                    className="w-auto rounded-lg shadow-2xl"
                                />
                                <div className="flex flex-col space-y-2 justify-center items-center">
                                    <p className={`${mohave.className} text-[18px] font-semibold text-[#F0A823]`}>{item.title}</p>
                                    <div className={`${mohave.className} text-[16px] text-white font-medium text-center`}>{item.content}</div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Our Edge Section  */}
            <div className="bg-cover bg-center w-full h-full bg-[#A29B95] flex flex-col justify-center items-center space-y-10 px-12 lg:px-20 my-auto py-10" id="ourEdge">
                <div className="flex flex-col space-y-8 max-w-[920px]">
                    <p className={`${mohave.className} font-bold md:text-[35px] sm:text-[30px] text-[28px] lg:text-[40px] self-center text-white`}>Our Edge</p>
                    <div className="flex flex-col justify-center items-start space-y-8 w-auto">
                        {edgeData.map((item, index) => (
                            <div className="flex flex-col space-y-2 mb-4" key={index}>
                                <p className={`${mohave.className} text-white font-semibold text-[20px] lg:text-[22px] text-left`}>{item.title}</p>
                                <p className={`${mohave.className} text-white font-normal text-[16px] lg:text-[18px] text-left`}>{item.content}</p>
                            </div>
                        ))}
                        <p className={`${mohave.className} text-white font-normal text-[16px] lg:text-[18px] text-left`}>We also cooperate with other listing platforms and are represented on the online African tour marketplace <Link className="text-[#603813] underline" href={"https://www.safaribookings.com/"}>SafariBookings.com.</Link></p>
                        <Link href="/book" className={`bg-[#F0A823] rounded-lg text-white ${mohave.className} text-[16px] p-4`}>Start your adventure!</Link>
                    </div>
                </div>
            </div>

            {/* Contributing to the Community Section  */}
            <div className="bg-cover bg-center w-full h-full bg-[#745539] flex flex-col justify-center items-center space-y-10 px-12 lg:px-20 my-auto py-10" id="contributingToTheCommunity">
                <div className="flex flex-col space-y-8 max-w-[920px]">
                    <p className={`${mohave.className} font-bold md:text-[35px] sm:text-[30px] text-[28px] lg:text-[40px] text-center self-center text-white`}>Contributing to the Community</p>
                    <div className="flex flex-col justify-center items-start space-y-8 w-auto">
                        {communityData.map((item, index) => (
                            <div className="flex flex-col space-y-2 mb-4" key={index}>
                                <p className={`${mohave.className} text-white font-semibold text-[20px] lg:text-[22px] text-left`}>{item.title}</p>
                                <p className={`${mohave.className} text-white font-normal text-[16px] lg:text-[18px] text-left`}>{item.desc}</p>
                            </div>
                        ))}

                        <Link href="/book" className={`bg-[#F0A823] rounded-lg text-white ${mohave.className} text-[16px] p-4`}>Start your adventure!</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}

