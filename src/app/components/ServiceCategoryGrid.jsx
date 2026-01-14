import { Wrench, Zap, Hammer, PaintBucket, HardHat, Cpu, Users, Car } from "lucide-react";

const categories = [
  { id: 1, name: "On-Demand\nServices", icon: Wrench, bgColor: "bg-orange-500", textColor: "text-white" },
  { id: 2, name: "Cleaners &\nMaids", icon: Users, bgColor: "bg-blue-400", textColor: "text-white" },
  { id: 3, name: "Daily Wage\nLabour", icon: HardHat, bgColor: "bg-teal-600", textColor: "text-white" },
  { id: 4, name: "Tech IT\nSupport", icon: Cpu, bgColor: "bg-sky-400", textColor: "text-white" },
  { id: 5, name: "Electricians &\nPlumbers", icon: Zap, bgColor: "bg-lime-500", textColor: "text-white" },
  { id: 6, name: "Carpenters &\nMasons", icon: Hammer, bgColor: "bg-orange-400", textColor: "text-white" },
  { id: 7, name: "Painters &\nRepairs", icon: PaintBucket, bgColor: "bg-blue-300", textColor: "text-white" },
  { id: 8, name: "Drivers &\nDelivery", icon: Car, bgColor: "bg-amber-200", textColor: "text-gray-800" },
];

export function ServiceCategoryGrid({ onCategoryClick }) {
  return (
    <div className="px-4 pb-6">
      <div className="grid grid-cols-4 gap-3">
        {categories.map((category) => {
          const Icon = category.icon;
          return (
            <button
              key={category.id}
              onClick={() => onCategoryClick && onCategoryClick(category)}
              className={`flex flex-col items-center gap-2 rounded-2xl ${category.bgColor} p-4 transition-transform active:scale-95`}
            >
              <Icon className={`h-8 w-8 ${category.textColor}`} />
              <span className={`text-center text-xs font-semibold leading-tight ${category.textColor}`}>
                {category.name}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
