interface StatCardProps {
  value: string;
  label: string;
}

const StatCard = ({ value, label }: StatCardProps) => {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="text-5xl md:text-6xl lg:text-7xl font-bold text-black mb-2">
        {value}
      </div>
      <p className="text-base md:text-lg text-gray-700">
        {label}
      </p>
    </div>
  );
};

export default StatCard;

