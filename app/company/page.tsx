

import Image from "next/image";

const leaders = [
    {
        name: "Howard S. Jonas",
        title: "Chairman of the Board",
        bio: "Chairman of Rafel Holdings and founder of IDT Corporation. A visionary leader with decades of experience guiding public companies."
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
        bio: "30+ years in operations, cGMP manufacturing, and regulatory compliance. expert in intellectual property strategy."
    }
];

import { Metadata } from "next";

export const metadata: Metadata = {
    title: "Our Leadership | Cyclo Therapeutics",
    description: "Meet the experienced leadership team and board of directors driving our mission to develop life-changing therapies.",
};

export default function CompanyPage() {
    return (
        <div className="pt-24 min-h-screen bg-cyclo-navy text-white">
            {/* Header */}
            <section className="relative py-20 px-6 max-w-7xl mx-auto text-center">
                <h1 className="text-5xl md:text-7xl font-bold mb-6">
                    Driven by <span className="text-cyclo-teal">Purpose</span>
                </h1>
                <p className="text-xl text-cyclo-white/70 max-w-3xl mx-auto leading-relaxed mb-12">
                    Dedicated to developing life-changing medicines for patients and families living with challenging diseases.
                </p>
                <div className="max-w-4xl mx-auto rounded-2xl overflow-hidden border border-white/10 opacity-80 hover:opacity-100 transition-opacity">
                    <Image
                        src="/images/Innovation_Graphic.png"
                        alt="Innovation and Purpose"
                        width={1000}
                        height={400}
                        className="w-full h-auto"
                    />
                </div>
            </section>

            {/* Leadership Grid */}
            <section className="py-16 px-6 max-w-7xl mx-auto">
                <h2 className="text-3xl font-bold mb-12 border-l-4 border-cyclo-teal pl-6">Leadership Team</h2>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {leaders.map((leader) => (
                        <div key={leader.name} className="group bg-white/5 border border-white/5 rounded-xl overflow-hidden hover:bg-white/10 transition-colors">
                            <div className="h-64 bg-cyclo-navy/50 relative">
                                {/* IMAGE PLACEHOLDER: Headshot */}
                                <div className="absolute inset-0 flex items-center justify-center text-white/20 font-bold text-4xl">
                                    {leader.name.split(' ')[0][0]}{(leader.name.split(' ').pop() || '')[0]}
                                </div>
                            </div>
                            <div className="p-8">
                                <h3 className="text-xl font-bold text-white mb-2">{leader.name}</h3>
                                <p className="text-cyclo-teal text-sm font-medium mb-4 uppercase tracking-wider">{leader.title}</p>
                                <p className="text-cyclo-white/70 text-sm leading-relaxed">
                                    {leader.bio}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
