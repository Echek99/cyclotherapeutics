"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";

const stories = [
    {
        id: 1,
        name: "Sarah's Journey",
        age: "12",
        condition: "NPC Type C",
        quote: "Before Trappsol, I felt like I was fading. Now, I feel like I'm coming back into focus.",
        image: "/images/patient_sarah.jpg", // Placeholder - in real app would be actual asset
        location: "Austin, TX"
    },
    {
        id: 2,
        name: "The Miller Family",
        age: "Various",
        condition: "Caregivers",
        quote: "We were told to prepare for the worst. Instead, we're planning for graduation.",
        image: "/images/patient_family.jpg",
        location: "Columbus, OH"
    },
    {
        id: 3,
        name: "Robert",
        age: "74",
        condition: "Early Alzheimer's",
        quote: "I can remember my granddaughter's name again. That is the only data point that matters to me.",
        image: "/images/patient_robert.jpg",
        location: "Surrey, UK"
    }
];

export default function EmotiveCarousel() {
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextSlide = () => {
        setCurrentIndex((prev) => (prev + 1) % stories.length);
    };

    const prevSlide = () => {
        setCurrentIndex((prev) => (prev - 1 + stories.length) % stories.length);
    };

    // Auto-advance
    useEffect(() => {
        const timer = setInterval(nextSlide, 8000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div className="relative w-full h-[80vh] min-h-[600px] overflow-hidden bg-white">
            {/* Background Image Transition */}
            <AnimatePresence mode="popLayout">
                <motion.div
                    key={stories[currentIndex].id}
                    initial={{ opacity: 0, scale: 1.1 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1.2 }}
                    className="absolute inset-0"
                >
                    {/* Fallback pattern if image is missing since we don't have real assets yet */}
                    {/* Check if image exists, else show gradient */}
                    <div className="w-full h-full bg-slate-50">
                        <Image
                            src={stories[currentIndex].image}
                            alt={stories[currentIndex].name}
                            fill
                            className="object-cover opacity-20" // Much lighter opacity for background texture feel
                            priority
                        />
                        {/* White Wash Overlay to ensure text readability */}
                        <div className="absolute inset-0 bg-white/60 backdrop-blur-[2px]" />
                    </div>
                </motion.div>
            </AnimatePresence>

            {/* Gradient Overlays (Light Mode) */}
            <div className="absolute inset-0 bg-gradient-to-t from-white via-white/50 to-transparent" />

            {/* Content Container */}
            <div className="absolute inset-0 flex items-end md:items-center justify-center pb-20 md:pb-0">
                <div className="max-w-7xl mx-auto px-6 w-full grid md:grid-cols-2 gap-12 items-end">

                    {/* Text Content */}
                    <motion.div
                        key={`content-${currentIndex}`}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="relative z-10"
                    >
                        <div className="mb-6 flex items-center gap-3">
                            <span className="px-3 py-1 text-xs font-bold uppercase tracking-widest text-cyclo-navy bg-cyclo-teal rounded-full shadow-sm">
                                Patient Stories
                            </span>
                            <span className="text-sm text-slate-500 font-mono uppercase tracking-wider">
                                {stories[currentIndex].location}
                            </span>
                        </div>

                        <h2 className="text-5xl md:text-7xl font-bold mb-8 leading-tight text-cyclo-navy drop-shadow-sm">
                            <span className="block text-2xl md:text-3xl font-light text-slate-500 mb-2">My name is {stories[currentIndex].name},</span>
                            Scanning for Hope.
                        </h2>

                        <div className="relative">
                            <Quote className="absolute -top-6 -left-6 w-12 h-12 text-cyclo-teal/20 rotate-180" />
                            <p className="text-xl md:text-2xl text-cyclo-navy/90 italic font-light leading-relaxed pl-6 border-l-4 border-cyclo-teal bg-white/50 py-2 rounded-r-lg">
                                "{stories[currentIndex].quote}"
                            </p>
                        </div>
                    </motion.div>

                    {/* Controls & Mini Nav */}
                    <div className="flex flex-col items-end gap-8 relative z-10">
                        {/* Progress Indicators */}
                        <div className="flex gap-4">
                            {stories.map((_, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => setCurrentIndex(idx)}
                                    className={`h-1 rounded-full transition-all duration-500 ${idx === currentIndex ? "w-16 bg-cyclo-teal" : "w-8 bg-slate-200 hover:bg-slate-400"
                                        }`}
                                />
                            ))}
                        </div>

                        {/* Arrows */}
                        <div className="flex gap-4">
                            <button
                                onClick={prevSlide}
                                className="w-14 h-14 rounded-full border border-slate-200 bg-white flex items-center justify-center text-cyclo-navy hover:bg-cyclo-navy hover:text-white hover:border-cyclo-navy transition-all duration-300 shadow-lg"
                            >
                                <ChevronLeft className="w-6 h-6" />
                            </button>
                            <button
                                onClick={nextSlide}
                                className="w-14 h-14 rounded-full bg-cyclo-teal border border-cyclo-teal flex items-center justify-center text-cyclo-navy hover:bg-white hover:border-white transition-all duration-300 shadow-lg"
                            >
                                <ChevronRight className="w-6 h-6" />
                            </button>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
}
