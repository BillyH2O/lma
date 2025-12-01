"use client";

import { useState, useMemo, useEffect } from "react";
import { Bar, Line, Radar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Legend,
  Tooltip,
  LineElement,
  PointElement,
  RadialLinearScale,
  Filler,
  Plugin,
} from "chart.js";
import { LayoutGrid, BarChart3, TrendingUp, Radar as RadarIcon, Palette } from "lucide-react";
import { colorPalettes } from "./colorPalettes";

ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Legend,
  Tooltip,
  LineElement,
  PointElement,
  RadialLinearScale,
  Filler
);

type ViewType = "stacked" | "grouped" | "line" | "radar";

export default function MultiViewChart() {
  const [viewType, setViewType] = useState<ViewType>("stacked");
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

  // Sélectionner la palette de couleurs selon le style
  const palette = modern ? colorPalettes.modern : colorPalettes.basic;

  const views = [
    {
      id: "stacked" as ViewType,
      label: "Empilé",
      icon: LayoutGrid,
      description: "Vue empilée - Total par solution",
    },
    {
      id: "grouped" as ViewType,
      label: "Groupé",
      icon: BarChart3,
      description: "Vue groupée - Comparaison par catégorie",
    },
    {
      id: "line" as ViewType,
      label: "Ligne",
      icon: TrendingUp,
      description: "Graphique en ligne - Tendances",
    },
    {
      id: "radar" as ViewType,
      label: "Radar",
      icon: RadarIcon,
      description: "Graphique radar - Comparaison multidimensionnelle",
    },
  ];

  const baseData = {
    labels: ["RO200", "Pilot", "Pilot (corrected)"],
    datasets: [
      {
        label: "Électriques",
        data: [0.07, 0.42, 0.1],
        backgroundColor: palette.electriques.backgroundColor,
        borderColor: palette.electriques.borderColor,
        borderWidth: modern ? 0 : 0,
        borderRadius: modern ? 8 : 0,
        borderSkipped: modern ? false : true,
      },
      {
        label: "Chimiques",
        data: [0.45, 0, 0],
        backgroundColor: palette.chimiques.backgroundColor,
        borderColor: palette.chimiques.borderColor,
        borderWidth: modern ? 0 : 0,
        borderRadius: modern ? 8 : 0,
        borderSkipped: modern ? false : true,
      },
      {
        label: "Membrane",
        data: [0.18, 0.12, 0.14],
        backgroundColor: palette.membrane.backgroundColor,
        borderColor: palette.membrane.borderColor,
        borderWidth: modern ? 0 : 0,
        borderRadius: modern ? 8 : 0,
        borderSkipped: modern ? false : true,
      },
      {
        label: "Humains",
        data: [1.7, 1.4, 1.35],
        backgroundColor: palette.humains.backgroundColor,
        borderColor: palette.humains.borderColor,
        borderWidth: modern ? 0 : 0,
        borderRadius: modern ? 8 : 0,
        borderSkipped: modern ? false : true,
      },
    ],
  };

  const getChartData = () => {
    if (viewType === "radar") {
      // Pour le radar, on inverse : chaque solution devient un dataset
      return {
        labels: ["Électriques", "Chimiques", "Membrane", "Humains"],
        datasets: [
          {
            label: "RO200",
            data: [0.07, 0.45, 0.18, 1.7],
            backgroundColor: "rgba(59, 130, 246, 0.2)",
            borderColor: palette.electriques.backgroundColor,
            borderWidth: 2,
            pointBackgroundColor: palette.electriques.backgroundColor,
          },
          {
            label: "Pilot",
            data: [0.42, 0, 0.12, 1.4],
            backgroundColor: "rgba(245, 158, 11, 0.2)",
            borderColor: palette.chimiques.backgroundColor,
            borderWidth: 2,
            pointBackgroundColor: palette.chimiques.backgroundColor,
          },
          {
            label: "Pilot (corrected)",
            data: [0.1, 0, 0.14, 1.35],
            backgroundColor: "rgba(16, 185, 129, 0.2)",
            borderColor: palette.membrane.backgroundColor,
            borderWidth: 2,
            pointBackgroundColor: palette.membrane.backgroundColor,
          },
        ],
      };
    }
    
    if (viewType === "line") {
      // Pour le graphique en ligne, adapter les données avec les bonnes propriétés
      return {
        labels: baseData.labels,
        datasets: baseData.datasets.map((dataset) => ({
          ...dataset,
          fill: false,
          borderWidth: 3,
          tension: 0.4,
          pointRadius: 6,
          pointHoverRadius: 8,
          pointBackgroundColor: dataset.borderColor,
          pointBorderColor: dataset.borderColor,
          pointBorderWidth: 2,
        })),
      };
    }
    
    return baseData;
  };

  // Plugin pour gérer le fond du canvas
  const backgroundPlugin: Plugin<'bar' | 'line' | 'radar'> = {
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
      maintainAspectRatio: false,
      plugins: {
        customCanvasBackgroundColor: true,
        legend: {
          position: "top" as const,
          labels: {
            usePointStyle: modern,
            padding: modern ? (isMobile ? 15 : 20) : (isMobile ? 8 : 10),
            font: {
              size: isMobile ? 16 : 14,
              weight: modern ? 600 : 500,
            },
            color: "#1f2937",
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
          displayColors: true,
        },
      },
    };

    if (viewType === "stacked") {
      return {
        ...baseOptions,
        scales: {
          x: {
            stacked: true,
            grid: { display: false },
            ticks: { font: { size: isMobile ? 15 : 13, weight: modern ? 600 : 500 }, color: "#6b7280" },
          },
          y: {
            stacked: true,
            max: 3,
            grid: { color: "rgba(0, 0, 0, 0.05)", drawBorder: false },
            ticks: { font: { size: isMobile ? 14 : 12, weight: modern ? 500 : 400 }, color: "#9ca3af", stepSize: 0.5 },
          },
        },
      };
    }

    if (viewType === "grouped") {
      return {
        ...baseOptions,
        scales: {
          x: {
            stacked: false,
            grid: { display: false },
            ticks: { font: { size: isMobile ? 15 : 13, weight: modern ? 600 : 500 }, color: "#6b7280" },
          },
          y: {
            stacked: false,
            max: 2,
            grid: { color: "rgba(0, 0, 0, 0.05)", drawBorder: false },
            ticks: { font: { size: isMobile ? 14 : 12, weight: modern ? 500 : 400 }, color: "#9ca3af", stepSize: 0.2 },
          },
        },
      };
    }

    if (viewType === "line") {
      return {
        ...baseOptions,
        scales: {
          x: {
            grid: { display: false },
            ticks: { font: { size: isMobile ? 15 : 13, weight: modern ? 600 : 500 }, color: "#6b7280" },
          },
          y: {
            beginAtZero: true,
            max: 2,
            grid: { color: "rgba(0, 0, 0, 0.05)", drawBorder: false },
            ticks: { font: { size: isMobile ? 14 : 12, weight: modern ? 500 : 400 }, color: "#9ca3af", stepSize: 0.2 },
          },
        },
        elements: {
          line: {
            tension: 0.4,
            borderWidth: isMobile ? 4 : 3,
            fill: false,
          },
          point: {
            radius: isMobile ? 8 : 6,
            hoverRadius: isMobile ? 10 : 8,
            borderWidth: 2,
          },
        },
      };
    }

    if (viewType === "radar") {
      return {
        ...baseOptions,
        scales: {
          r: {
            beginAtZero: true,
            max: 2,
            ticks: {
              stepSize: 0.2,
              font: { size: isMobile ? 13 : 11 },
              color: "#9ca3af",
            },
            grid: {
              color: "rgba(0, 0, 0, 0.1)",
            },
          },
        },
      };
    }

    return baseOptions;
  }, [viewType, modern, isMobile]);

  const renderChart = () => {
    const data = getChartData();
    const options = chartOptions;

    switch (viewType) {
      case "stacked":
      case "grouped":
        return <Bar key={`bar-${viewType}`} data={data} options={options} plugins={[backgroundPlugin as Plugin<"bar">]} />;
      case "line":
        return <Line key={`line`} data={data} options={options} plugins={[backgroundPlugin as Plugin<"line">]} />;
      case "radar":
        return <Radar key={`radar`} data={data} options={options} plugins={[backgroundPlugin as Plugin<"radar">]} />;
      default:
        return <Bar key={`bar-default`} data={data} options={options} plugins={[backgroundPlugin as Plugin<"bar">]} />;
    }
  };

  return (
    <div className="w-full max-w-6xl mx-auto">
      <div className="flex flex-col lg:flex-row gap-6">
        {/* Graphique */}
        <div className="flex-1">
          <div className="p-6 md:p-8 bg-linear-to-br from-white to-gray-50 rounded-2xl shadow-xl border border-gray-100 min-h-[500px] sm:min-h-[600px] md:min-h-[400px]">
            <div className="h-[450px] sm:h-[550px] md:h-[350px]">
              {renderChart()}
            </div>
          </div>
        </div>

        {/* Boutons de sélection - Alignés verticalement à droite */}
        <div className="flex flex-col gap-3 lg:w-48">
          {/* Boutons de vue */}
          <div className="flex flex-col gap-2">
            <div className="text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1">
              Type de graphique
            </div>
            {views.map((view) => {
              const Icon = view.icon;
              const isActive = viewType === view.id;
              return (
                <button
                  key={view.id}
                  onClick={() => setViewType(view.id)}
                  className={`
                    flex items-center gap-2 px-4 py-2.5 rounded-lg font-medium text-sm
                    transition-all duration-200 w-full backdrop-blur-sm
                    ${
                      isActive
                        ? "bg-primary text-white shadow-lg border border-primary"
                        : "bg-white text-gray-800 border border-gray-300 hover:bg-gray-50 hover:border-gray-400"
                    }
                  `}
                  title={view.description}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="text-left">{view.label}</span>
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
