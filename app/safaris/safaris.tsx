"use client";

import { mohave, dosis } from "../fonts";
import Link from "next/link";
import Image from "next/image";
import { attractionsData } from "../lib/data";
import { useEffect } from "react";

export default function Safaris() {

    useEffect(() => {
        window.scrollTo(0, 0); // scroll to top position on load
    });

    return (
        < div className="bg-cover bg-center w-full h-full flex flex-col justify-center items-center space-y-10 px-2 my-auto lg:pt-32 pt-28 pb-10" style={{ backgroundImage: `url('/maragamedrivebg.png')` }}>
            <p className={`${mohave.className} font-bold md:text-[35px] sm:text-[30px] text-[28px] lg:text-[40px] text-white`}>Book a Trip</p>
            <p className={`${mohave.className} text-white font-normal px-12 max-w-[920px] text-center md:text-[20px] lg:text-[22px]`}>Your East African adventure starts here! Explore breathtaking destinations with Cedro Adventures. Book your dream trip today and let the journey begin!</p>
            
            {/* Trip booking map  */}
            <div className="lg:hidden grid grid-cols-2 gap-2">
                {attractionsData.map((item, index) => ( // for medium and smaller screens
                    <div
                        key={index}
                        className="bg-white border rounded-3xl w-[200px] h-[300px] flex flex-col items-center justify-between p-4">
                        <Image src={`${item["tripImgPath"]}`} alt={`${item["desc"]}`} width={200} height={0} />
                        <p className={`${mohave.className} text-black lg:text-[20px] md:text-[16px] text-[14px] font-bold text-center`}>{item["destination"]}</p>
                        <p className={`${mohave.className}  lg:text-[20px] md:text-[18px] text-[16px] text-center text-[#603813] font-bold`}>{item["country"]}</p>
                        <Link href={`/book?destination=${attractionsData[index].destination}`} className={`bg-[#F0A823] rounded-xl border ${dosis.className} flex flex-col justify-center items-center lg:p-4 md:p-3 p-2 w-full text-black lg:text-[18px] md:text-[12px] text-[10px] font-bold`}>Pick Destination</Link>
                    </div>
                ))}
            </div>

            {/* for larger screens  */}
            <div className="hidden lg:grid grid-cols-3 gap-x-4 gap-y-4">
                {attractionsData.map((item, index) => (
                    <div
                        key={index}
                        className="bg-white border rounded-3xl h-[450px] w-[300px] flex flex-col items-center justify-between p-6">
                        <Image src={`${item["tripImgPath"]}`} alt={`${item["desc"]}`} width={300} height={0} />
                        <p className={`${mohave.className} text-black lg:text-[20px] md:text-[16px] text-[14px] font-bold text-center`}>{item["destination"]}</p>
                        <p className={`${mohave.className}  lg:text-[20px] md:text-[18px] text-[16px] text-center text-[#603813] font-bold`}>{item["country"]}</p>
                        <Link href={`/book?destination=${attractionsData[index].destination}`} className={`bg-[#F0A823] rounded-xl border ${dosis.className} flex flex-col justify-center items-center lg:p-4 md:p-3 p-2 w-full text-black lg:text-[16px] md:text-[14px] text-[12px] font-bold`}>Pick Destination</Link>
                    </div>
                ))}
            </div>

            <div className="flex flex-col space-y-2 lg:self-start lg:pl-40">
                <p className={`text-white ${mohave.className} lg:text-[18px] md:text-[16px] font-bold`}>Can&apos;t find a destination you&apos;re looking for?</p>
                <Link href="/book" className={`text-[#F0A823] ${mohave.className} lg:text-[18px] md:text-[16px] font-bold`}>
                    Provide Custom Destination
                </Link>
            </div>
        </div>
    );
}