import MultiViewChart from "./MultiViewChart";

const StatsChartSection = () => {
  return (
    <section className="dark relative w-full bg-gray-50 py-16 md:py-24 px-4 sm:px-8">
      <div className="w-full max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Comparaison des coûts
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 max-w-3xl mx-auto">
            Analyse comparative des coûts opérationnels entre différentes solutions de traitement d&apos;eau. Changez de perspective pour explorer les données sous différents angles.
          </p>
        </div>
        
        <MultiViewChart />
      </div>
    </section>
  );
};

export default StatsChartSection;

