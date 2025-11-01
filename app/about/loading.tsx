import { mohave } from "../fonts";

export default function Loading() {
    return (
        <div className="flex justify-center items-center h-screen bg-[#615F36]">
            <p className={`mt-4 text-white font-medium ${mohave.className}`}>About Page Loading</p>
        </div>
    );
}