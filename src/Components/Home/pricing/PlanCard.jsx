import { CheckCircleIcon } from "../hero/Icons";

const PlanCard = ({ plan, billing, dark, isFirst }) => {
  const price = billing === "monthly" ? plan.price.monthly : plan.price.yearly

  return (
    <div className="flex flex-col flex-1 min-w-0 p-8 dark:bg-black dark:text-white transition-shadow duration-200 hover:shadow-lg">
      {/* Plan name + subtitle */}
      <div className="mb-6">
        <h3 className="text-[25px]  mb-1">{plan.name}</h3>
        <p className="text-[15px] text-gray-500">{plan.sub}</p>
      </div>

      {/* Price */}
      <div className="mb-6">
        <span className="text-[25px] font-bold tracking-tight">${price}</span>
        <span className="text-sm ml-1">/seat</span>
      </div>

      {/* CTA Button */}
      {plan.ctaStyle === "primary" ? (
        <button
          className="w-full py-2 rounded-lg text-[15px] font-medium
            bg-[#e8614a] text-white cursor-pointer outline-none
            transition-all duration-200 hover:bg-[#d4503a] active:scale-[0.98]"
        >
          {plan.cta}
        </button>
      ) : (
        <button className="dark:bg-black dark:text-white dark:hover:bg-zinc-800 w-full py-2 rounded-lg  text-black text-[15px] font-medium hover:bg-gray-200 ring ring-gray-400 hover:shadow-lg transition-all duration-200 active:scale-[0.98]">
          {plan.cta}
        </button>
      )}

      {/* Divider */}
      <div className="my-7 h-px " />

      {/* Feature list */}
      <ul className="flex flex-col gap-0">
        {plan.features.map((feature) => (
          <li
            key={feature}
            className="flex items-start gap-2.5 py-[7px] text-sm border-b last:border-b-0"
          >
            <span className="dark:text-white">
              <CheckCircleIcon />
            </span>
            {feature}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default PlanCard;
