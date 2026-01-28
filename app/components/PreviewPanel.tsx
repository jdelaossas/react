"use client";

import { useState } from "react";
import { cx } from "@/utils/cx";

interface PreviewPanelProps {
  className?: string;
}

// Sample Runway Calculator Preview Component
function RunwayCalculatorPreview() {
  const [cashBalance, setCashBalance] = useState(500000);
  const [monthlyBurn, setMonthlyBurn] = useState(50000);

  const runwayMonths = monthlyBurn > 0 ? Math.floor(cashBalance / monthlyBurn) : 0;

  const getRunwayStatus = () => {
    if (runwayMonths >= 18) return { color: "green", label: "Healthy", bg: "bg-green-500/20", text: "text-green-400" };
    if (runwayMonths >= 12) return { color: "yellow", label: "Monitor", bg: "bg-yellow-500/20", text: "text-yellow-400" };
    if (runwayMonths >= 6) return { color: "orange", label: "Warning", bg: "bg-orange-500/20", text: "text-orange-400" };
    return { color: "red", label: "Critical", bg: "bg-red-500/20", text: "text-red-400" };
  };

  const status = getRunwayStatus();

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-xl font-bold text-30x-primary mb-6">
        Runway Calculator
      </h1>

      <div className="space-y-5">
        <div>
          <label className="block text-sm text-30x-secondary mb-2">
            Cash Balance ($)
          </label>
          <input
            type="number"
            value={cashBalance}
            onChange={(e) => setCashBalance(Number(e.target.value))}
            className="w-full p-3 rounded-lg bg-30x-tertiary border border-30x text-30x-primary focus:border-30x-accent focus:outline-none transition-colors"
          />
        </div>

        <div>
          <label className="block text-sm text-30x-secondary mb-2">
            Monthly Burn Rate ($)
          </label>
          <input
            type="number"
            value={monthlyBurn}
            onChange={(e) => setMonthlyBurn(Number(e.target.value))}
            className="w-full p-3 rounded-lg bg-30x-tertiary border border-30x text-30x-primary focus:border-30x-accent focus:outline-none transition-colors"
          />
        </div>

        <div className="mt-8 p-6 rounded-xl bg-30x-tertiary border border-30x">
          <div className="text-center">
            <span className="text-5xl font-bold text-30x-accent">
              {runwayMonths}
            </span>
            <span className="text-lg text-30x-secondary ml-2">months</span>
          </div>
          <div className="text-center mt-4">
            <span className={cx("px-4 py-1.5 rounded-full text-sm font-medium", status.bg, status.text)}>
              {status.label}
            </span>
          </div>
        </div>

        {/* Visual runway bar */}
        <div className="mt-4">
          <div className="flex justify-between text-xs text-30x-muted mb-2">
            <span>0</span>
            <span>24+ months</span>
          </div>
          <div className="h-2 bg-30x-tertiary rounded-full overflow-hidden">
            <div
              className={cx(
                "h-full rounded-full transition-all duration-500",
                status.color === "green" ? "bg-green-500" :
                status.color === "yellow" ? "bg-yellow-500" :
                status.color === "orange" ? "bg-orange-500" :
                "bg-red-500"
              )}
              style={{ width: `${Math.min((runwayMonths / 24) * 100, 100)}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export function PreviewPanel({ className }: PreviewPanelProps) {
  return (
    <div className={cx("h-full bg-30x-background overflow-auto scrollbar-30x", className)}>
      <RunwayCalculatorPreview />
    </div>
  );
}
