"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const pipelineData = [
    {
        indication: "Niemann-Pick Disease Type C",
        stage: "Phase 3 (Pivotal)",
        status: "Enrolling Globally",
        progress: 85,
        color: "bg-cyclo-teal",
        glow: "shadow-[0_0_15px_#39d4c4]"
    },
    {
        indication: "Alzheimer's Disease (Early)",
        stage: "Phase 2b",
        status: "Active",
        progress: 60,
        color: "bg-blue-400",
        glow: "shadow-[0_0_15px_#60a5fa]"
    }
];

export default function InteractivePipeline() {
    return (
        <section className="py-24 px-6 bg-slate-50 border-t border-slate-200">
            <div className="max-w-7xl mx-auto">
                <div className="mb-12 flex flex-col md:flex-row justify-between items-end gap-6">
                    <div className="max-w-2xl">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-cyclo-navy">Clinical Pipeline</h2>
                        <p className="text-slate-600 text-lg">
                            Rapidly advancing Trappsol® Cyclo™ through late-stage development for high-impact neurological indications.
                        </p>
                    </div>
                    <Link href="/pipeline" className="group flex items-center gap-2 text-cyclo-teal font-bold hover:text-cyclo-navy transition-colors">
                        View Full Pipeline <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>

                {/* CONTAINER QUERY WRAPPER */}
                <div className="@container/pipeline w-full space-y-4">

                    {/* Header Row (Hidden on small containers) */}
                    <div className="hidden @md/pipeline:grid grid-cols-12 gap-4 px-6 py-3 text-xs font-bold uppercase tracking-widest text-slate-400">
                        <div className="col-span-4">Indication</div>
                        <div className="col-span-2">Phase 1</div>
                        <div className="col-span-2">Phase 2</div>
                        <div className="col-span-2">Phase 3</div>
                        <div className="col-span-2 text-right">Status</div>
                    </div>

                    {pipelineData.map((item, idx) => (
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: idx * 0.1 }}
                            key={item.indication}
                            className="group relative bg-white border border-slate-200 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-300 hover:border-cyclo-teal/30"
                        >
                            {/* LAYOUT: Morphs from Grid (Desktop) to Flex Stack (Mobile) based on container width */}
                            <div className="p-6 @md/pipeline:grid @md/pipeline:grid-cols-12 @md/pipeline:gap-4 @md/pipeline:items-center flex flex-col gap-4">

                                {/* Indication Name */}
                                <div className="@md/pipeline:col-span-4">
                                    <h3 className="font-bold text-cyclo-navy text-lg">{item.indication}</h3>
                                    <p className="@md/pipeline:hidden text-cyclo-teal text-sm mt-1">{item.stage}</p>
                                </div>

                                {/* Progress Visual (Spans columns on desktop) */}
                                <div className="@md/pipeline:col-span-6 relative h-3 bg-slate-100 rounded-full overflow-hidden mt-2 @md/pipeline:mt-0 shadow-inner">
                                    {/* Background Track Markers */}
                                    <div className="absolute inset-0 flex justify-between px-[16%] text-[10px] text-white/20 font-mono">
                                        <div className="w-px h-full bg-slate-200" />
                                        <div className="w-px h-full bg-slate-200" />
                                    </div>

                                    {/* Active Bar */}
                                    <motion.div
                                        initial={{ width: 0 }}
                                        whileInView={{ width: `${item.progress}%` }}
                                        transition={{ duration: 1.5, ease: "circOut" }}
                                        className={`h-full ${item.color} relative`}
                                    >
                                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-md border-2 border-cyclo-teal" />
                                    </motion.div>
                                </div>

                                {/* Status Badge */}
                                <div className="@md/pipeline:col-span-2 text-right">
                                    <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 text-cyclo-navy text-xs font-bold border border-slate-200 group-hover:bg-cyclo-teal group-hover:text-white group-hover:border-transparent transition-colors">
                                        <CheckCircle2 className="w-3 h-3" />
                                        {item.status}
                                    </span>
                                </div>

                            </div>
                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}
