"use client";

import { useRouter } from "next/navigation";
import { mohave } from "../fonts";
import React, { useState, useEffect } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { attractionsData } from "../lib/data";
import { FormData } from "../lib/types";
import { useSearchParams } from "next/navigation";

// import { useMutation } from "@apollo/client";
// import { CREATE_BOOKING } from "@/graphql/mutations";

export default function Book() {
    const searchParams = useSearchParams();

    const preselectedDestination = searchParams.get("destination") || "";

    const [modalState, setModalState] = useState<"success" | "loading" | "error" | null>(null);
    const [errorMessage, setErrorMessage] = useState<string | null>(null);

    // const [createBooking] = useMutation(CREATE_BOOKING, {
    //     onCompleted: () => setModalState("success"),
    //     onError: (error) => {
    //         setErrorMessage(error.message);
    //         setModalState("error");
    //     }
    // });

    const [formData, setFormData] = useState<FormData>({
        name: "",
        email: "",
        fromDate: null,
        toDate: null,
        destinations: preselectedDestination ? [preselectedDestination] : [], // Pre-fill with one destination
        customDestination: "",
    });

    useEffect(() => {
        window.scrollTo(0, 0);
        // Ensure the preselected destination is set on mount
        if (preselectedDestination) {
            setFormData((prev) => ({
                ...prev,
                destinations: [preselectedDestination],
            }));
        }
    }, [preselectedDestination]);

    const router = useRouter();  // Initialize useRouter

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleDateChange = (date: Date | null, field: "fromDate" | "toDate") => {
        setFormData({ ...formData, [field]: date });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setModalState("loading"); // set state of modal to loading

        // await createBooking({
        //     variables: {
        //         name: formData.name,
        //         email: formData.email,
        //         fromDate: formData.fromDate,
        //         toDate: formData.toDate,
        //         destinations: formData.destinations.length > 0 ? formData.destinations : null,
        //         customDestination: formData.customDestination || null
        //     }
        // });

        // setTimeout(() => {
        //     setModalState("error");
        //     setErrorMessage("Simulated error: Unable to book at this time.");
        // }, 10);

        try {
            const res = await fetch('api/book', {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });
            if (res.ok) {
                setModalState("success");
                setFormData({
                    name: "",
                    email: "",
                    fromDate: null,
                    toDate: null,
                    destinations: [],
                    customDestination: ""
                });
            } if (!res.ok) {
                const errorData = await res.json();
                setErrorMessage(errorData.message || "An unknown error occurred.");
                setModalState("error");
            }
        }
        catch (error) {
            console.error(error);
            setErrorMessage("An error occurred.");
            alert("An error occurred while submitting the form");
        }
    };

    const handleModalClose = () => {
        setModalState(null);
        if (modalState === "success") {
            router.push("/"); // Redirect to home after modal is closed
        }
    };

    const handleDestinationChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const selected = e.target.value;

        setFormData((prev) => ({
            ...prev,
            destinations: prev.destinations.includes(selected)
                ? prev.destinations.filter((d) => d !== selected) // Remove if already selected
                : [...prev.destinations, selected], // Add if not selected
        }));
    };

    return (
        <div>
            <div
                className="bg-cover bg-center w-full min-h-screen flex flex-col justify-center items-center space-y-10 px-8 pt-32 pb-20"
                style={{ backgroundImage: `url('/booktripbg.png')` }}
            >
                <p className={`${mohave.className} font-semibold md:text-[35px] sm:text-[30px] text-[28px] lg:text-[40px] text-white`}>Book a Trip</p>

                <div className="flex flex-col justify-center items-center w-full">

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <p className={`${mohave.className} font-normal italic text-sm lg:text-md text-white`}>
                            Your next adventure starts here. Book your spot today! 🚀</p>
                        {/* Name */}
                        <div>
                            <label className={`block text-sm font-medium text-white ${mohave.className}`}>Name</label>
                            <input
                                type="text"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                                placeholder="Name"
                                className={`rounded-lg bg-white text-black px-4 py-2 w-full ${mohave.className} font-thin text-md`}
                            />
                        </div>

                        {/* Email */}
                        <div>
                            <label className={`block text-sm font-medium text-white ${mohave.className}`}>Email</label>
                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                                placeholder="Email"
                                className={`rounded-lg bg-white text-black px-4 py-2 w-full ${mohave.className} font-thin text-md`}
                            />
                        </div>

                        {/* From Date Field */}
                        <div>
                            <label className={`block text-sm font-medium text-white ${mohave.className}`}>From</label>
                            <DatePicker
                                selected={formData.fromDate}
                                onChange={(date) => handleDateChange(date, "fromDate")}
                                selectsStart
                                startDate={formData.fromDate}
                                endDate={formData.toDate}
                                className={`rounded-lg bg-white text-black px-4 py-2 w-full ${mohave.className} text-md`}
                                placeholderText="Start date"
                            />
                        </div>

                        {/* To Date Field */}
                        <div>
                            <label className={`block text-sm font-medium text-white ${mohave.className}`}>To</label>
                            <DatePicker
                                selected={formData.toDate}
                                onChange={(date) => handleDateChange(date, "toDate")}
                                selectsEnd
                                startDate={formData.fromDate}
                                endDate={formData.toDate}
                                minDate={formData.fromDate || undefined}
                                className={`rounded-lg bg-white text-black px-4 py-2 w-full ${mohave.className} text-md`}
                                placeholderText="End date"
                            />
                        </div>

                        <div>
                            <label className={`block text-sm font-medium text-white ${mohave.className}`}>Destination</label>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 w-full">
                                {attractionsData.map((item) => {
                                    const isSelected = formData.destinations.includes(item.destination);

                                    return (
                                        <label
                                            key={item.destination}
                                            className={`flex items-center space-x-2 cursor-pointer transition-all ${mohave.className} ${isSelected ? "text-[#F0A823] font-bold" : "text-white"
                                                }`}
                                        >
                                            <input
                                                type="checkbox"
                                                value={item.destination}
                                                checked={isSelected}
                                                onChange={handleDestinationChange}
                                                className={`w-4 h-4 cursor-pointer accent-[#F0A823] transition-all`}
                                            />
                                            <span>{item.destination} ({item.country})</span>
                                        </label>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Custom Destination Field */}
                        <div>
                            <label className={`block text-sm font-medium text-white ${mohave.className}`}>Custom Destination</label>
                            <input
                                type="text"
                                name="customDestination"
                                value={formData.customDestination}
                                onChange={handleChange}
                                placeholder="Enter a custom destination"
                                className={`rounded-lg bg-white text-black px-3 py-2 w-full ${mohave.className} text-md`}
                            />
                        </div>

                        {/* Submit Button */}
                        <button
                            type="submit"
                            className={`w-full bg-[#F0A823] text-black p-2 rounded-lg hover:bg-[#d08b1e] transition font-bold ${mohave.className}`}
                        >
                            Submit
                        </button>
                    </form>
                </div>

            </div>
            {/* Modal */}
            {modalState && (
                <div className="fixed h-full inset-0 bg-black bg-opacity-50 flex justify-center items-center">
                    <div className="bg-white lg:p-6 p-3 rounded-lg shadow-lg max-w-sm w-3/4">
                        {modalState === "loading" && (
                            <>
                                <h2 className={`lg:text-xl text-black text-lg font-semibold mb-4 ${mohave.className}`}>Processing Booking</h2>
                                <p className={`mb-6 ${mohave.className} text-black font-medium lg:text-[14px] text-[12px]`}>Please wait as we process your booking.</p>
                            </>
                        )}
                        {modalState === "error" && (
                            <>
                                <h2 className={`lg:text-xl text-black text-lg font-semibold mb-4 ${mohave.className}`}>Booking Failed!</h2>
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
                                <h2 className={`lg:text-xl text-black text-lg font-semibold mb-4 ${mohave.className}`}>Booking Successful!</h2>
                                <p className={`mb-6 ${mohave.className} text-black font-medium lg:text-[14px] text-[12px]`}>Your trip has been booked successfully. We will send you an email with further details.</p>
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
        </div>
    );
}
