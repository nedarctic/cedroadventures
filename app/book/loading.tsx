import { mohave } from "../fonts";

export default function Loading() {
    return (
        <div className="flex justify-center items-center h-screen bg-[#603813]">
            <p className={`mt-4 text-white font-medium ${mohave.className}`}>Trip Booking Page Loading</p>
        </div>
    );
}
