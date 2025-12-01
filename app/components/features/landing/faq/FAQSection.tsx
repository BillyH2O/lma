"use client";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Clock, CreditCard, Truck, Globe, Package, LucideIcon } from "lucide-react";
import Link from "next/link";
import { faqData} from "./data/faq";
const iconMap: Record<string, LucideIcon> = {
  clock: Clock,
  "credit-card": CreditCard,
  truck: Truck,
  globe: Globe,
  package: Package,
};

export default function FAQSection() {
  return (
    <section className="w-full py-12 sm:py-24 md:py-32 bg-black">
      <div className="mx-auto max-w-5xl px-4 md:px-6">
        <div className="flex flex-col gap-10 md:flex-row md:gap-16">
          <div className="md:w-1/3">
            <div className="sticky top-20">
              <h2 className="mt-4 text-3xl font-bold text-white">{faqData.title}</h2>
              <p className="text-gray-300 mt-4">
                {faqData.description} <Link href="/contact" className="text-white/50 font-medium hover:underline">{faqData.link}</Link>
              </p>
            </div>
          </div>
          <div className="md:w-2/3">
            <Accordion
              type="single"
              collapsible
              className="w-full space-y-2">
              {faqData.items.map((item) => {
                const Icon = iconMap[item.icon];
                return (
                  <AccordionItem
                    key={item.id}
                    value={item.id}
                    className="bg-white/10 backdrop-blur-md shadow-lg rounded-lg border px-4 last:border-b border-white/20 transition-all duration-300 hover:bg-white/15 hover:shadow-xl hover:scale-[1.01] hover:border-white/30 group data-[state=open]:bg-white/15 data-[state=open]:shadow-xl data-[state=open]:border-blue-500/50">
                    <AccordionTrigger className="cursor-pointer items-center py-5 hover:no-underline text-white transition-all duration-300 group-hover:text-blue-300 active:scale-[0.98] data-[state=open]:text-blue-400">
                      <div className="flex items-center gap-3">
                        <div className="flex size-6 transition-transform duration-300 group-hover:scale-110 data-[state=open]:scale-110 data-[state=open]:rotate-12">
                          {Icon && <Icon className="m-auto size-4 text-white transition-all duration-300 group-hover:text-blue-400 data-[state=open]:text-blue-400" />}
                        </div>
                        <span className="text-base text-white transition-all duration-300 data-[state=open]:font-semibold">{item.question}</span>
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="pb-5">
                      <div className="px-9">
                        <p className="text-base text-gray-300 leading-relaxed animate-fade-in">{item.answer}</p>
                      </div>
                    </AccordionContent>
                  </AccordionItem>
                );
              })}
            </Accordion>
          </div>
        </div>
      </div>
    </section>
  );
}

