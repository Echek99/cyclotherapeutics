"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ChevronDown } from "lucide-react";

export default function HeroSection() {
    return (
        <section className="relative min-h-screen w-full overflow-hidden flex items-center bg-cyclo-navy">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="/info-images/research-lab-data.png"
                    alt="Clinical Research Lab Background"
                    fill
                    className="object-cover"
                    priority
                />
                {/* Corporate Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-cyclo-navy via-cyclo-navy/90 to-cyclo-navy/60" />
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-[0.03]" />
            </div>

            <div className="relative z-10 max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center w-full pt-32 md:pt-40 lg:pt-0">

                {/* Left: Typography & Content */}
                <div className="lg:col-span-7 flex flex-col items-start text-left">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    >
                        <div className="flex items-center gap-4 mb-8">
                            <span className="h-[2px] w-12 bg-cyclo-teal"></span>
                            <span className="text-cyclo-teal font-bold font-mono text-sm tracking-widest uppercase">
                                Precision Medicine
                            </span>
                        </div>

                        <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter text-white leading-[1.1] mb-8">
                            Restoring <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyclo-teal to-blue-400">
                                Cellular Flow
                            </span>
                        </h1>

                        <p className="text-xl md:text-2xl text-slate-300 font-light max-w-xl leading-relaxed mb-12 border-l-4 border-cyclo-teal pl-6">
                            Pioneering cyclodextrin therapeutics to target the root cause of
                            <strong className="text-white block mt-2">Niemann-Pick Type C & Alzheimer's Disease</strong>
                        </p>

                        <div className="flex flex-wrap gap-6">
                            <Link href="/science">
                                <motion.div
                                    animate={{ scale: [1, 1.02, 1] }}
                                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                                    className="group relative px-8 py-4 bg-cyclo-teal text-cyclo-navy font-bold text-lg tracking-tight overflow-hidden rounded-sm shadow-xl hover:shadow-2xl hover:bg-white transition-all"
                                >
                                    <span className="relative z-10 flex items-center gap-2">
                                        Our Science <ArrowRight className="w-5 h-5 text-cyclo-navy group-hover:text-cyclo-teal transition-colors" />
                                    </span>
                                </motion.div>
                            </Link>

                            <Link href="/pipeline" className="flex items-center gap-3 px-8 py-4 border border-white/20 text-white font-bold rounded-sm hover:bg-white/10 transition-colors backdrop-blur-sm">
                                <span>View Pipeline</span>
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse ring-2 ring-green-500/30" />
                            </Link>
                        </div>
                    </motion.div>
                </div>

                {/* Right: Floating Molecule */}
                <div className="lg:col-span-5 relative h-[400px] md:h-[600px] flex items-center justify-center mt-12 lg:mt-0">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, delay: 0.2 }}
                        className="relative w-full h-full flex items-center justify-center"
                    >
                        {/* 3D Icon Container */}
                        <div className="relative w-full max-w-[300px] md:max-w-[500px] h-[300px] md:h-[600px] animate-[float_6s_ease-in-out_infinite]">
                            {/* Glow from behind */}
                            <div className="absolute inset-0 bg-cyclo-teal/20 blur-3xl rounded-full" />

                            <Image
                                src="/images/CYTH_Icon_Float.png"
                                alt="Trappsol Cyclo Systemic Delivery"
                                fill
                                className="object-contain drop-shadow-2xl brightness-110 contrast-125"
                                priority
                            />
                        </div>

                        <div className="absolute bottom-0 right-0 lg:bottom-10 text-right">
                            <p className="text-xs md:text-sm font-mono text-cyclo-teal font-bold uppercase tracking-wider">Dual Delivery Mechanism</p>
                            <p className="text-2xl md:text-4xl font-bold text-white tracking-widest">SYSTEMIC & CNS</p>
                        </div>
                    </motion.div>
                </div>

            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, y: [0, 10, 0] }}
                transition={{ delay: 2, duration: 2, repeat: Infinity }}
                className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/50"
            >
                <ChevronDown className="w-6 h-6" />
            </motion.div>
        </section>
    );
}
