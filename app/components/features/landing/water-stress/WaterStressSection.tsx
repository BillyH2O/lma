import WaterStressCard from "./WaterStressCard";
import { waterStressData } from "./data/waterStress";

const WaterStressSection = () => {
  return (
    <section className="w-full bg-white py-16 md:py-24 lg:py-32 px-4 ">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-black mb-4">
            {waterStressData.title}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          <WaterStressCard
            value={waterStressData.currentStat.value}
            unit={waterStressData.currentStat.unit}
            label={waterStressData.currentStat.label}
            source={waterStressData.currentStat.source}
            isCurrent={true}
          />
          <WaterStressCard
            value={waterStressData.historicalStat.value}
            unit={waterStressData.historicalStat.unit}
            label={waterStressData.historicalStat.label}
            description={waterStressData.historicalStat.description}
            source={waterStressData.historicalStat.source}
            isCurrent={false}
          />
        </div>
      </div>
    </section>
  );
};

export default WaterStressSection;

