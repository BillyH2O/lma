import BenefitCard from "./BenefitCard";
import { whyUsData } from "./data/whyUs";

const WhyUsSection = () => {
  return (
    <section className="w-full bg-linear-to-b from-white to-gray-50 py-16 md:py-24 lg:py-32 px-4">
      <div className="container mx-auto max-w-7xl">
        {/* Header */}
        {/*<div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-black mb-6 leading-tight">
            {whyUsData.title}
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-gray-700 max-w-4xl mx-auto leading-relaxed">
            {whyUsData.description}
          </p>
        </div>*/}

        {/* Benefits Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 md:gap-8">
          {whyUsData.benefits.map((benefit) => (
            <BenefitCard
              key={benefit.id}
              title={benefit.title}
              icon={benefit.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;

