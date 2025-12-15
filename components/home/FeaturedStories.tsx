"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function FeaturedStories() {
    return (
        <div className="bg-cyclo-white text-cyclo-navy">
            {/* Story 1: Intergenerational / Alzheimer's Context */}
            <section className="py-6 lg:py-24 overflow-hidden">
                <div className="max-w-[1400px] mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                    {/* Visual Container */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="relative h-[500px] lg:h-[700px] rounded-2xl overflow-hidden shadow-2xl group w-full col-span-1"
                    >
                        <Image
                            src="/images/CYTH_GranandChild_Cover.png"
                            alt="Preserving Family Legacies"
                            fill
                            className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-cyclo-navy/90 via-cyclo-navy/50 to-transparent lg:bg-gradient-to-t lg:from-black/60 lg:to-transparent lg:opacity-60" />

                        {/* Mobile Overlay Content */}
                        <div className="absolute inset-0 flex flex-col justify-end p-8 lg:hidden">
                            <span className="text-cyclo-teal font-mono text-sm tracking-widest uppercase mb-4">Patient Impact</span>
                            <h2 className="text-4xl font-bold leading-tight text-white mb-6">
                                Preserving <br />
                                <span className="text-cyclo-teal">Family Legacies</span>
                            </h2>
                            <p className="text-lg text-white/80 leading-relaxed mb-6">
                                For families facing Alzheimer's, every moment of clarity is a gift.
                                We are dedicated to developing therapies that aim to slow progression
                                and protect the memories that connect generations.
                            </p>
                            <Link href="/patients" className="inline-flex items-center gap-3 text-cyclo-teal font-bold hover:gap-6 transition-all">
                                Read Patient Stories <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </motion.div>

                    {/* Desktop Content Side */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="hidden lg:block space-y-8"
                    >
                        <span className="text-cyclo-teal font-mono text-sm tracking-widest uppercase">Patient Impact</span>
                        <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                            Preserving <br />
                            <span className="text-cyclo-blue">Family Legacies</span>
                        </h2>
                        <p className="text-xl text-cyclo-navy/70 leading-relaxed max-w-lg">
                            For families facing Alzheimer's, every moment of clarity is a gift.
                            We are dedicated to developing therapies that aim to slow progression
                            and protect the memories that connect generations.
                        </p>
                        <Link href="/patients" className="inline-flex items-center gap-3 text-cyclo-teal font-bold hover:gap-6 transition-all">
                            Read Patient Stories <ArrowRight className="w-5 h-5" />
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Story 2: Pediatric / NPC Context */}
            <section className="py-6 lg:py-24 bg-gray-50 overflow-hidden">
                <div className="max-w-[1400px] mx-auto px-6 grid lg:grid-cols-2 gap-16 items-center">

                    {/* Desktop Content Side - Order switched on desktop */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="hidden lg:block order-2 lg:order-1 space-y-8"
                    >
                        <span className="text-cyclo-teal font-mono text-sm tracking-widest uppercase">Niemann-Pick Type C</span>
                        <h2 className="text-4xl md:text-6xl font-bold leading-tight">
                            Fighting for <br />
                            <span className="text-cyclo-blue">Their Future</span>
                        </h2>
                        <p className="text-xl text-cyclo-navy/70 leading-relaxed max-w-lg">
                            We stand with the brave children and families fighting NPC.
                            Our mission is to provide more than just treatment—we strive to provide
                            hope for a life full of milestones and joy.
                        </p>
                        <Link href="/patients" className="inline-flex items-center gap-3 text-cyclo-teal font-bold hover:gap-6 transition-all">
                            View Clinical Progress <ArrowRight className="w-5 h-5" />
                        </Link>
                    </motion.div>

                    {/* Visual Container */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="order-1 lg:order-2 relative h-[500px] lg:h-[700px] rounded-2xl overflow-hidden shadow-2xl group w-full"
                    >
                        <Image
                            src="/images/CYTH_kid_Bear_Cover.png"
                            alt="Hope for Children with NPC"
                            fill
                            className="object-cover transition-transform duration-1000 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-cyclo-navy/90 via-cyclo-navy/50 to-transparent lg:bg-gradient-to-t lg:from-black/60 lg:to-transparent lg:opacity-60" />

                        {/* Mobile Overlay Content */}
                        <div className="absolute inset-0 flex flex-col justify-end p-8 lg:hidden">
                            <span className="text-cyclo-teal font-mono text-sm tracking-widest uppercase mb-4">Niemann-Pick Type C</span>
                            <h2 className="text-4xl font-bold leading-tight text-white mb-6">
                                Fighting for <br />
                                <span className="text-cyclo-teal">Their Future</span>
                            </h2>
                            <p className="text-lg text-white/80 leading-relaxed mb-6">
                                We stand with the brave children and families fighting NPC.
                                Our mission is to provide more than just treatment—we strive to provide
                                hope for a life full of milestones and joy.
                            </p>
                            <Link href="/patients" className="inline-flex items-center gap-3 text-cyclo-teal font-bold hover:gap-6 transition-all">
                                View Clinical Progress <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
}
