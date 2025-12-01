"use client";

import { useState } from "react";
import { Pie, Doughnut, Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  TooltipItem,
} from "chart.js";
import { PieChart, Circle, BarChart3, Palette } from "lucide-react";

ChartJS.register(ArcElement, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

type ChartType = "pie" | "doughnut" | "bar";

// Palettes de couleurs pour les membranes
const membraneColorPalettes = {
  modern: {
    cleaning: {
      operationnel: "#3B82F6",
      acide: "#EF4444",
      basique: "#6B7280",
      permeat: "#10B981",
    },
    costs: {
      antiscalant: "#F59E0B",
      acide: "#000000",
      permeat: "#3B82F6",
      basique: "#9CA3AF",
    },
  },
  basic: {
    cleaning: {
      operationnel: "#2E86DE",
      acide: "#1E1E1E",
      basique: "#7F8C8D",
      permeat: "#BBDEFB",
    },
    costs: {
      antiscalant: "#FFCDD2",
      acide: "#000000",
      permeat: "#BBDEFB",
      basique: "#B0B0B0",
    },
  },
};

export default function MultiViewMembraneChart() {
  const [chartType, setChartType] = useState<ChartType>("pie");
  const [modern, setModern] = useState(false);

  const palette = modern ? membraneColorPalettes.modern : membraneColorPalettes.basic;

  const chartTypes = [
    {
      id: "pie" as ChartType,
      label: "Camembert",
      icon: PieChart,
      description: "Graphique en camembert classique",
    },
    {
      id: "doughnut" as ChartType,
      label: "Donut",
      icon: Circle,
      description: "Graphique en donut",
    },
    {
      id: "bar" as ChartType,
      label: "Barres",
      icon: BarChart3,
      description: "Graphique en barres horizontales",
    },
  ];

  // Données de nettoyage
  const cleaningData = {
    industrial: {
      labels: ["Opérationnel", "Acide", "Basique"],
      data: [70, 20, 10],
      colors: [palette.cleaning.operationnel, palette.cleaning.acide, palette.cleaning.basique],
    },
    pilot: {
      labels: ["Opérationnel", "Acide", "Perméat"],
      data: [75, 3, 22],
      colors: [palette.cleaning.operationnel, palette.cleaning.acide, palette.cleaning.permeat],
    },
  };

  // Données de coûts
  const costsData = {
    industrial: {
      labels: ["Antiscalant", "Acide", "Perméat", "Basique"],
      data: [70, 26, 2, 2],
      colors: [
        palette.costs.antiscalant,
        palette.costs.acide,
        palette.costs.permeat,
        palette.costs.basique,
      ],
    },
    pilot: {
      labels: ["Antiscalant", "Acide", "Perméat", "Basique"],
      data: [0, 1, 99, 0],
      colors: [
        palette.costs.antiscalant,
        palette.costs.acide,
        palette.costs.permeat,
        palette.costs.basique,
      ],
    },
  };

  const getChartData = (data: typeof cleaningData.industrial) => {
    if (chartType === "bar") {
      // Pour les barres, inverser labels et données
      return {
        labels: data.labels,
        datasets: [
          {
            label: "Pourcentage (%)",
            data: data.data,
            backgroundColor: data.colors,
            borderColor: data.colors.map((c) => c + "CC"),
            borderWidth: 2,
            borderRadius: modern ? 8 : 4,
          },
        ],
      };
    }
    // Pour Pie et Doughnut
    return {
      labels: data.labels,
      datasets: [
        {
          data: data.data,
          backgroundColor: data.colors,
          borderColor: modern ? "#ffffff" : data.colors,
          borderWidth: modern ? 2 : 0,
        },
      ],
    };
  };

  const getChartOptions = () => {
    const baseOptions = {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: "bottom" as const,
          labels: {
            padding: modern ? 15 : 10,
            font: {
              size: modern ? 13 : 12,
              weight: modern ? 600 : 500,
            },
            color: "#1f2937",
            usePointStyle: modern,
          },
        },
        tooltip: {
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          padding: 12,
          titleFont: { size: 14, weight: modern ? 600 : 500 },
          bodyFont: { size: 13 },
          borderColor: "rgba(255, 255, 255, 0.1)",
          borderWidth: 1,
          cornerRadius: 8,
          callbacks: {
            label: function (context: TooltipItem<"pie"> | TooltipItem<"doughnut"> | TooltipItem<"bar">) {
              const label = context.label || "";
              const parsedValue = typeof context.parsed === 'number' ? context.parsed : (context.parsed as { y?: number })?.y || 0;
              return `${label}: ${parsedValue}%`;
            },
          },
        },
      },
    };

    if (chartType === "bar") {
      return {
        ...baseOptions,
        indexAxis: "y" as const,
        scales: {
          x: {
            beginAtZero: true,
            max: 100,
            grid: {
              color: "rgba(0, 0, 0, 0.05)",
              drawBorder: false,
            },
            ticks: {
              font: { size: 12, weight: modern ? 500 : 400 },
              color: "#9ca3af",
              callback: function (value: number | string) {
                return value + "%";
              },
            },
          },
          y: {
            grid: {
              display: false,
            },
            ticks: {
              font: { size: 13, weight: modern ? 600 : 500 },
              color: "#6b7280",
            },
          },
        },
      };
    }

    return baseOptions;
  };

  const renderChart = (data: typeof cleaningData.industrial, title: string) => {
    const chartData = getChartData(data);
    const options = getChartOptions();

    return (
      <div className="flex flex-col items-center">
        <h3 className="text-xl md:text-2xl font-bold text-center mb-4 text-gray-800">{title}</h3>
        <div className="w-full max-w-xs h-64 md:h-80">
          {chartType === "pie" && <Pie data={chartData} options={options} />}
          {chartType === "doughnut" && <Doughnut data={chartData} options={options} />}
          {chartType === "bar" && <Bar data={chartData} options={options} />}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full px-4 sm:px-8 py-10">
      <h2 className="text-center text-3xl sm:text-4xl font-semibold text-gray-900 mb-10">
        Comparatif du nettoyage des membranes
      </h2>

      <div className="flex flex-col lg:flex-row gap-6">
        {/* Contenu principal */}
        <div className="flex-1 space-y-10">
          {/* Section Nettoyage */}
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
              {renderChart(
                cleaningData.industrial,
                "Nettoyage\nIndustrielle RO"
              )}
              {renderChart(cleaningData.pilot, "Nettoyage\nPilote RO")}
            </div>
          </div>

          {/* Separator */}
          <div className="hidden md:block">
            <div className="border-b-2 border-dashed border-gray-300"></div>
          </div>

          {/* Section Coûts chimiques */}
          <div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
              {renderChart(
                costsData.industrial,
                "Coûts chimiques\nIndustrielle RO (en %)"
              )}
              <div className="flex flex-col items-center">
                {renderChart(costsData.pilot, "Coûts chimiques\nPilote RO")}
                <ul className="mt-6 text-left space-y-2 text-base md:text-lg max-w-xs">
                  <li className="font-bold text-gray-800">• 0 Antiscalant</li>
                  <li className="font-bold text-gray-800">
                    • Coûts &lt; 1% par rapport à l&apos;existant
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Boutons de contrôle - Alignés verticalement à droite */}
        <div className="flex flex-col gap-3 lg:w-48">
          {/* Boutons de type de graphique */}
          <div className="flex flex-col gap-2">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Type de graphique
            </div>
            {chartTypes.map((type) => {
              const Icon = type.icon;
              const isActive = chartType === type.id;
              return (
                <button
                  key={type.id}
                  onClick={() => setChartType(type.id)}
                  className={`
                    flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm
                    transition-all duration-200 w-full
                    ${
                      isActive
                        ? "bg-primary text-white shadow-lg"
                        : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-gray-300"
                    }
                  `}
                  title={type.description}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="text-left">{type.label}</span>
                </button>
              );
            })}
          </div>

          {/* Séparateur */}
          <div className="border-t border-gray-200 my-2"></div>

          {/* Boutons de style */}
          <div className="flex flex-col gap-2">
            <div className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-1">
              Style
            </div>
            <button
              onClick={() => setModern(false)}
              className={`
                flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm
                transition-all duration-200 w-full
                ${
                  !modern
                    ? "bg-primary text-white shadow-lg"
                    : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-gray-300"
                }
              `}
              title="Style basique"
            >
              <Palette className="w-4 h-4 shrink-0" />
              <span className="text-left">Basique</span>
            </button>
            <button
              onClick={() => setModern(true)}
              className={`
                flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm
                transition-all duration-200 w-full
                ${
                  modern
                    ? "bg-primary text-white shadow-lg"
                    : "bg-white text-gray-700 border border-gray-200 hover:bg-gray-50 hover:border-gray-300"
                }
              `}
              title="Style moderne"
            >
              <Palette className="w-4 h-4 shrink-0" />
              <span className="text-left">Moderne</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

