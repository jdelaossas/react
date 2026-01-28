export interface Template {
  id: string;
  title: string;
  description: string;
  prompt: string;
  icon: string;
}

export const templates: Template[] = [
  {
    id: "runway-calculator",
    title: "Runway Calculator",
    description: "Calcula meses de operación",
    prompt: "Crea una calculadora de runway que muestre cuántos meses puede operar una startup según burn rate y cash actual. Incluye visualización del runway restante y alertas cuando quede poco tiempo.",
    icon: "📊",
  },
  {
    id: "idea-generator",
    title: "Idea Generator",
    description: "Genera ideas validadas",
    prompt: "Crea un generador de ideas de startup validadas basado en tendencias del mercado y problemas reales de usuarios. Incluye análisis de competencia y potencial de mercado.",
    icon: "💡",
  },
  {
    id: "pitch-analyzer",
    title: "Pitch Analyzer",
    description: "Analiza pitch decks",
    prompt: "Crea una herramienta que analice pitch decks y dé feedback estructurado sobre narrative, problema/solución, mercado, tracción, equipo y ask. Incluye score y recomendaciones específicas.",
    icon: "🎯",
  },
  {
    id: "unit-economics",
    title: "Unit Economics",
    description: "CAC, LTV y métricas SaaS",
    prompt: "Crea una calculadora de CAC, LTV y unit economics para SaaS. Incluye ratio LTV/CAC, payback period, y visualizaciones de la salud del negocio.",
    icon: "📈",
  },
  {
    id: "mrr-calculator",
    title: "MRR/ARR Calculator",
    description: "Proyección de ingresos",
    prompt: "Crea una calculadora que proyecte ingresos recurrentes mensuales (MRR) y anuales (ARR). Incluye churn, expansión, y gráficos de crecimiento.",
    icon: "💰",
  },
  {
    id: "tam-sam-som",
    title: "Market Size",
    description: "TAM/SAM/SOM Calculator",
    prompt: "Crea una calculadora de tamaño de mercado TAM/SAM/SOM con metodología bottom-up y top-down. Incluye visualización de embudo de mercado y assumptions editables.",
    icon: "🌍",
  },
];

// Sample generated code for the builder preview
export const sampleGeneratedCode = `"use client";

import { useState } from "react";

export default function RunwayCalculator() {
  const [cashBalance, setCashBalance] = useState<number>(500000);
  const [monthlyBurn, setMonthlyBurn] = useState<number>(50000);

  const runwayMonths = monthlyBurn > 0
    ? Math.floor(cashBalance / monthlyBurn)
    : 0;

  const getRunwayStatus = () => {
    if (runwayMonths >= 18) return { color: "green", label: "Healthy" };
    if (runwayMonths >= 12) return { color: "yellow", label: "Monitor" };
    if (runwayMonths >= 6) return { color: "orange", label: "Warning" };
    return { color: "red", label: "Critical" };
  };

  const status = getRunwayStatus();

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-6">
        Runway Calculator
      </h1>

      <div className="space-y-4">
        <div>
          <label className="block text-sm mb-2">
            Cash Balance ($)
          </label>
          <input
            type="number"
            value={cashBalance}
            onChange={(e) => setCashBalance(Number(e.target.value))}
            className="w-full p-3 rounded-lg border"
          />
        </div>

        <div>
          <label className="block text-sm mb-2">
            Monthly Burn Rate ($)
          </label>
          <input
            type="number"
            value={monthlyBurn}
            onChange={(e) => setMonthlyBurn(Number(e.target.value))}
            className="w-full p-3 rounded-lg border"
          />
        </div>

        <div className="mt-8 p-4 rounded-lg bg-gray-100">
          <div className="text-center">
            <span className="text-4xl font-bold">
              {runwayMonths}
            </span>
            <span className="text-lg ml-2">months</span>
          </div>
          <div className="text-center mt-2">
            <span className={\`px-3 py-1 rounded-full text-sm \${
              status.color === 'green' ? 'bg-green-100 text-green-800' :
              status.color === 'yellow' ? 'bg-yellow-100 text-yellow-800' :
              status.color === 'orange' ? 'bg-orange-100 text-orange-800' :
              'bg-red-100 text-red-800'
            }\`}>
              {status.label}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}`;

// Mock AI responses for the builder
export const mockAIResponses = [
  {
    type: "thinking",
    content: "Analizando tu solicitud...",
    delay: 500,
  },
  {
    type: "step",
    content: "Creando estructura del componente React",
    delay: 1000,
  },
  {
    type: "step",
    content: "Agregando lógica de cálculo",
    delay: 1500,
  },
  {
    type: "step",
    content: "Diseñando interfaz de usuario",
    delay: 2000,
  },
  {
    type: "step",
    content: "Aplicando estilos y animaciones",
    delay: 2500,
  },
  {
    type: "complete",
    content: "Tu herramienta está lista",
    delay: 3000,
  },
];
