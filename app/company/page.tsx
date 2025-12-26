import Image from "next/image";
import NewsFeed from "@/components/company/NewsFeed";
import { Metadata } from "next";
import { ArrowRight, Users, Heart, Target, Globe } from "lucide-react";

const leaders = [
    {
        name: "Howard S. Jonas",
        title: "Chairman of the Board",
        bio: "Chairman of Rafael Holdings and founder of IDT Corporation. A visionary leader with decades of experience guiding public companies."
    },
    {
        name: "William 'Bill' Conkling",
        title: "President & CEO",
        bio: "Over 20 years in pharma/biotech oncology. Previously VP Sales/Marketing at Immunomedics (launching Trodelvy) and Novartis (launching Kymriah)."
    },
    {
        name: "John Goldberg, MD",
        title: "Chief Medical Officer",
        bio: "Seasoned oncologist with 18 years in clinical trials. Previously CMO at Oncorus and Senior Medical Director at H3 Biomedicine."
    },
    {
        name: "Karen Mullen, FFPM",
        title: "Interim Chief Medical Officer",
        bio: "More than 20 years in medical affairs (GSK, Boyds). Fellow of Royal College of Physicians."
    },
    {
        name: "Jeffrey L. Tate, PhD",
        title: "COO & Chief Quality Officer",
        bio: "30+ years in operations, cGMP manufacturing, and regulatory compliance. Expert in intellectual property strategy."
    }
];

export const metadata: Metadata = {
    title: "Company & Leadership | Cyclo Therapeutics",
    description: "Driven by purpose. Meet the leadership team dedicated to developing life-changing medicines for Niemann-Pick Disease Type C and Alzheimer's.",
};

