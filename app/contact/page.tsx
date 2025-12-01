import { Navbar } from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import ContactForm from "@/components/features/contact/ContactForm";

export const metadata = {
  title: "Contact - LMA Industries",
  description: "Contactez LMA Industries pour toute question ou demande d'information",
};

export default function Contact() {
  return (
    <div className="flex flex-col min-h-screen bg-black">
      <Navbar solid={true} />
      <main className="flex-1 pt-24 pb-16 px-4 sm:px-8">
        <ContactForm />
      </main>
      <Footer />
    </div>
  );
}

