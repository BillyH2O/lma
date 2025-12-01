"use client";

import { useState, useMemo, useEffect } from "react";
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
  Plugin,
} from "chart.js";
import { PieChart, Circle, BarChart3, Palette } from "lucide-react";
import { colorPalettes } from "./colorPalettes";

ChartJS.register(ArcElement, Tooltip, Legend, BarElement, CategoryScale, LinearScale);

type ChartType = "pie" | "doughnut" | "bar";

export default function ChemicalCostsComparison() {
  const [chartType, setChartType] = useState<ChartType>("pie");
  const [modern, setModern] = useState(true);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 640);
    };
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  // Utiliser les mêmes couleurs que MultiViewChart
  const palette = modern ? colorPalettes.modern : colorPalettes.basic;
  
  // Mapping des couleurs pour les coûts chimiques
  const costsPalette = {
    antiscalant: palette.chimiques.backgroundColor, // Orange
    acide: palette.humains.backgroundColor, // Violet
    permeat: palette.electriques.backgroundColor, // Bleu
    basique: palette.membrane.backgroundColor, // Vert
  };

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

  // Données de coûts
  const costsData = {
    industrial: {
      labels: ["Antiscalant", "Acide", "Perméat", "Basique"],
      data: [70, 26, 2, 2],
      colors: [
        costsPalette.antiscalant,
        costsPalette.acide,
        costsPalette.permeat,
        costsPalette.basique,
      ],
    },
    pilot: {
      labels: ["Antiscalant", "Acide", "Perméat", "Basique"],
      data: [0, 1, 99, 0],
      colors: [
        costsPalette.antiscalant,
        costsPalette.acide,
        costsPalette.permeat,
        costsPalette.basique,
      ],
    },
  };

  const getChartData = (data: typeof costsData.industrial) => {
    if (chartType === "bar") {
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

  // Plugin pour gérer le fond du canvas
  const backgroundPlugin: Plugin<'pie' | 'doughnut' | 'bar'> = {
    id: 'customCanvasBackgroundColor',
    beforeDraw: (chart) => {
      const { ctx } = chart;
      ctx.save();
      ctx.globalCompositeOperation = 'destination-over';
      ctx.fillStyle = 'transparent';
      ctx.fillRect(0, 0, chart.width, chart.height);
      ctx.restore();
    }
  };

  const chartOptions = useMemo(() => {
    const baseOptions = {
      responsive: true,
      maintainAspectRatio: true,
      layout: {
        padding: {
          top: 0,
          bottom: 0,
          left: 0,
          right: 0,
        },
      },
      plugins: {
        customCanvasBackgroundColor: true,
        legend: {
          position: "bottom" as const,
          align: "center" as const,
          labels: {
            padding: modern ? (isMobile ? 12 : 15) : (isMobile ? 8 : 10),
            font: {
              size: modern ? (isMobile ? 14 : 13) : (isMobile ? 13 : 12),
              weight: modern ? 600 : 500,
            },
            color: "#1f2937",
            usePointStyle: modern,
          },
        },
        tooltip: {
          backgroundColor: "rgba(0, 0, 0, 0.8)",
          padding: isMobile ? 10 : 12,
          titleFont: { size: isMobile ? 15 : 14, weight: modern ? 600 : 500 },
          bodyFont: { size: isMobile ? 14 : 13 },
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
              font: { size: isMobile ? 14 : 12, weight: modern ? 500 : 400 },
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
              font: { size: isMobile ? 15 : 13, weight: modern ? 600 : 500 },
              color: "#6b7280",
            },
          },
        },
      };
    }

    return baseOptions;
  }, [chartType, modern, isMobile]);

  const renderChart = (data: typeof costsData.industrial, title: string) => {
    const chartData = getChartData(data);
    const options = chartOptions;

    return (
      <div className="flex flex-col items-center justify-center">
        <h3 className="text-xl md:text-2xl font-bold text-center mb-4 text-black whitespace-pre-line">
          {title}
        </h3>
        <div className="w-full max-w-xs h-96 sm:h-[28rem] md:h-80 flex items-center justify-center">
          {chartType === "pie" && <Pie key={`pie`} data={chartData} options={options} plugins={[backgroundPlugin as Plugin<"pie">]} />}
          {chartType === "doughnut" && <Doughnut key={`doughnut`} data={chartData} options={options} plugins={[backgroundPlugin as Plugin<"doughnut">]} />}
          {chartType === "bar" && <Bar key={`bar`} data={chartData} options={options} plugins={[backgroundPlugin as Plugin<"bar">]} />}
        </div>
      </div>
    );
  };

  return (
    <div className="w-full">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Contenu principal */}
        <div className="flex-1">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
            {renderChart(
              costsData.industrial,
              "Coûts chimiques\nIndustrielle RO (en %)"
            )}
            <div className="flex flex-col items-center">
              {renderChart(costsData.pilot, "Coûts chimiques\nPilote RO")}
              <ul className="mt-6 text-left space-y-2 text-base md:text-lg max-w-xs">
                <li className="font-bold text-black">• 0 Antiscalant</li>
                <li className="font-bold text-black">
                  • Coûts &lt; 1% par rapport à l&apos;existant
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Boutons de contrôle - Alignés verticalement à droite */}
        <div className="flex flex-col gap-3 lg:w-48">
          {/* Boutons de type de graphique */}
          <div className="flex flex-col gap-2">
            <div className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">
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
                    transition-all duration-200 w-full backdrop-blur-sm
                    ${
                      isActive
                        ? "bg-primary text-white shadow-lg border border-primary"
                        : "bg-white text-gray-800 border border-gray-300 hover:bg-gray-50 hover:border-gray-400"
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
            <div className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">
              Style
            </div>
            <button
              onClick={() => setModern(false)}
              className={`
                flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm
                transition-all duration-200 w-full backdrop-blur-sm
                ${
                  !modern
                    ? "bg-primary text-white shadow-lg border border-primary"
                    : "bg-white text-gray-800 border border-gray-300 hover:bg-gray-50 hover:border-gray-400"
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
                transition-all duration-200 w-full backdrop-blur-sm
                ${
                  modern
                    ? "bg-primary text-white shadow-lg border border-primary"
                    : "bg-white text-gray-800 border border-gray-300 hover:bg-gray-50 hover:border-gray-400"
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
