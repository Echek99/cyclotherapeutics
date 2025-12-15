"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";
import Image from "next/image";

const stories = [
    {
        id: 1,
        name: "The Smith Family",
        condition: "Niemann-Pick Type C",
        quote: "Trappsol Cyclo gave us hope when we had none. It's not just a treatment; it's a chance at a future.",
        // Placeholder image comment
        imageClass: "bg-blue-900/40"
    },
    {
        id: 2,
        name: "Sarah J.",
        condition: "Alzheimer's Patient Daughter",
        quote: "Seeing the stability in my mother's condition has been nothing short of a miracle. Science is personal for us.",
        imageClass: "bg-teal-900/40"
    },
    {
        id: 3,
        name: "Michael R.",
        condition: "Clinical Trial Participant",
        quote: "The team at Cyclo Therapeutics genuinely cares. You feel like a partner in the research, not just a subject.",
        imageClass: "bg-indigo-900/40"
    }
];

export default function PatientStories() {
    return (
        <section id="patients" className="py-24 bg-cyclo-white text-cyclo-navy">
            <div className="max-w-7xl mx-auto px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="text-center mb-16"
                >
                    <h2 className="text-cyclo-teal text-sm font-bold tracking-widest uppercase mb-4">
                        Patient Stories
                    </h2>
                    <h3 className="text-3xl md:text-4xl font-bold text-cyclo-navy mb-6">
                        Driven by Impact
                    </h3>
                </motion.div>

                <div className="grid md:grid-cols-3 gap-8">
                    {stories.map((story, i) => (
                        <motion.div
                            key={story.id}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.2 }}
                            className="group relative bg-white border border-gray-100 p-8 rounded-lg shadow-sm hover:shadow-xl transition-all"
                        >
                            <Quote className="text-cyclo-blue w-8 h-8 mb-6 opacity-30" />
                            <p className="text-lg text-cyclo-navy/80 italic mb-8 leading-relaxed">
                                "{story.quote}"
                            </p>
                            <div className="flex items-center gap-4">
                                <div className={`relative w-16 h-16 rounded-full overflow-hidden border-2 border-cyclo-teal/20 bg-gray-100 flex items-center justify-center`}>
                                    {/* Placeholder for future user uploads */}
                                    <div className="w-full h-full bg-cyclo-navy/5" />
                                </div>
                                <div>
                                    <h4 className="text-cyclo-navy font-bold">{story.name}</h4>
                                    <span className="text-sm text-cyclo-blue font-medium block">{story.condition}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
