import { Activity, ArrowRight, ShieldCheck } from "lucide-react";
import Image from "next/image";
import { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
    title: "Niemann-Pick Disease Type C | Clinical Pipeline",
    description: "Our TransportNPC™ Phase 3 study and clinical data for Niemann-Pick Disease Type C.",
};

export default function NPCPage() {
    return (
        <div className="pt-24 min-h-screen bg-slate-50 text-cyclo-navy">
            {/* Header / Hero */}
            <section className="relative py-20 px-6 bg-white border-b border-slate-200">
                <div className="max-w-7xl mx-auto">
                    <span className="text-cyclo-teal font-bold tracking-widest uppercase text-sm mb-2 block">Rare Disease Program</span>
                    <h1 className="text-4xl md:text-6xl font-bold text-cyclo-navy mb-6">Niemann-Pick Disease Type C</h1>
                    <p className="text-xl text-slate-600 max-w-3xl leading-relaxed">
                        Evaluated in our pivotal TransportNPC™ Phase 3 study.
                    </p>
                </div>
            </section>

            <section className="py-24 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="grid lg:grid-cols-2 gap-16 items-start mb-16">
                        {/* Text Content */}
                        <div>
                            <div className="bg-white p-6 rounded-lg border-l-4 border-cyclo-teal shadow-md mb-8">
                                <p className="text-lg font-medium text-slate-800 leading-relaxed italic">
                                    "A rare, fatal and progressive genetic disorder characterized by a defect in the NPC1 protein causing cholesterol and lipids to accumulate in cells of major organs leading to cell and tissue dysfunction and death."
                                </p>
                            </div>

                            <p className="text-slate-600 leading-relaxed mb-6">
                                Trappsol® Cyclo™ is a proprietary formulation of hydroxypropyl beta cyclodextrin. In multiple clinical studies, it has shown encouraging results to effectively manage the transportation of cholesterol. Taking the place of the defective NPC1 protein, Trappsol® Cyclo™ captures cholesterol within the cell and transports it out.
                            </p>

                            <div className="space-y-4 text-xs text-slate-500 font-mono bg-white p-4 rounded-md border border-slate-200">
                                <p>*Scope: United States + 79 other countries.</p>
                                <p>*Commissioned Tessellon Inc – former Kantar Health experts with 25+ years of epidemiology and forecasting experience.</p>
                                <p>*Exhaustive literature search with a broad range of MESH terms.</p>
                            </div>
                        </div>

                        {/* Hero Image Group */}
                        <div className="relative">
                            <div className="relative rounded-2xl overflow-hidden shadow-2xl mb-8 transform hover:scale-[1.01] transition-transform duration-500">
                                <Image
                                    src="/images/CYTH_kid_Bear_Cover.png"
                                    alt="Child with Bear - NPC Patient Hope"
                                    width={600}
                                    height={500}
                                    className="w-full h-auto object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-cyclo-navy/80 to-transparent flex items-end p-8">
                                    <h3 className="text-white text-xl font-bold">Hope for Families</h3>
                                </div>
                            </div>

                            {/* Graphic Insert */}
                            <div className="bg-white rounded-lg shadow-lg border border-slate-200 p-2 transform lg:-translate-x-12 lg:-translate-y-12 w-full max-w-[400px] mx-auto lg:ml-auto lg:mr-0">
                                <Image
                                    src="/images/CYCLO-_NPCD_Circles-09.png"
                                    alt="NPC Disease Mechanism Graphic"
                                    width={400}
                                    height={120}
                                    className="w-full h-auto"
                                />
                            </div>
                        </div>
                    </div>

                    {/* NPC Data Cards */}
                    <div className="grid md:grid-cols-2 gap-8 mb-16">
                        {/* Phase 1/2 Results */}
                        <div className="bg-white rounded-2xl shadow-lg border border-slate-100 overflow-hidden">
                            <div className="bg-cyclo-navy p-6 text-white">
                                <h3 className="text-xl font-bold flex items-center gap-3">
                                    <Activity className="text-cyclo-teal" /> Phase 1/2 Positive Results
                                </h3>
                                <p className="text-white/70 text-sm mt-1">Promising Safety & Efficacy</p>
                            </div>
                            <ul className="p-8 space-y-4">
                                <ResultItem text="89% of patients met efficacy outcome measure (improvement in ≥2 domains of 17-domain NPC Severity Scale)" />
                                <ResultItem text="100% of patients who completed the trial improved or remained stable" />
                                <ResultItem text="Demonstrated improvements in all dose groups" />
                                <ResultItem text="Favorable safety profile across all dose groups" />
                                <ResultItem text="Tau decreased: suggesting neuroprotective benefit" />
                                <ResultItem text="Confirmed Trappsol® Cyclo™ crosses the blood brain barrier" />
                                <ResultItem text="Improves neurological features: ataxia, swallow, walking, and quality of life" />
                            </ul>
                        </div>

                        {/* Summary Box */}
                        <div className="bg-gradient-to-br from-cyclo-teal/10 to-white rounded-2xl shadow-lg border border-cyclo-teal/20 overflow-hidden">
                            <div className="bg-cyclo-teal p-6 text-cyclo-navy">
                                <h3 className="text-xl font-bold flex items-center gap-3">
                                    <ShieldCheck className="text-white" /> Summary of Phase 1
                                </h3>
                                <p className="text-cyclo-navy/80 text-sm mt-1">& Open 102 Extension Study</p>
                            </div>
                            <ul className="p-8 space-y-4">
                                <ResultItem text="Favorable safety and tolerability profile" />
                                <ResultItem text="Removed trapped cholesterol from cells & impacts homeostasis" />
                                <ResultItem text="Drug Present in Cerebrospinal Fluid (CSF)" />
                                <ResultItem text="Decrease in Tau; suggesting neuroprotective benefit" />
                                <ResultItem text="Increase in 24S biomarker; demonstrates removal of excess cholesterol from brain" />
                                <ResultItem text="Patient exhibited neurological improvements, higher energy, and greater focus" />
                            </ul>
                        </div>
                    </div>

                    <div className="text-center">
                        <Link
                            href="https://clinicaltrials.gov/study/NCT02912793"
                            target="_blank"
                            className="inline-flex items-center gap-2 bg-cyclo-navy text-white px-8 py-4 rounded-full font-bold hover:bg-cyclo-teal hover:text-cyclo-navy transition-all shadow-xl"
                        >
                            View Pivotal Phase 3 Study Details (NCT02912793) <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
}

function ResultItem({ text }: { text: string }) {
    return (
        <li className="flex items-start gap-3">
            <div className="mt-1 w-2 h-2 rounded-full bg-cyclo-teal shrink-0" />
            <span className="text-cyclo-navy text-sm font-medium leading-relaxed">{text}</span>
        </li>
    );
}
