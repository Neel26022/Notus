import { useState } from "react";
import PlanCard from "./PlanCard";

const PLANS = [
  {
    name: "Growth",
    sub: "Early stage teams",
    price: { monthly: 8, yearly: 6 },
    cta: "Start building",
    ctaStyle: "outline",
    features: [
      "Up to 5 active agents",
      "50 simulation runs",
      "Visual builder access",
      "GitHub + Zapier integration",
      "Basic support",
      "1 team workspace",
      "Workflow APIs",
      "Community Slack access",
    ],
  },
  {
    name: "Scale",
    sub: "Fast moving startups",
    price: { monthly: 12, yearly: 10 },
    cta: "Start for free",
    ctaStyle: "primary",
    popular: true,
    features: [
      "Up to 25 active agents",
      "150 simulation runs",
      "Visual builder access",
      "GitHub + Zapier integration",
      "Priority support",
      "3 team workspace",
      "Workflow APIs",
      "Priority Slack access",
    ],
  },
  {
    name: "Enterprise",
    sub: "Large enterprises",
    price: { monthly: 25, yearly: 20 },
    cta: "Contact sales",
    ctaStyle: "outline",
    features: [
      "Unlimited active agents",
      "Unlimited simulation runs",
      "Visual builder access",
      "GitHub + Zapier integration",
      "Priority support",
      "Unlimited team workspace",
      "Workflow APIs",
      "Priority Slack access",
      "Access to Fight Club",
    ],
  },
];

const Pricing = () => {
  const [billing, setBilling] = useState("monthly")

  return (
    <section
      id="pricing"
      className="bg-white dark:bg-black text-black dark:text-white border-t border-zinc-200 dark:border-zinc-800"
    >
      {/* Main container */}
      <div className="max-w-7xl mx-auto w-full border-x border-gray-200 dark:border-zinc-800 px-4 pt-10 pb-10 md:pt-20 md:pb-20 flex flex-col items-center justify-center">
        {/* Inner content */}
        <div className="relative z-10 max-w-2xl lg:max-w-4xl w-full flex flex-col items-center">
          {/* Header */}
          <p className="text-[#e8614a] text-[13px] font-bold uppercase tracking-wider mb-3">
            Pricing
          </p>

          <h2 className="tracking-tight text-[23px] md:text-4xl text-center">
            Simple and Feasible Pricing
          </h2>

          {/* Toggle */}
          <div className="mt-8">
            <div className="inline-flex rounded-[5px] py-2 px-4 bg-gray-100 dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800">
              <button
                onClick={() => setBilling("monthly")}
                className={`px-6 py-2 rounded-[5px] text-sm  font-semibold transition 
                  ${
                    billing === "monthly"
                      ? "bg-white dark:bg-black shadow text-black dark:text-white"
                      : "text-gray-500 dark:text-gray-400"
                  }`}
              >
                Monthly
              </button>

              <button
                onClick={() => setBilling("yearly")}
                className={`flex items-center gap-2 px-6 py-2 rounded-[5px] text-sm font-semibold transition 
                  ${
                    billing === "yearly"
                      ? "bg-white dark:bg-black shadow text-black dark:text-white"
                      : "text-gray-500 dark:text-gray-400"
                  }`}
              >
                Yearly
                <span className="text-[10px] bg-[#e8614a] text-white px-2 py-0.5 rounded-full">
                  -20%
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="w-full h-[1px] bg-gray-200 dark:bg-zinc-800"></div>

      {/* Cards */}
      <div className="max-w-7xl mx-auto w-full border-x border-gray-200 dark:border-zinc-800">
        <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-200 dark:divide-zinc-800">
          {PLANS.map((plan) => (
            <div key={plan.name} className="p-6 md:p-8">
              <PlanCard plan={plan} billing={billing} />
            </div>
          ))}
        </div>
      </div>

      <div className="w-full h-[1px] bg-gray-200 dark:bg-zinc-800"></div>
    </section>
  );
};

export default Pricing;