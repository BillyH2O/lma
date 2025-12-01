"use client";

import { useState } from "react";
import MultiViewChart from "./MultiViewChart";
import CleaningComparison from "./CleaningComparison";
import ChemicalCostsComparison from "./ChemicalCostsComparison";
import { BarChart3, Droplets, FlaskConical } from "lucide-react";

type ChartSection = "costs" | "cleaning" | "chemical";

export default function StatsSelectorSection() {
  const [selectedSection, setSelectedSection] = useState<ChartSection>("costs");

  const sections = [
    {
      id: "costs" as ChartSection,
      label: "Comparaison des coûts",
      icon: BarChart3,
      description: "Analyse comparative des coûts opérationnels",
    },
    {
      id: "cleaning" as ChartSection,
      label: "Nettoyage",
      icon: Droplets,
      description: "Comparatif du nettoyage des membranes",
    },
    {
      id: "chemical" as ChartSection,
      label: "Coûts chimiques",
      icon: FlaskConical,
      description: "Analyse des coûts chimiques",
    },
  ];

  const renderSelectedChart = () => {
    switch (selectedSection) {
      case "costs":
        return <MultiViewChart />;
      case "cleaning":
        return <CleaningComparison />;
      case "chemical":
        return <ChemicalCostsComparison />;
      default:
        return <MultiViewChart />;
    }
  };

  return (
    <section id="statistiques" className="relative w-full bg-white py-16 md:py-24 lg:py-32 px-4 sm:px-8">
      <div className="w-full max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-4">
            Analyses statistiques
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl mx-auto">
            Explorez les données sous différents angles et perspectives
          </p>
        </div>

        {/* Boutons de sélection de section */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {sections.map((section) => {
            const Icon = section.icon;
            const isActive = selectedSection === section.id;
            return (
              <button
                key={section.id}
                onClick={() => setSelectedSection(section.id)}
                className={`
                  flex items-center gap-2 px-6 py-3 rounded-lg font-medium text-sm md:text-base
                  transition-all duration-200
                  ${
                    isActive
                      ? "bg-primary text-white shadow-lg scale-105 border border-primary"
                      : "bg-white text-gray-800 border border-gray-300 hover:bg-gray-50 hover:border-gray-400"
                  }
                `}
                title={section.description}
              >
                <Icon className="w-5 h-5" />
                <span>{section.label}</span>
              </button>
            );
          })}
        </div>

        {/* Graphique sélectionné */}
        <div className="mt-8">{renderSelectedChart()}</div>
      </div>
    </section>
  );
}

