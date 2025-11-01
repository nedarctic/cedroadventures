"use client";


import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { mohave, dosis } from "./fonts";
import Link from "next/link";
import { attractionsData, whyUs, clientLogos } from "./lib/data";
// import { useMutation } from "@apollo/client";
import { HelpFormData } from "./lib/types";
// import { ASK_HELP } from "@/graphql/mutations";
import { useRouter } from "next/navigation";
import { FaTripadvisor } from "react-icons/fa";

export default function Home() {

    const router = useRouter();

    const [currentIndex, setCurrentIndex] = useState(0); // Current image in view
    const [exitingIndex, setExitingIndex] = useState(0); // Track exiting image
    const [direction, setDirection] = useState(1); // 1 for next, -1 for previous in landing page slider section
    const [isVisible, setIsVisible] = useState(true); // state tracker for elements in landing page section
    const [lastScrollY, setLastScrollY] = useState(0); // track scroll position for landing page section
    const [isViewMoreClicked, setIsViewMoreClicked] = useState(false); // state tracking for trip section
    const [tripsPage, setTripsPage] = useState(0); // current trip page

    const [modalState, setModalState] = useState<"loading" | "success" | "error" | null>(null); // State to control modal visibility
    const [errorMessage, setErrorMessage] = useState<string | null>();
    const [helpLoading, setHelpLoading] = useState(false);

    const [helpFormData, setHelpFormData] = useState<HelpFormData>({
        name: "",
        email: "",
        message: "",
    });

    // const [askHelp] = useMutation(ASK_HELP, {
    //   onCompleted: () => setModalState("success"),
    //   onError: (error) => {
    //     setErrorMessage(error.message);
    //     setModalState("error");
    //   }
    // });

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setModalState("loading"); // Set modal state to loading
        setHelpLoading(true);

        // await askHelp({
        //   variables: {
        //     name: helpFormData.name,
        //     email: helpFormData.email,
        //     message: helpFormData.message
        //   }
        // });

        try {
            const response = await fetch("/api/help", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(helpFormData),
            });

            if (response.ok) {
                setModalState("success")
                setHelpFormData({ name: "", email: "", message: "" }); // Reset form
            } if (!response.ok) {
                const errorData = await response.json();
                setErrorMessage(errorData.message || "An unknown error occurred.");
                setModalState("error");
            }
        } catch (error) {
            console.error("Submit error:", error);
            setModalState("error");
            setErrorMessage("An error occurred");
        } finally {
            setHelpLoading(false);
        }
    };

    const handleModalClose = () => {
        setModalState(null);
        if (modalState === "success") {
            router.push("/"); // Redirect to home after modal is closed
        }
    };

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setHelpFormData({ ...helpFormData, [e.target.name]: e.target.value });
    };

    // Detect scroll direction
    useEffect(() => {
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            if (currentScrollY === 0) {
                // User is at the top of the page, show the elements
                setIsVisible(true);
            } else {
                // User has scrolled down, hide the elements
                setIsVisible(false);
            }

            setLastScrollY(currentScrollY);
        };

        window.addEventListener("scroll", handleScroll);
        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, [lastScrollY]);

    // Handle next button for landing page slider
    const goToNext = useCallback(() => {
        setDirection(1);
        setExitingIndex(currentIndex); // Store the outgoing image
        setCurrentIndex((prev) => (prev + 1) % attractionsData.length);
    }, [currentIndex]);

    // Handle next button for landing page slider
    const goToPrevious = () => {
        setDirection(-1);
        setExitingIndex(currentIndex); // Store the outgoing image
        setCurrentIndex((prev) => (prev - 1 + attractionsData.length) % attractionsData.length);
    };

    // handle view more button for book a trip section
    const viewMoreTripsHandler = () => {
        setIsViewMoreClicked(true);
        setTripsPage(tripsPage + 1);
    }

    // handle back button for book a trip section
    const backViewMoreHandler = () => {
        setTripsPage(tripsPage - 1);
    }

    // automatic timer for sliding landing page backgrounds
    useEffect(() => {
        const interval = setInterval(() => {
            goToNext();
        }, 3000);

        return () => clearInterval(interval);
    }, [goToNext]);

    return (
        <div className="flex flex-col justify-center items-center">

            {/* Landing page section  */}
            <div className="relative w-full h-screen lg:h-[600px] overflow-hidden bg-black flex justify-center items-center">

                {/* Landing page image sliding section  */}
                <div className="relative w-full h-full">
                    <AnimatePresence custom={direction} mode="sync">
                        {/* Incoming Image */}
                        <motion.div
                            key={currentIndex}
                            custom={direction}
                            initial={{ x: direction === 1 ? "100%" : "-100%" }}
                            animate={{ x: "0%" }}
                            exit={{ x: direction === 1 ? "-100%" : "100%" }}
                            transition={{ duration: 0.5, ease: "easeInOut" }}
                            style={{ backgroundImage: `url(${attractionsData[currentIndex]["path"]})` }}
                            className="absolute w-full h-full bg-cover bg-center" />

                        {/* Outgoing Image */}
                        {exitingIndex !== null && (
                            <motion.div
                                key={`exit-${exitingIndex}`}
                                initial={{ x: 0 }}
                                animate={{ x: direction === 1 ? "-100%" : "100%" }}
                                transition={{ duration: 0.5, ease: "easeInOut" }}
                                style={{ backgroundImage: `url(${attractionsData[exitingIndex]["path"]})` }}
                                className="absolute w-full h-full bg-cover bg-center"
                            />
                        )}
                    </AnimatePresence>
                </div>
                {/* elipses  */}
                <motion.div
                    className="flex justify-center items-center absolute md:bottom-20 bottom-16 transition-opacity"
                    animate={{ opacity: isVisible ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <ul className="flex space-x-1">{attractionsData.map((image, index) => (
                        <li key={index}><div className={`lg:h-3 md:h-2 h-2 lg:w-3 md:w-2 w-2 border border-white rounded-full ${currentIndex === index ? "bg-white" : "bg-transparent"}`}></div></li>
                    ))}
                    </ul>
                </motion.div>

                {/* Buttons */}
                <motion.div
                    className="flex justify-center items-center space-x-6 absolute bottom-6 transition-opacity"
                    animate={{ opacity: isVisible ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <Image
                        src="/leftbtn.svg"
                        alt="Left button"
                        width={50}
                        height={50}
                        onClick={goToPrevious}
                        className="md:block hidden"
                    />
                    <Image
                        src="/rightbtn.svg"
                        alt="Right button"
                        width={50}
                        height={50}
                        onClick={goToNext}
                        className="md:block hidden"
                    />
                </motion.div>

                {/* left and right buttons for medium screens and below */}
                <motion.div
                    className="absolute right-4 top-1/2 transition-opacity"
                    animate={{ opacity: isVisible ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                ><Image src="/rightbtn.svg" alt="Right button" width={50} height={50} onClick={goToNext} className="md:hidden flex" /></motion.div>

                <motion.div
                    className="absolute left-4 top-1/2 transition-opacity"
                    animate={{ opacity: isVisible ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                ><Image src="/leftbtn.svg" alt="Left button" width={50} height={50} onClick={goToPrevious} className="md:hidden flex" /></motion.div>


                {/* Left Side Info */}
                <motion.div
                    className="flex flex-col justify-center items-start md:space-y-3 sm:space-y-2 space-y-1 lg:space-y-4 absolute lg:left-28 lg:top-1/3 md:top-[250px] bottom-20 left-8 transition-opacity lg:w-1/3"
                    animate={{ opacity: isVisible ? 1 : 0 }}
                    transition={{ duration: 0.3 }}
                >
                    <Link href={"https://www.tripadvisor.co.uk/Attraction_Review-g294207-d32985892-Reviews-Cedro_Adventures-Nairobi.html"} target="_blank" className={`${mohave.className} text-white text-lg md:text-xl gap-2 flex flex-row items-center justify-center underline`}><FaTripadvisor size={24} className="text-white text-lg" />TripAdvisor</Link>
                    <Link className={`${mohave.className} text-white rounded-md text-lg md:text-xl`} href="/about/#traLicense">TRA License No. TRA1/47/C01/77543</Link>
                    <p className={`${mohave.className} text-[#F0A823] lg:text-2xl md:text-lg sm:text-md text-md`}>{attractionsData[currentIndex]["country"].toUpperCase()}</p>
                    <p className={`${mohave.className} text-white lg:text-6xl md:text-4xl sm:text-2xl text-lg`}>{attractionsData[currentIndex]["destination"].toUpperCase()}</p>
                    <p className={`${mohave.className} text-white font-light italic h-20 text-md`}>{attractionsData[currentIndex]["desc"]}</p>
                    <Link href={`/discover/${attractionsData[currentIndex]["id"]}`} className={`${mohave.className} font-normal text-white lg:text-[18px] md:text-[16px] bg-[#603813] rounded-md lg:p-4 py-3 px-4`}>Discover {attractionsData[currentIndex]["alias"]}</Link>
                </motion.div>

                {/* Quick booking form  */}
                <form onSubmit={handleSubmit}>
                    <motion.div
                        className="flex-col justify-center lg:flex hidden items-center lg:p-6 md:p-4 lg:rounded-3xl md:rounded-lg bg-[#603813] lg:space-y-2 md:space-y-1 absolute lg:right-28 md:right-24 lg:top-1/3 md:top-1/4 transition-opacity w-[320px]"
                        animate={{ opacity: isVisible ? 0.8 : 0 }}
                        transition={{ duration: 0.3 }}
                    >

                        <motion.p animate={{ opacity: isVisible ? 1 : 0 }} className={`${mohave.className} font-semibold lg:text-lg md:text-base text-white`}>Booking Form</motion.p>

                        <p className={`${mohave.className} font-thin italic text-sm text-white w-3/4 text-wrap`}>Kindly provide your details to help us serve you better & faster</p>

                        <input
                            type="text"
                            name="name"
                            required
                            placeholder="Name"
                            value={helpFormData.name}
                            onChange={handleChange}
                            className={`rounded-lg bg-white text-black px-4 py-2 w-3/4 ${mohave.className} font-thin text-md`}
                        />
                        <input
                            type="email"
                            name="email"
                            required
                            placeholder="Email"
                            value={helpFormData.email}
                            onChange={handleChange}
                            className={`rounded-lg bg-white text-black px-4 py-2 w-3/4 ${mohave.className} font-thin text-sm`}
                        />
                        <p className={`${mohave.className} font-thin italic text-sm text-white`}>How may we help you?</p>
                        <input
                            type="text"
                            name="message"
                            required
                            placeholder="Message"
                            value={helpFormData.message}
                            onChange={handleChange}
                            className={`rounded-lg bg-white text-black px-4 py-2 w-3/4 ${mohave.className} font-thin text-sm`}
                        />
                        <button type="submit" className={`${mohave.className} bg-[#F0A823] hover:bg-[#d08b1e] px-4 py-2 w-3/4 rounded-lg text-white font-medium`} >{helpLoading ? "Sending message" : "Let us help you!"}</button>
                    </motion.div>
                </form>

                {/* page number  */}
                <div className="sm:flex hidden flex-col items-center justify-end space-y-0 absolute right-1 bottom-1">
                    <p className={`${mohave.className} font-normal text-white text-[40px] sm:text-[60px] md:text-[80px] lg:text-[100px]`}>
                        {currentIndex < 9 ? `0${currentIndex + 1}` : currentIndex + 1}
                    </p>
                </div>

                {/* long line  */}
                <div className="sm:flex hidden flex-col items-center justify-end space-y-0 absolute right-1 bottom-3">
                    <Image src="/longline.svg" alt="Long line" width={420} height={0} />
                </div>
            </div>


            {/* Trip booking section */}
            <div className="bg-cover bg-center w-full h-full flex flex-col justify-center space-y-10 px-2 my-auto py-[50px]" style={{ backgroundImage: `url('/maragamedrivebg.png')` }}>
                <p className={`${mohave.className} font-bold md:text-[35px] sm:text-[30px] text-[28px] lg:text-[40px] self-center text-white`}>Book a Trip</p>

                {/* Trip booking 4-list for medium and small screen sizes  */}
                <div className="flex flex-col space-y-6 justify-center items-center">
                    <div className="lg:hidden grid grid-cols-2 gap-2">
                        {attractionsData.slice(0, 4).map((item, index) => ( // for medium and smaller screens
                            <div
                                key={index}
                                className="bg-white border rounded-3xl lg:h-[450px] lg:w-3/12 md:h-[300px] md:w-[200px] w-[190px] h-[300px] flex flex-col items-center justify-between p-6">
                                <Image src={`${item["tripImgPath"]}`} alt={`${item["desc"]}`} width={200} height={0} />
                                <p className={`${mohave.className} text-black lg:text-[20px] md:text-[16px] text-[14px] font-bold text-center`}>{item["destination"]}</p>
                                <p className={`${mohave.className}  lg:text-[20px] md:text-[18px] text-[16px] text-center text-[#603813] font-bold`}>{item["country"]}</p>
                                <Link href={`/book?destination=${attractionsData[index].destination}`} className={`bg-[#F0A823] rounded-xl border ${dosis.className} flex flex-col justify-center items-center lg:p-4 md:p-3 p-2 w-full text-black lg:text-[18px] md:text-[12px] text-[10px] font-bold`}>Pick Destination</Link>
                            </div>
                        ))}
                    </div>
                    {/* Trip booking slider  */}
                    <div className="lg:flex space-x-10 items-center justify-center hidden">
                        <AnimatePresence custom={tripsPage} mode="popLayout">
                            {attractionsData.slice((tripsPage == 0 ? 0 : (tripsPage == 1 ? 3 : (tripsPage == 2 ? 6 : (tripsPage == 3 ? 9 : 0)))), (tripsPage == 0 ? 3 : (tripsPage == 1 ? 6 : (tripsPage == 2 ? 9 : (tripsPage == 3 ? 10 : 0))))).map((item, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ x: isViewMoreClicked ? 1 : 0 }}
                                    animate={{ x: 0 }}
                                    className="bg-white border rounded-3xl lg:h-[450px] lg:w-[300px] md:h-[300px] md:w-[200px] flex flex-col items-center justify-between p-6">
                                    <Image src={`${item["tripImgPath"]}`} alt={`${item["desc"]}`} width={300} height={0} className="hidden lg:flex" />
                                    <p className={`${mohave.className} text-black lg:text-[20px] md:text-[16px] text-[14px] font-bold text-center`}>{item["destination"]}</p>
                                    <p className={`${mohave.className}  lg:text-[20px] md:text-[18px] text-[16px] text-center text-[#603813] font-bold`}>{item["country"]}</p>
                                    <Link href={`/book?destination=${tripsPage === 0 ? attractionsData[index].destination : (tripsPage === 1 ? attractionsData[index + 3].destination : (tripsPage === 2 ? attractionsData[index + 6].destination : (tripsPage === 3 ? attractionsData[index + 9].destination : "")))}`} className={`bg-[#F0A823] rounded-xl border ${dosis.className} flex flex-col justify-center items-center lg:p-4 md:p-3 p-2 w-full text-black lg:text-[16px] md:text-[14px] text-[12px] font-bold`}>Pick Destination</Link>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </div>
                    <Link href="/safaris"><p className={`${mohave.className} lg:hidden lg:text-[20px] md:text-[18px] text-[16px] text-[#F0A823] font-bold`}>View More Trips</p></Link>
                </div>

                {/* Trip booking page left button  */}
                <div className={`lg:flex hidden flex-col space-y-4 justify-center items-center absolute left-6 ${tripsPage == 0 ? "lg:hidden" : "lg:flex"}`}>
                    <p className={`${mohave.className} font-bold lg:text-[20px] md:text-[18px] text-[16px] justify-self-center text-[#F0A823]`}>Back</p>
                    <Image
                        src="/leftbtn.svg"
                        alt="Left button"
                        width={50}
                        height={50}
                        onClick={backViewMoreHandler}
                    />
                </div>

                {/* Trip booking page right button  */}
                <div className={`lg:flex hidden flex-col space-y-4 justify-center items-center absolute right-6 ${tripsPage == 3 ? "lg:hidden" : "lg:flex"}`}>
                    <p className={`${mohave.className} font-bold lg:text-[20px] md:text-[18px] text-[16px] self-center text-[#F0A823]`}>View More</p>
                    <Image
                        src="/rightbtn.svg"
                        alt="Right button"
                        width={50}
                        height={50}
                        onClick={viewMoreTripsHandler}
                    />
                </div>
            </div>

            {/* Top destinations section */}
            <div id="destinations" className="bg-cover bg-center w-full h-full flex flex-col justify-center items-center space-y-10 px-1 my-auto py-16 bg-[#CEC4B1]">
                <p className={`${mohave.className} font-bold md:text-[35px] sm:text-[30px] text-[28px] lg:text-[40px] self-center text-[#603813]`}>Top Destinations</p>
                <div className="columns-1 sm:columns-2 md:columns-3 gap-4 lg:p-4 sm:p-2 md:p-3 p-1">
                    {attractionsData.map((image, index) => (
                        <div key={index} className="mb-2 md:mb-4 break-inside-avoid;">
                            <div className="flex flex-col items-center">
                                {/* Image */}
                                <Image
                                    src={image.destPath}
                                    alt={image.destination}
                                    width={400}
                                    height={0}
                                    className="w-auto rounded-lg shadow-2xl"
                                />
                                {/* Text Overlay */}
                                <div className="flex flex-col px-3 py-1 lg:-mt-32 -mt-28 lg:ml-32 ml-16 z-10">
                                    <p className={`${mohave.className} text-white md:text-md lg:text-lg text-[18px] font-normal`}>
                                        {image.destination}
                                    </p>
                                    <p className={`${mohave.className} text-[#F0A823] text-[16px] lg:text-xl font-normal`}>
                                        {image.country}
                                    </p>
                                    <Link className={`${mohave.className} lg:p-3 p-2 bg-[#F0A823] flex flex-col items-center justify-center font-semibold rounded-lg text-[16px]`} href={`/discover/${index}`}>View Trip</Link>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Our clients section */}
            <div
                id="ourClients"
                className="bg-cover bg-center w-full flex flex-col items-center justify-center space-y-8 py-16 px-4 bg-[#745539] overflow-hidden"
            >
                <p
                    className={`${mohave.className} font-bold text-[28px] sm:text-[30px] md:text-[35px] lg:text-[40px] text-white`}
                >
                    Associations
                </p>

                {/* Sliding logos wrapper */}
                <div className="relative w-full max-w-7xl overflow-hidden">
                    <div className="flex animate-slide gap-8">
                        {/* Duplicate the logos for seamless looping */}
                        {[...clientLogos, ...clientLogos, ...clientLogos].map((logo, index) => (
                            <div
                                key={index}
                                className="w-[70px] sm:w-[80px] md:w-[100px] lg:w-[120px] xl:w-[140px] flex-shrink-0 flex justify-center items-center"
                            >
                                <Link href={logo.href} target="_blank">
                                <Image
                                    src={logo.path}
                                    alt={logo.alt}
                                    width={150}
                                    height={50}
                                    className="w-full h-auto object-contain"
                                />
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </div>



            {/* Why us section */}
            <div id="whyUs" className="bg-cover bg-center w-full h-full flex flex-col justify-center items-center space-y-10 py-16 px-2 my-auto bg-[#CEC4B1]">
                <p className={`${mohave.className} font-bold md:text-[35px] sm:text-[30px] text-[28px] lg:text-[40px] self-center text-[#603813]`}>Why Us?</p>
                <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-3 gap-1">
                    {whyUs.map((item, index) => (
                        <div key={index} className="bg-[#603813] lg:h-60 md:h-56 md:w-56 sm:w-52 sm:h-52 h-50 w-50 lg:w-60 flex flex-col rounded-lg justify-start py-8 px-2 items-center">
                            <p className={`${mohave.className} text-[16px] md:text-[16px] lg:text-[18px] text-[#F0A823]`}>{item.title}</p>
                            <p className={`${mohave.className} text-[14px] md:text-[14px] lg:text-[16px] text-white text-center`}>{item.desc}</p>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            {modalState && (
                <div className="fixed h-full inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white lg:p-6 p-3 rounded-lg shadow-lg max-w-sm w-3/4">
                        {modalState === "loading" && (
                            <>
                                <h2 className={`lg:text-xl text-lg font-semibold mb-4 ${mohave.className}`}>Sending Message</h2>
                                <p className={`mb-6 ${mohave.className} text-black font-medium lg:text-[14px] text-[12px]`}>Sending your message. Please wait.</p>
                            </>
                        )}
                        {modalState === "error" && (
                            <>
                                <h2 className={`lg:text-xl text-lg font-semibold mb-4 ${mohave.className}`}>Sending Message Failed!</h2>
                                <p className={`mb-6 ${mohave.className} text-black font-medium lg:text-[14px] text-[12px]`}>{errorMessage}</p>
                                <button
                                    onClick={handleModalClose}
                                    className={`bg-[#F0A823] text-black p-2 text-lg rounded-lg w-full hover:bg-[#d08b1e] transition font-bold ${mohave.className}`}
                                >
                                    Try Again
                                </button>
                            </>
                        )}
                        {modalState === "success" && (
                            <>
                                <h2 className={`lg:text-xl text-lg font-semibold mb-4 ${mohave.className}`}>Sending Successful!</h2>
                                <p className={`mb-6 ${mohave.className} text-black font-medium lg:text-[14px] text-[12px]`}>Your message has been sent successfully. Check your email for our response. Thank you!</p>
                                <button
                                    onClick={handleModalClose}
                                    className={`bg-[#F0A823] text-black p-2 text-lg rounded-lg w-full hover:bg-[#d08b1e] transition font-bold ${mohave.className}`}
                                >
                                    OK
                                </button>
                            </>
                        )}

                    </div>
                </div>
            )}

        </div >
    );
}
