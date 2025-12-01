import Image from "next/image";
import { LucideIcon } from "lucide-react";

interface StepCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  imageSrc: string;
  imageAlt?: string;
  stepNumber: number;
}

const StepCard = ({ 
  title, 
  description, 
  imageSrc,
  imageAlt = "Étape du processus",
}: StepCardProps) => {
  return (
    <div className="relative flex flex-col rounded-lg overflow shadow-lg h-full border border-white/20 hover:shadow-xl hover:border-white/30 hover:scale-[1.01] transition-all duration-300 bg-white/10 backdrop-blur-md pb-8 group">
      {/* Image pleine largeur */}
      <div className="relative w-full aspect-4/3 overflow-hidden">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          className="object-cover rounded-t-lg"
        />
      </div>
      
      {/* Contenu texte */}
      <div className="p-6 md:p-8 space-y-3 flex-1 flex flex-col pb-8">
        <h3 className="text-xl md:text-2xl font-bold text-white">{title}</h3>
        <p className="text-sm md:text-base text-gray-200 leading-relaxed flex-1">
          {description}
        </p>
      </div>
      
      {/* Icône badge positionnée en bas, moitié dedans moitié dehors */}
      {/*<div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 translate-y-1/2 z-10">
        <div 
          className="w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center shadow-xl border-4 border-white"
          style={{ backgroundColor: "#001E37" }}
        >
          <Icon className="w-7 h-7 md:w-8 md:h-8 text-white" />
        </div>
      </div>*/}
    </div>
  );
};

export default StepCard;

