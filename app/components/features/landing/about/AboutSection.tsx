import Image from "next/image";

interface AboutSectionProps {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt?: string;
}

const AboutSection = ({
  title,
  description,
  imageSrc,
  imageAlt = "Image",
}: AboutSectionProps) => {
  return (
    <section className="relative w-full h-full bg-white">
      <div className="w-full max-w-7xl mx-auto flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-12 xl:gap-20 py-16 md:py-24 lg:py-32 px-4 sm:px-8 xl:px-16">
        {/* Image sur le côté gauche */}
        <div className="w-full lg:w-1/2 flex justify-center lg:justify-start">
          <Image
            src={imageSrc}
            alt={imageAlt}
            width={600}
            height={600}
            className="w-full max-w-md lg:max-w-lg xl:max-w-xl h-auto object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Contenu texte sur le côté droit */}
        <div className="flex flex-col justify-center gap-6 text-center lg:text-left w-full lg:w-1/2">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-gray-900">
            {title}
          </h2>
          <p className="text-base sm:text-lg md:text-xl text-gray-600 leading-relaxed">
            {description}
          </p>
          
          {/* Boutons */}
          <div className="flex flex-col sm:flex-row gap-4 mt-4 justify-center lg:justify-start">
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center px-6 py-3 bg-[#001E37] text-white font-semibold rounded-lg hover:bg-[#001E37]/80 transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              En savoir plus
            </a>
            <a
              href="#statistics"
              className="inline-flex items-center justify-center px-6 py-3 bg-white text-[#001E37] font-semibold rounded-lg border-2 border-[#001E37]/10 hover:bg-blue-50 transition-colors duration-200 shadow-md hover:shadow-lg"
            >
              Voir les statistiques
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

