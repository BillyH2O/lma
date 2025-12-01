import StepCard from "./StepCard";
import { howItWorksData } from "./data/howItWorks";

const HowItWorksSection = () => {
  return (
    <section id="solution" className="relative w-full bg-black py-16 md:py-24 lg:py-32 px-4 sm:px-8 md:px-16 xl:px-0">
      <div className="w-full max-w-7xl mx-auto">
        {/* Titre et description alignés horizontalement sur PC */}
        <div className="flex flex-col lg:flex-row lg:items-start items-center gap-8 lg:gap-12 mb-16">
          <div className="lg:w-1/2">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6 text-center lg:text-left">
              {howItWorksData.title}
            </h2>
          </div>
          <div className="lg:w-1/2">
            <p className="text-base sm:text-lg md:text-xl text-gray-200 leading-relaxed text-center lg:text-left">
              {howItWorksData.description}
            </p>
          </div>
        </div>

        {/* Grille des 4 étapes */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8 md:gap-12">
          {howItWorksData.steps.map((step, index) => (
            <StepCard
              key={index}
              icon={step.icon}
              title={step.title}
              description={step.description}
              imageSrc={step.imageSrc}
              imageAlt={step.imageAlt}
              stepNumber={index + 1}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

