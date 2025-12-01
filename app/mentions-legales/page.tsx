import { Navbar } from "@/components/layout/navbar";
import Link from "next/link";

export const metadata = {
  title: "Mentions légales - LMA Industries",
  description: "Mentions légales du site LMA Industries",
};

export default function MentionsLegales() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar solid={true} />
      <main className="flex-1 pt-24 pb-16 px-4 sm:px-8 md:px-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-8">
            Mentions légales
          </h1>

          <div className="prose prose-lg max-w-none space-y-8 text-gray-700">
            <section>
              <h2 className="text-2xl font-semibold text-black mb-4">
                1. Éditeur du site
              </h2>
              <p>
                Le site <strong>lma.industries</strong> est édité par :
              </p>
              <p className="ml-4">
                <strong>LMA Industries</strong>
                <br />
                Email : <a href="mailto:contact@lma.industries" className="text-blue-600 hover:underline">contact@lma.industries</a>
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-black mb-4">
                2. Directeur de publication
              </h2>
              <p>
                Le directeur de publication est le représentant légal de LMA Industries.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-black mb-4">
                3. Hébergement
              </h2>
              <p>
                Le site est hébergé par un prestataire d&apos;hébergement web. Pour toute question concernant l&apos;hébergement, veuillez nous contacter à l&apos;adresse :{" "}
                <a href="mailto:contact@lma.industries" className="text-blue-600 hover:underline">contact@lma.industries</a>
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-black mb-4">
                4. Propriété intellectuelle
              </h2>
              <p>
                L&apos;ensemble du contenu de ce site (textes, images, vidéos, logos, graphismes, etc.) est la propriété exclusive de LMA Industries, sauf mention contraire.
              </p>
              <p>
                Toute reproduction, représentation, modification, publication, adaptation de tout ou partie des éléments du site, quel que soit le moyen ou le procédé utilisé, est interdite sans autorisation écrite préalable de LMA Industries.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-black mb-4">
                5. Protection des données personnelles
              </h2>
              <p>
                Les données personnelles collectées sur ce site sont traitées conformément à notre{" "}
                <Link href="/politique-de-confidentialite" className="text-blue-600 hover:underline">
                  politique de confidentialité
                </Link>
                .
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-black mb-4">
                6. Responsabilité
              </h2>
              <p>
                LMA Industries s&apos;efforce d&apos;assurer l&apos;exactitude et la mise à jour des informations diffusées sur ce site. Cependant, LMA Industries ne peut garantir l&apos;exactitude, la précision ou l&apos;exhaustivité des informations mises à disposition sur ce site.
              </p>
              <p>
                LMA Industries ne pourra être tenue responsable des dommages directs ou indirects causés au matériel de l&apos;utilisateur lors de l&apos;accès au site, et résultant soit de l&apos;utilisation d&apos;un matériel ne répondant pas aux spécifications, soit de l&apos;apparition d&apos;un bug ou d&apos;une incompatibilité.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-black mb-4">
                7. Liens hypertextes
              </h2>
              <p>
                Le site peut contenir des liens hypertextes vers d&apos;autres sites présents sur le réseau Internet. Les liens vers ces autres ressources vous font quitter le site lma.industries.
              </p>
              <p>
                Il est possible de créer un lien vers la page d&apos;accueil de ce site sans autorisation expresse de l&apos;éditeur. Aucune autorisation ni demande d&apos;information préalable ne peut être exigée par l&apos;éditeur à l&apos;égard d&apos;un site qui souhaite établir un lien vers le site de l&apos;éditeur.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-black mb-4">
                8. Droit applicable
              </h2>
              <p>
                Les présentes mentions légales sont régies par le droit français. En cas de litige et à défaut d&apos;accord amiable, le litige sera porté devant les tribunaux français conformément aux règles de compétence en vigueur.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-black mb-4">
                9. Contact
              </h2>
              <p>
                Pour toute question concernant les présentes mentions légales, vous pouvez nous contacter à l&apos;adresse suivante :
              </p>
              <p className="ml-4">
                Email : <a href="mailto:contact@lma.industries" className="text-blue-600 hover:underline">contact@lma.industries</a>
              </p>
            </section>
          </div>

          <div className="mt-12 pt-8 border-t border-gray-200">
            <Link
              href="/"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
            >
              ← Retour à l&apos;accueil
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}

