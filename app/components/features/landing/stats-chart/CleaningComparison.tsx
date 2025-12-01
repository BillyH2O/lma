"use client";

import { useState, useMemo } from "react";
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

export default function CleaningComparison() {
  const [chartType, setChartType] = useState<ChartType>("pie");
  const [modern, setModern] = useState(true);

  // Utiliser les mêmes couleurs que MultiViewChart
  const palette = modern ? colorPalettes.modern : colorPalettes.basic;
  
  // Mapping des couleurs pour le nettoyage
  const cleaningPalette = {
    operationnel: palette.electriques.backgroundColor, // Bleu
    acide: palette.chimiques.backgroundColor, // Orange
    basique: palette.humains.backgroundColor, // Violet
    permeat: palette.membrane.backgroundColor, // Vert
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

  // Données de nettoyage
  const cleaningData = {
    industrial: {
      labels: ["Opérationnel", "Acide", "Basique"],
      data: [70, 20, 10],
      colors: [cleaningPalette.operationnel, cleaningPalette.acide, cleaningPalette.basique],
    },
    pilot: {
      labels: ["Opérationnel", "Acide", "Perméat"],
      data: [75, 3, 22],
      colors: [cleaningPalette.operationnel, cleaningPalette.acide, cleaningPalette.permeat],
    },
  };

  const getChartData = (data: typeof cleaningData.industrial) => {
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
  }, [chartType, modern]);

  const renderChart = (data: typeof cleaningData.industrial, title: string) => {
    const chartData = getChartData(data);
    const options = chartOptions;

    return (
      <div className="flex flex-col items-center justify-center">
        <h3 className="text-xl md:text-2xl font-bold text-center mb-4 text-black whitespace-pre-line">
          {title}
        </h3>
        <div className="w-full max-w-xs h-64 md:h-80 flex items-center justify-center">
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
            {renderChart(cleaningData.industrial, "Nettoyage\nIndustrielle RO")}
            {renderChart(cleaningData.pilot, "Nettoyage\nPilote RO")}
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
