interface WaterStressCardProps {
  value: string;
  unit: string;
  label: string;
  description?: string;
  source: string;
  isCurrent?: boolean;
}

const WaterStressCard = ({
  value,
  unit,
  label,
  description,
  source,
  isCurrent = false,
}: WaterStressCardProps) => {
  return (
    <div className={`flex flex-col items-center text-center p-8 bg-white rounded-xl border-2 ${isCurrent ? 'border-red-500' : 'border-gray-200'} hover:shadow-lg transition-shadow duration-300`}>
      <div className={`text-6xl md:text-7xl font-bold mb-2 ${isCurrent ? 'text-red-600' : 'text-green-600'}`}>
        {value}
      </div>
      <div className="text-xl md:text-2xl font-semibold text-gray-700 mb-4">
        {unit}
      </div>
      <p className="text-base md:text-lg text-gray-800 mb-2 max-w-md">
        {label}
      </p>
      {description && (
        <p className="text-sm md:text-base text-gray-600 mb-4 max-w-md">
          {description}
        </p>
      )}
      <p className="text-xs md:text-sm text-gray-500 italic">
        {source}
      </p>
    </div>
  );
};

export default WaterStressCard;

