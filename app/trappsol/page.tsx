import { Metadata } from "next";
import TrappsolContent from "./TrappsolContent";

export const metadata: Metadata = {
    title: "Trappsol® Cyclo™ | Mechanism of Action",
    description: "Learn about Trappsol® Cyclo™, our proprietary formulation of hydroxypropyl beta cyclodextrin designed to treat Niemann-Pick Disease Type C.",
};

export default function TrappsolPage() {
    return <TrappsolContent />;
}
