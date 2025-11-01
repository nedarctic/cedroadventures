export default function Loading() {
    return (
        <div className="bg-gray-200 animate-pulse w-full h-screen flex flex-col justify-center items-center space-y-6 px-8 lg:px-20 pt-32 pb-16">
            {/* Simulated Title Loading */}
            <div className="w-3/4 lg:w-1/2 h-10 bg-gray-300 rounded-md"></div>

            {/* Simulated Content Box */}
            <div className="flex flex-col justify-center items-start space-y-6 w-auto bg-gray-300 bg-opacity-50 rounded-lg px-4 lg:px-16 py-10">
                <div className="w-5/6 h-6 bg-gray-400 rounded-md"></div>
                <div className="w-2/3 h-6 bg-gray-400 rounded-md"></div>
                <div className="w-1/2 h-6 bg-gray-400 rounded-md"></div>

                {/* Simulated Button */}
                <div className="w-32 h-10 bg-gray-500 rounded-lg"></div>
            </div>
        </div>
    );
}
