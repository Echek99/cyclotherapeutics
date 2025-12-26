"use client";

import { ArrowUpRight, Calendar } from "lucide-react";
import Link from "next/link";

const newsItems = [
    {
        id: 1,
        date: "September 16, 2025",
        title: "Rafael Holdings Announces Positive Preliminary Data from TransportNPC™ Pediatric Sub-Study",
        summary: "Data presented at ICIEM shows 78% of infantile NPC patients achieved disease stabilization. No drug-related Serious Adverse Events reported.",
        link: "https://rafaelholdings.irpass.com"
    },
    {
        id: 2,
        date: "June 11, 2025",
        title: "Independent DMC Recommends Continuation of Pivotal Phase 3 TransportNPC™ Trial",
        summary: "Interim analysis of 48-week data supports non-futility and safety profile. Full 96-week readout remains on track for mid-2026.",
        link: "https://www.sec.gov"
    },
    {
        id: 3,
        date: "March 25, 2025",
        title: "Rafael Holdings Completes Strategic Merger with Cyclo Therapeutics",
        summary: "Integration creates a unified, chemically differentiated biotech entity. Combined balance sheet supports clinical runway through key milestones.",
        link: "https://cyclotherapeutics.com"
    },
    {
        id: 4,
        date: "January 15, 2025",
        title: "Phase 2b Alzheimer's Study Enrollment Accelerates",
        summary: "Targeting upstream cholesterol defect in Early Alzheimer's Disease. Biomarker data expected to correlate with cognitive outcomes.",
        link: "#"
    }
];

export default function NewsFeed() {
    return (
        <div className="space-y-8">

            <div className="grid gap-4">
                {newsItems.map((item) => (
                    <Link
                        key={item.id}
                        href={item.link}
                        target="_blank"
                        className="group block bg-white border border-slate-200 rounded-xl p-6 transition-all duration-500 ease-out hover:border-cyclo-teal hover:shadow-xl hover:-translate-y-1"
                    >
                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="space-y-2">
                                <div className="flex items-center gap-2 text-cyclo-teal text-xs font-mono uppercase tracking-widest">
                                    <Calendar className="w-3 h-3" />
                                    {item.date}
                                </div>
                                <h4 className="text-lg font-bold text-cyclo-navy leading-tight group-hover:text-cyclo-teal transition-colors">
                                    {item.title}
                                </h4>
                                <p className="text-sm text-slate-600 max-w-3xl">
                                    {item.summary}
                                </p>
                            </div>
                            <ArrowUpRight className="w-5 h-5 text-slate-300 group-hover:text-cyclo-teal group-hover:translate-x-1 group-hover:-translate-y-1 transition-all shrink-0" />
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
}
