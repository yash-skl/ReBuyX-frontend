"use client";

import Image from "next/image";
import { useState } from "react";

const slides = [
    {
        title: "Sell Your Old Phone",
        highlight: "Instantly",
        desc: "Get the best price for your old devices.",
        image: "/phone1.png"
    }, {
        title: "Upgrade your device",
        highlight: "Easily",
        desc: "Exchange and upgrade without hassle.",
        image: "/phone2.png"
    }
]

export default function Hero() {
    const [index, setIndex] = useState(0);

    const prevSlide = () => {
        setIndex((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
    }

    const nextSlide = () => {
        setIndex((prev) => (prev === slides.length - 1 ? 0 : prev + 1));
    }

    const slide = slides[index];
    return (
        <section className="relative bg-black text-white min-h-[90vh] flex items-center overflow-hidden">

            {/* LEFT BUTTON */}
            <button
                onClick={prevSlide}
                className="absolute left-0 top-1/2 -translate-y-1/2 text-4xl px-4 z-20 hover:scale-110"
            >
                ❮
            </button>

            {/* RIGHT BUTTON */}
            <button
                onClick={nextSlide}
                className="absolute right-0 top-1/2 -translate-y-1/2 text-4xl px-4 z-20 hover:scale-110"
            >
                ❯
            </button>

            <div className="w-full max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between">

                {/* TEXT */}
                <div className="flex-1 space-y-6 text-left">
                    <h1 className="text-5xl md:text-6xl font-bold leading-tight">
                        {slide.title} <br />
                        <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                            {slide.highlight}
                        </span>
                    </h1>

                    <p className="text-gray-400 max-w-md">
                        {slide.desc}
                    </p>

                    <div className="flex gap-4">
                        <button className="bg-blue-600 px-6 py-3 rounded-lg">
                            Sell Now
                        </button>
                        <button className="border px-6 py-3 rounded-lg">
                            Learn More
                        </button>
                    </div>
                </div>

                {/* IMAGE */}
                <div className="flex-1 flex justify-center">
                    <Image
                        src={slide.image}
                        alt="phone"
                        width={400}
                        height={400}
                        className="object-contain"
                    />
                </div>
            </div>
        </section>
    );
}