"use client";

import { useState, FormEvent } from "react";
import { Button } from "@/components/ui/button";

export default function ContactForm() {
  const [formData, setFormData] = useState({
    lastName: "",
    firstName: "",
    email: "",
    message: "",
  });
  const [sending, setSending] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSending(true);
    setStatus("idle");
    setErrorMsg("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Erreur lors de l'envoi");
      }

      setStatus("success");
      setFormData({ lastName: "", firstName: "", email: "", message: "" });
    } catch (error) {
      setStatus("error");
      const errorMessage = error instanceof Error 
        ? error.message 
        : "Une erreur est survenue. Veuillez réessayer ou nous contacter directement par email.";
      setErrorMsg(errorMessage);
      console.error("Erreur formulaire:", error);
    } finally {
      setSending(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <section className="w-full max-w-4xl mx-auto py-12">
      {/* Titre */}
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
          Contactez-nous
        </h2>
        <p className="text-lg text-gray-300 max-w-2xl mx-auto">
          Une question ? Un projet ? N&apos;hésitez pas à nous contacter. Notre équipe vous répondra dans les plus brefs délais.
        </p>
      </div>

      {/* Messages de statut */}
      {status === "success" && (
        <div className="max-w-3xl mx-auto w-full rounded-xl border border-green-500/50 bg-green-500/20 backdrop-blur-sm text-green-300 px-4 py-3 mb-6">
          Votre message a été envoyé avec succès. Nous vous répondrons dans les plus brefs délais.
        </div>
      )}
      {status === "error" && (
        <div className="max-w-3xl mx-auto w-full rounded-xl border border-red-500/50 bg-red-500/20 backdrop-blur-sm text-red-300 px-4 py-3 mb-6">
          {errorMsg || "Une erreur est survenue lors de l&apos;envoi. Veuillez réessayer."}
        </div>
      )}

      {/* Formulaire */}
      <form
        className="w-full max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6"
        onSubmit={handleSubmit}
      >
        <div className="flex flex-col gap-2">
          <label htmlFor="lastName" className="text-sm text-white">
            Nom *
          </label>
          <input
            id="lastName"
            name="lastName"
            type="text"
            required
            value={formData.lastName}
            onChange={handleChange}
            placeholder="Votre nom"
            className="h-11 rounded-xl border-2 border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder:text-white/60 px-4 outline-none focus:border-blue-600 transition-colors"
          />
        </div>
        <div className="flex flex-col gap-2">
          <label htmlFor="firstName" className="text-sm text-white">
            Prénom *
          </label>
          <input
            id="firstName"
            name="firstName"
            type="text"
            required
            value={formData.firstName}
            onChange={handleChange}
            placeholder="Votre prénom"
            className="h-11 rounded-xl border-2 border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder:text-white/60 px-4 outline-none focus:border-blue-600 transition-colors"
          />
        </div>
        <div className="flex flex-col gap-2 md:col-span-2">
          <label htmlFor="email" className="text-sm text-white">
            Email *
          </label>
          <input
            id="email"
            name="email"
            type="email"
            required
            value={formData.email}
            onChange={handleChange}
            placeholder="votre.email@exemple.com"
            className="h-11 rounded-xl border-2 border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder:text-white/60 px-4 outline-none focus:border-blue-600 transition-colors"
          />
        </div>
        <div className="flex flex-col gap-2 md:col-span-2">
          <label htmlFor="message" className="text-sm text-white">
            Message *
          </label>
          <textarea
            id="message"
            name="message"
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Votre message..."
            rows={6}
            className="rounded-xl border-2 border-white/20 bg-white/10 backdrop-blur-sm text-white placeholder:text-white/60 p-4 outline-none focus:border-blue-600 transition-colors resize-none"
          />
        </div>
        <div className="md:col-span-2 flex justify-end">
          <Button
            type="submit"
            disabled={sending}
            className="w-fit bg-primary hover:bg-primary/80 text-white px-8 py-6 rounded-lg font-semibold text-base disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          >
            {sending ? "Envoi en cours..." : "Envoyer"}
          </Button>
        </div>
      </form>

      {/* Informations de contact alternatives */}
      <div className="mt-12 text-center">
        <p className="text-gray-400 text-sm mb-2">
          Ou contactez-nous directement par email :
        </p>
        <a
          href="mailto:contact@lma.industries"
          className="text-blue-400 hover:text-blue-300 text-lg font-medium transition-colors"
        >
          contact@lma.industries
        </a>
      </div>
    </section>
  );
}

