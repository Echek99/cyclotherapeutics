"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { MoveHorizontal } from "lucide-react";

interface ImageCompareProps {
    beforeImage: string;
    afterImage: string;
    beforeLabel?: string;
    afterLabel?: string;
}

export default function ImageCompareSlider({
    beforeImage,
    afterImage,
    beforeLabel = "Disease State",
    afterLabel = "Treated"
}: ImageCompareProps) {
    const [sliderPosition, setSliderPosition] = useState(50);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(e.clientX - rect.left, rect.width));
        const percentage = (x / rect.width) * 100;
        setSliderPosition(percentage);
    };

    const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = Math.max(0, Math.min(e.touches[0].clientX - rect.left, rect.width));
        const percentage = (x / rect.width) * 100;
        setSliderPosition(percentage);
    };

    return (
        <div className="w-full max-w-4xl mx-auto my-12">
            <div
                ref={containerRef}
                className="relative aspect-video rounded-sm overflow-hidden border border-slate-200 cursor-ew-resize group select-none shadow-xl"
                onMouseMove={handleMouseMove}
                onTouchMove={handleTouchMove}
            >
                {/* Background Image (After / Treated) */}
                <div className="absolute inset-0">
                    <Image
                        src={afterImage}
                        alt={afterLabel}
                        fill
                        className="object-cover"
                        draggable={false}
                    />
                    <div className="absolute top-4 right-4 bg-black/60 backdrop-blur text-green-400 px-3 py-1 rounded text-xs font-bold border border-green-400/30">
                        {afterLabel}
                    </div>
                </div>

                {/* Foreground Image (Before / Disease) - Clipped */}
                <div
                    className="absolute inset-0 overflow-hidden border-r border-white/50 bg-black"
                    style={{ width: `${sliderPosition}%` }}
                >
                    <Image
                        src={beforeImage}
                        alt={beforeLabel}
                        fill
                        className="object-cover"
                        draggable={false}
                    />
                    <div className="absolute top-4 left-4 bg-black/60 backdrop-blur text-red-400 px-3 py-1 rounded text-xs font-bold border border-red-400/30">
                        {beforeLabel}
                    </div>
                </div>

                {/* Slider Handle */}
                <div
                    className="absolute top-0 bottom-0 w-1 bg-white cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.5)] z-20"
                    style={{ left: `${sliderPosition}%` }}
                >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg text-cyclo-navy">
                        <MoveHorizontal className="w-6 h-6" />
                    </div>
                </div>

                {/* Instructions Hint */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 text-white/50 text-xs font-mono uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                    Drag to Compare
                </div>
            </div>
        </div>
    );
}
