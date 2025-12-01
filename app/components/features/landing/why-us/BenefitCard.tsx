import { LucideIcon } from "lucide-react";

interface BenefitCardProps {
  title: string;
  icon: LucideIcon;
}

const BenefitCard = ({ title, icon: Icon }: BenefitCardProps) => {
  return (
    <div className="group flex flex-col items-center text-center p-8 bg-white rounded-2xl border-2 border-gray-100 hover:border-blue-300 hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 h-full">
      {/* Icon Container with Gradient */}
      <div className="relative mb-6">
        <div className="w-20 h-20 rounded-2xl bg-linear-to-br from-primary/80 to-primary flex items-center justify-center shadow-lg group-hover:shadow-xl group-hover:scale-110 transition-all duration-300">
          <Icon className="w-10 h-10 text-white" />
        </div>
        {/* Decorative circle */}
        <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-blue-200 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      
      {/* Title */}
      <h3 className="text-base md:text-md font-semibold text-gray-900 leading-relaxed group-hover:text-primary transition-colors duration-300 px-2">
        {title}
      </h3>
    </div>
  );
};

export default BenefitCard;

