import { useEffect } from "react";
import ContactHero from "../components/sections/contact/ContactHero";
import ContactForm from "../components/sections/contact/ContactForm";
import ContactInfo from "../components/sections/contact/ContactInfo";

export default function Contact() {
  useEffect(() => {
    document.title = "Contact Us — Nexora";
  }, []);

  return (
    <>
      <ContactHero />
      <ContactForm />
      <ContactInfo />
    </>
  );
}
