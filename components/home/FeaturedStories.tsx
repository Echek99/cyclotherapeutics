"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FeaturedStories() {
    return (
        <div className="bg-white text-cyclo-navy">
            {/* Story 1: Intergenerational / Alzheimer's Context */}
            <section className="py-12 lg:py-24 overflow-hidden relative">
                <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center relative z-10">
                    {/* Visual Container */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative h-[400px] md:h-[500px] lg:h-[600px] rounded-sm overflow-hidden shadow-2xl shadow-slate-200/50 group w-full col-span-1"
                    >
                        <Image
                            src="/info-images/alzheimers-grandparent-child.png"
                            alt="Preserving Family Legacies"
                            fill
                            className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                    </motion.div>

                    {/* Content Side (Desktop & Mobile Stacked) */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="space-y-6 lg:space-y-8"
                    >
                        <div className="flex items-center gap-3">
                            <span className="h-px w-8 bg-cyclo-teal"></span>
                            <span className="text-cyclo-teal font-bold font-mono text-sm tracking-widest uppercase">Patient Impact</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] text-cyclo-navy">
                            Preserving <br />
                            <span className="text-cyclo-blue">Family Legacies</span>
                        </h2>

                        <blockquote className="text-xl md:text-2xl text-cyclo-navy/80 leading-relaxed italic border-l-4 border-cyclo-teal pl-6 py-2 bg-slate-50">
                            "Every moment of clarity is a gift connecting generations."
                        </blockquote>

                        <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
                            For families facing Alzheimer's, stability is everything. We are dedicated to therapies aimed at slowing progression and protecting the memories that matter most.
                        </p>

                        <Link href="/patients" className="inline-flex items-center gap-3 text-cyclo-navy font-bold hover:text-cyclo-teal hover:gap-6 transition-all border-b-2 border-transparent hover:border-cyclo-teal pb-1">
                            Read Patient Stories <ArrowRight className="w-5 h-5" />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Story 2: Pediatric / NPC Context */}
            <section className="py-12 lg:py-24 bg-slate-50 overflow-hidden">
                <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                    {/* Visual Container (Mobile Top / Desktop Right) */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="lg:hidden order-1 relative h-[400px] md:h-[500px] rounded-sm overflow-hidden shadow-2xl shadow-slate-200/50 group w-full"
                    >
                        <Image
                            src="/info-images/npc-pediatric-hope.png"
                            alt="Hope for Children with NPC"
                            fill
                            className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                    </motion.div>

                    {/* Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="order-2 lg:order-1 space-y-6 lg:space-y-8"
                    >
                        <div className="flex items-center gap-3">
                            <span className="h-px w-8 bg-cyclo-teal"></span>
                            <span className="text-cyclo-teal font-bold font-mono text-sm tracking-widest uppercase">Niemann-Pick Type C</span>
                        </div>

                        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-[1.1] text-cyclo-navy">
                            Fighting for <br />
                            <span className="text-cyclo-blue">Their Future</span>
                        </h2>

                        <blockquote className="text-xl md:text-2xl text-cyclo-navy/80 leading-relaxed italic border-l-4 border-cyclo-teal pl-6 py-2 bg-white">
                            "Hope for a life full of milestones and joy."
                        </blockquote>

                        <p className="text-lg text-slate-600 leading-relaxed max-w-lg">
                            We stand with the brave children and families fighting NPC. Our mission goes beyond treatment—it's about providing a future where they can thrive.
                        </p>

                        <Link href="/patients" className="inline-flex items-center gap-3 text-cyclo-navy font-bold hover:text-cyclo-teal hover:gap-6 transition-all border-b-2 border-transparent hover:border-cyclo-teal pb-1">
                            View Clinical Progress <ArrowRight className="w-5 h-5" />
                        </Link>
                    </motion.div>

                    {/* Visual Container (Desktop) */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="hidden lg:block order-2 relative h-[600px] rounded-sm overflow-hidden shadow-2xl shadow-slate-200/50 group w-full"
                    >
                        <Image
                            src="/info-images/npc-pediatric-hope.png"
                            alt="Hope for Children with NPC"
                            fill
                            className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
