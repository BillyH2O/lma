import StatCard from "./StatCard";

const StatsSection = () => {
  const stats = [
    { value: "50%", label: "économie" },
    { value: "99%", label: "d'impureté éliminés" },
    { value: "10x", label: "de pureté de l'eau" },
    { value: "5 ans", label: "d'expérience" },
  ];

  return (
    <section className="w-full bg-white py-32 px-4">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat, index) => (
            <StatCard key={index} value={stat.value} label={stat.label} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;

