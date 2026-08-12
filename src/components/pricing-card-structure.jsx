import { Check, Sparkles } from "lucide-react";
import { DEFAULT_PLANS } from "../api_data/pricing-plan";

export default function PricingCards({
  plans = DEFAULT_PLANS,
  currency = "₹",
  onSelectPlan,
}) {
  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-200 py-14 px-6">
      <div className="max-w-5xl mx-auto">
        {/* Cards */}
        <div
          className="grid gap-4 items-start"
          style={{
            gridTemplateColumns: `repeat(auto-fit, minmax(200px, 1fr))`,
          }}
        >
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative rounded-2xl p-5 border backdrop-blur-xl transition-transform hover:-translate-y-1 ${
                plan.highlighted
                  ? "bg-white/[0.07] border-cyan-400/30 shadow-xl shadow-cyan-500/10 md:scale-105"
                  : "bg-white/5 border-white/10"
              }`}
            >
              {plan.highlighted && (
                <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1 text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-cyan-500 text-slate-950">
                  <Sparkles size={10} />
                  Most Popular
                </div>
              )}

              <h2 className="text-sm font-semibold text-white mb-0.5">
                {plan.name}
              </h2>
              <p className="text-xs text-slate-400 mb-4">{plan.tagline}</p>

              <div className="mb-4">
                <span className="text-2xl font-bold text-white">
                  {currency}
                  {plan.price}
                </span>
                <span className="text-slate-500 text-xs">
                  {plan.price === 0 ? "" : ` / month`}
                </span>
              </div>

              <ul className="space-y-2 mb-5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-xs text-slate-300"
                  >
                    <Check
                      size={13}
                      className="text-cyan-400 shrink-0 mt-0.5"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                onClick={() => {
                  if (plan.price === 0) {
                    alert(`You're now on the ${plan.name} plan!`);
                  } else if (plan.price === 2999) {
                    alert(`Thank you for Choosing ${plan.name}! Our sales team will contact you shortly.`);
                  } else {
                    alert(`Thank you for Choosing ${plan.name} plan!`);
                  }
                  onSelectPlan?.(plan);
                }}
                className={`w-full py-2 rounded-lg text-xs font-medium transition-all ${
                  plan.highlighted
                    ? "bg-cyan-500 hover:bg-cyan-400 text-slate-950"
                    : "bg-white/10 hover:bg-white/15 text-white border border-white/10"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