export default function CompanyPage() {
    return (
        <div className="pt-24 min-h-screen bg-white text-cyclo-navy">
            {/* HER0 SECTION: Split Layout */}
            <section className="relative py-12 lg:py-24 px-6 max-w-7xl mx-auto">
                <div className="grid lg:grid-cols-2 gap-16 items-center">
                    <div className="relative z-10">
                        <span className="text-cyclo-teal font-bold tracking-widest uppercase text-sm mb-4 block">About Us</span>
                        <h1 className="text-5xl md:text-7xl font-bold mb-8 leading-tight">
                            Driven by <br />
                            <span className="text-cyclo-teal">Purpose</span>
                        </h1>
                        <p className="text-xl text-slate-600 leading-relaxed mb-8 border-l-4 border-cyclo-teal pl-6">
                            Dedicated to developing life-changing medicines for patients and families living with challenging diseases.
                        </p>
                        <div className="grid grid-cols-2 gap-6">
                            <div className="bg-slate-50 p-6 rounded-lg border border-slate-100">
                                <Heart className="w-8 h-8 text-cyclo-teal mb-3" />
                                <h4 className="font-bold text-cyclo-navy">Patient Centric</h4>
                                <p className="text-sm text-slate-500">Every decision starts with the patient.</p>
                            </div>
                            <div className="bg-slate-50 p-6 rounded-lg border border-slate-100">
                                <Target className="w-8 h-8 text-cyclo-teal mb-3" />
                                <h4 className="font-bold text-cyclo-navy">Science Led</h4>
                                <p className="text-sm text-slate-500">Data-driven innovation and rigor.</p>
                            </div>
                        </div>
                    </div>

                    <div className="relative h-[600px] w-full rounded-2xl overflow-hidden shadow-2xl group">
                        <Image
                            src="/info-images/doctor-patient-care.png"
                            alt="Compassionate Care - Doctor and Patient"
                            fill
                            className="object-cover transition-transform duration-700 group-hover:scale-105"
                            priority
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-cyclo-navy/60 to-transparent" />
                        <div className="absolute bottom-6 left-6 right-6">
                            <div className="bg-white/90 backdrop-blur-md p-6 rounded-lg shadow-lg">
                                <p className="text-cyclo-navy font-bold text-lg italic">
                                    "We are committed to delivering hope through science."
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* MISSION STATS BAR */}
            <section className="bg-cyclo-navy py-16 px-6 text-white">
                <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-12 text-center">
                    <div>
                        <div className="text-4xl font-bold text-cyclo-teal mb-2">30+</div>
                        <p className="text-sm font-bold uppercase tracking-widest opacity-80">Years of Expertise</p>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-cyclo-teal mb-2">Global</div>
                        <p className="text-sm font-bold uppercase tracking-widest opacity-80">Clinical Presence</p>
                    </div>
                    <div>
                        <div className="text-4xl font-bold text-cyclo-teal mb-2">2</div>
                        <p className="text-sm font-bold uppercase tracking-widest opacity-80">Core Indications</p>
                    </div>
                </div>
            </section>

            {/* LEADERSHIP SECTION */}
            <section className="py-24 px-6 max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <span className="text-cyclo-teal font-bold tracking-widest uppercase text-sm mb-2 block">Our Team</span>
                    <h2 className="text-4xl font-bold text-cyclo-navy">Executive Leadership</h2>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {leaders.map((leader) => (
                        <div key={leader.name} className="group bg-white border border-slate-200 rounded-lg overflow-hidden hover:shadow-2xl transition-all duration-300 flex flex-col h-full">
                            {/* Stylish Placeholder for Headshot */}
                            <div className="h-48 bg-gradient-to-br from-slate-100 to-slate-200 relative border-b border-slate-100 overflow-hidden">
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <div className="text-8xl font-bold text-white opacity-40 select-none transform translate-y-4 group-hover:-translate-y-2 transition-transform duration-500">
                                        {iconInitials(leader.name)}
                                    </div>
                                </div>
                                <div className="absolute bottom-4 left-4">
                                    <div className="bg-white/90 backdrop-blur px-3 py-1 rounded text-xs font-bold text-cyclo-navy shadow-sm uppercase tracking-wide">
                                        {positionTag(leader.title)}
                                    </div>
                                </div>
                            </div>

                            <div className="p-8 flex-1 flex flex-col">
                                <h3 className="text-xl font-bold text-cyclo-navy mb-1 group-hover:text-cyclo-teal transition-colors">{leader.name}</h3>
                                <p className="text-cyclo-teal text-xs font-bold mb-4 uppercase tracking-widest">{leader.title}</p>
                                <p className="text-slate-600 text-sm leading-relaxed flex-1">
                                    {leader.bio}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* NEWS SECTION */}
            <section className="bg-slate-50 border-t border-slate-200 py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
                        <div>
                            <span className="text-cyclo-teal font-bold tracking-widest uppercase text-sm mb-2 block">Press Center</span>
                            <h2 className="text-4xl font-bold text-cyclo-navy">Latest Company News</h2>
                        </div>
                        <a href="https://ir.cyclotherapeutics.com" target="_blank" className="text-cyclo-navy font-bold hover:text-cyclo-teal flex items-center gap-2 transition-colors">
                            Visit Investor Relations <ArrowRight className="w-4 h-4" />
                        </a>
                    </div>
                    <NewsFeed />
                </div>
            </section>
        </div>
    );
}

// Helper to get initials
function iconInitials(name: string) {
    const parts = name.split(' ');
    // Handle "William 'Bill' Conkling" -> WC
    if (name.includes("'")) {
        const clean = name.replace(/'[^']*'/g, "").replace(/\s+/g, " ").trim();
        const p = clean.split(" ");
        return p[0][0] + p[p.length - 1][0];
    }
    return parts[0][0] + (parts.length > 1 ? parts[parts.length - 1][0] : "");
}

// Helper for position tag
function positionTag(title: string) {
    if (title.includes("CEO")) return "Leadership";
    if (title.includes("Chairman")) return "Board";
    if (title.includes("Medical")) return "Scientific";
    if (title.includes("Operations")) return "Operations";
    return "Executive";
}
