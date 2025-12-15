import { Metadata } from "next";
import RafaelHoldingsContent from "./RafaelHoldingsContent";

export const metadata: Metadata = {
    title: "Rafael Holdings Completes Merger | Press Release",
    description: "Rafael Holdings, Inc. (NYSE: RFL) and Cyclo Therapeutics, Inc. (NASDAQ: CYTH) announce the closing of their business combination.",
};

export default function RafaelHoldingsPage() {
    return <RafaelHoldingsContent />;
}
