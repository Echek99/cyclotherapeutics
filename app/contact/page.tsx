import { Metadata } from "next";
import ContactContent from "./ContactContent";

export const metadata: Metadata = {
    title: "Contact Us | Cyclo Therapeutics",
    description: "Get in touch with our corporate headquarters, investor relations, or medical information teams.",
};

export default function ContactPage() {
    return <ContactContent />;
}
