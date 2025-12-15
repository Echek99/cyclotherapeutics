"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowLeft, Calendar, User } from "lucide-react";

export default function RafaelHoldingsContent() {
    return (
        <div className="pt-24 min-h-screen bg-cyclo-navy text-white">
            <article className="max-w-4xl mx-auto px-6 py-20">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <Link href="/" className="inline-flex items-center gap-2 text-cyclo-teal hover:text-white transition-colors mb-8 text-sm font-bold uppercase tracking-wider">
                        <ArrowLeft className="w-4 h-4" /> Back to Home
                    </Link>

                    <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                        Rafael Holdings Completes Merger with Cyclo Therapeutics Following Shareholder Approvals
                    </h1>

                    <div className="flex flex-wrap items-center gap-6 text-sm text-cyclo-white/60 mb-12 border-b border-white/10 pb-8">
                        <div className="flex items-center gap-2">
                            <Calendar className="w-4 h-4 text-cyclo-teal" />
                            <span>March 26, 2025</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <User className="w-4 h-4 text-cyclo-teal" />
                            <span>Press Release</span>
                        </div>
                    </div>

                    <div className="space-y-8 text-lg text-cyclo-white/80 leading-relaxed">
                        <p className="font-bold text-xl text-white">
                            NEWARK, N.J. and GAINESVILLE, Fla., March 26, 2025 — Rafael Holdings, Inc. (NYSE: RFL), and Cyclo Therapeutics, Inc. (NASDAQ: CYTH) today announced the closing of their business combination following approval by shareholders of both companies.
                        </p>

                        <p>
                            Rafael Holdings issued shares of its Class B common stock to Cyclo Therapeutics’ shareholders representing approximately 22% of the combined company, based on the exchange ratio in the merger agreement between the parties determined to be 0.3525. Rafael also issued warrants to purchase shares of Rafael Class B common stock to certain holders of Cyclo warrants.
                        </p>

                        <p>
                            Rafael Holdings has identified Trappsol® Cyclo™ as its lead clinical asset and looks forward to the TransportNPC™ 48-week interim analysis. TransportNPC™ is a prospective, randomized, double-blind, placebo controlled, multi-center therapeutic study in Pediatric and Adult Patients with Niemann-Pick Disease Type C1.
                        </p>

                        <div className="pl-6 border-l-4 border-cyclo-teal/30 my-10 italic text-white/90">
                            “The merger with Cyclo Therapeutics is a major step forward in our strategy to develop clinical stage assets in areas of high unmet medical need. We are impressed with the execution of the team in fully enrolling a comprehensive clinical trial in NPC and we eagerly await the interim analysis in the middle of 2025.”
                            <br />
                            <span className="text-cyclo-teal font-bold not-italic text-sm mt-4 block">– Bill Conkling, President and CEO of Rafael Holdings</span>
                        </div>

                        <p>
                            N. Scott Fine, Chief Executive Officer of Cyclo Therapeutics, commented, “We are extremely pleased to announce the completion of our merger with Rafael Holdings and believe that the strength of the combined companies solidifies our commitment to deliver the results of the TransportNPC™ trial for our shareholders and patients suffering from this debilitating and fatal disease. Our partnership with Rafael Holdings during the last two years has enabled Cyclo to get to where we are today and we are thankful to their management team.”
                        </p>

                        <p>
                            Schwell Wimpfheimer & Associates served as legal advisor to Rafael Holdings and Fox Rothschild LLP served as legal advisor to Cyclo Therapeutics. Cassel Salpeter & Co. acted as financial advisor to the special committee of the Cyclo Therapeutics Board of Directors in connection with the transaction.
                        </p>

                        <hr className="border-white/10 my-12" />

                        <div className="bg-white/5 p-8 rounded-2xl border border-white/10">
                            <h3 className="text-xl font-bold mb-4 text-white">About Rafael Holdings, Inc.</h3>
                            <p className="text-base mb-6">
                                Rafael Holdings, Inc. is a biotechnology company with interests in clinical and early-stage pharmaceutical companies including a 100% interest in Cyclo Therapeutics, LLC, a biotechnology company dedicated to developing Rafael’s lead clinical candidate, Trappsol® Cyclo™, which is being evaluated in clinical trials, including an ongoing Phase 3 trial for the potential treatment of Niemann-Pick Disease Type C1 (“NPC1”), a rare, fatal, and progressive genetic disorder.
                            </p>
                            <h3 className="text-xl font-bold mb-4 text-white">About Cyclo Therapeutics, LLC.</h3>
                            <p className="text-base">
                                Cyclo Therapeutics, LLC. (“Cyclo”) is a wholly owned subsidiary of Rafael Holdings, Inc. (NYSE: RFL). Cyclo is a clinical-stage biotechnology company dedicated to developing life-changing medicines through science and innovation for patients and families living with disease.
                            </p>
                        </div>
                    </div>
                </motion.div>
            </article>
        </div>
    );
}
