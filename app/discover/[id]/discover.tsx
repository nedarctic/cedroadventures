import Link from "next/link";
import { attractionsData } from "@/app/lib/data";
import { mohave } from "@/app/fonts";

interface DiscoverProps {
    id: string;
}

export default function Discover({ id }: DiscoverProps) {
    const index = parseInt(id);

    if (isNaN(index) || index < 0 || index >= attractionsData.length) {
        return <p>Data not found</p>;
    }

    const attraction = attractionsData[index];

    return (
        <div
            className="bg-cover bg-center w-full min-h-screen flex flex-col justify-center items-center space-y-10 px-8 lg:px-20 my-auto pt-32 pb-16"
            style={{ backgroundImage: `url('${attraction.path}')` }}
        >
            <p className={`${mohave.className} font-bold md:text-[35px] sm:text-[30px] text-[28px] lg:text-[40px] text-white text-center`}>
                Discover {attraction.destination}
            </p>
            <div className="flex flex-col justify-center items-start space-y-8 w-auto bg-black bg-opacity-50 rounded-lg px-4 lg:px-16 py-4 lg:py-10">
                <p className={`${mohave.className} text-white font-normal text-[16px] lg:text-[18px] text-left`}>
                    {attraction.info}
                </p>
                <Link
                    href={`/book?destination=${attraction.destination}`}
                    className={`bg-[#F0A823] rounded-lg text-white ${mohave.className} text-[16px] lg:text-[18px] p-4`}
                >
                    Book this Trip
                </Link>
            </div>
        </div>
    );
}
