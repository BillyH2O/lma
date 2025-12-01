import { Navbar } from "@/components/layout/navbar";
import Link from "next/link";

export const metadata = {
  title: "Politique de confidentialité - LMA Industries",
  description: "Politique de confidentialité et protection des données personnelles de LMA Industries",
};

export default function PolitiqueConfidentialite() {
  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Navbar solid={true} />
      <main className="flex-1 pt-24 pb-16 px-4 sm:px-8 md:px-16">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-black mb-8">
            Politique de confidentialité
          </h1>

          <div className="prose prose-lg max-w-none space-y-8 text-gray-700">
            <section>
              <p className="text-lg text-gray-600 mb-6">
                <strong>Dernière mise à jour :</strong> {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long', day: 'numeric' })}
              </p>
              <p>
                LMA Industries (&quot;nous&quot;, &quot;notre&quot; ou &quot;la société&quot;) s&apos;engage à protéger et respecter votre vie privée. Cette politique de confidentialité explique comment nous collectons, utilisons, divulguons et protégeons vos informations personnelles lorsque vous utilisez notre site web lma.industries.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-black mb-4">
                1. Collecte des données personnelles
              </h2>
              <p>
                Nous collectons les données personnelles suivantes lorsque vous utilisez notre site :
              </p>
              <ul className="list-disc ml-6 space-y-2 mt-4">
                <li>
                  <strong>Données d&apos;identification :</strong> nom, prénom, adresse email, numéro de téléphone
                </li>
                <li>
                  <strong>Données de navigation :</strong> adresse IP, type de navigateur, pages visitées, durée de visite
                </li>
                <li>
                  <strong>Données de contact :</strong> informations que vous nous fournissez via nos formulaires de contact
                </li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-black mb-4">
                2. Utilisation des données personnelles
              </h2>
              <p>
                Nous utilisons vos données personnelles aux fins suivantes :
              </p>
              <ul className="list-disc ml-6 space-y-2 mt-4">
                <li>Répondre à vos demandes et questions</li>
                <li>Vous fournir des informations sur nos produits et services</li>
                <li>Améliorer notre site web et nos services</li>
                <li>Respecter nos obligations légales et réglementaires</li>
                <li>Analyser l&apos;utilisation de notre site pour améliorer l&apos;expérience utilisateur</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-black mb-4">
                3. Base légale du traitement
              </h2>
              <p>
                Nous traitons vos données personnelles sur la base de :
              </p>
              <ul className="list-disc ml-6 space-y-2 mt-4">
                <li>Votre consentement lorsque vous nous fournissez vos données</li>
                <li>L&apos;exécution d&apos;un contrat ou de mesures précontractuelles</li>
                <li>Le respect de nos obligations légales</li>
                <li>Nos intérêts légitimes pour améliorer nos services</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-black mb-4">
                4. Conservation des données
              </h2>
              <p>
                Nous conservons vos données personnelles uniquement pendant la durée nécessaire aux finalités pour lesquelles elles ont été collectées, conformément aux obligations légales applicables.
              </p>
              <p>
                Les données de contact sont conservées pendant une durée maximale de 3 ans à compter de notre dernier contact avec vous, sauf obligation légale de conservation plus longue.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-black mb-4">
                5. Partage des données
              </h2>
              <p>
                Nous ne vendons, ne louons ni ne partageons vos données personnelles avec des tiers, sauf dans les cas suivants :
              </p>
              <ul className="list-disc ml-6 space-y-2 mt-4">
                <li>Avec votre consentement explicite</li>
                <li>Pour respecter une obligation légale ou une décision judiciaire</li>
                <li>Avec nos prestataires de services qui nous aident à exploiter notre site (hébergeur, outils d&apos;analyse), sous réserve qu&apos;ils respectent cette politique de confidentialité</li>
              </ul>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-black mb-4">
                6. Sécurité des données
              </h2>
              <p>
                Nous mettons en œuvre des mesures techniques et organisationnelles appropriées pour protéger vos données personnelles contre tout accès non autorisé, perte, destruction ou altération.
              </p>
              <p>
                Cependant, aucune méthode de transmission sur Internet ou de stockage électronique n&apos;est totalement sécurisée. Bien que nous nous efforcions d&apos;utiliser des moyens commercialement acceptables pour protéger vos données, nous ne pouvons garantir leur sécurité absolue.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-black mb-4">
                7. Vos droits
              </h2>
              <p>
                Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi Informatique et Libertés, vous disposez des droits suivants concernant vos données personnelles :
              </p>
              <ul className="list-disc ml-6 space-y-2 mt-4">
                <li><strong>Droit d&apos;accès :</strong> vous pouvez demander l&apos;accès à vos données personnelles</li>
                <li><strong>Droit de rectification :</strong> vous pouvez demander la correction de vos données inexactes</li>
                <li><strong>Droit à l&apos;effacement :</strong> vous pouvez demander la suppression de vos données</li>
                <li><strong>Droit à la limitation :</strong> vous pouvez demander la limitation du traitement de vos données</li>
                <li><strong>Droit à la portabilité :</strong> vous pouvez demander la récupération de vos données dans un format structuré</li>
                <li><strong>Droit d&apos;opposition :</strong> vous pouvez vous opposer au traitement de vos données</li>
                <li><strong>Droit de retirer votre consentement :</strong> lorsque le traitement est basé sur votre consentement</li>
              </ul>
              <p className="mt-4">
                Pour exercer ces droits, vous pouvez nous contacter à l&apos;adresse :{" "}
                <a href="mailto:contact@lma.industries" className="text-blue-600 hover:underline">contact@lma.industries</a>
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-black mb-4">
                8. Cookies
              </h2>
              <p>
                Notre site utilise des cookies pour améliorer votre expérience de navigation. Les cookies sont de petits fichiers texte stockés sur votre appareil lorsque vous visitez un site web.
              </p>
              <p>
                Nous utilisons des cookies pour :
              </p>
              <ul className="list-disc ml-6 space-y-2 mt-4">
                <li>Assurer le bon fonctionnement du site</li>
                <li>Analyser l&apos;utilisation du site</li>
                <li>Personnaliser votre expérience</li>
              </ul>
              <p className="mt-4">
                Vous pouvez configurer votre navigateur pour refuser les cookies, mais cela peut affecter certaines fonctionnalités du site.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-black mb-4">
                9. Modifications de la politique
              </h2>
              <p>
                Nous nous réservons le droit de modifier cette politique de confidentialité à tout moment. Toute modification sera publiée sur cette page avec une mise à jour de la date de &quot;Dernière mise à jour&quot;.
              </p>
              <p>
                Nous vous encourageons à consulter régulièrement cette page pour rester informé de la façon dont nous protégeons vos données.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-semibold text-black mb-4">
                10. Contact
              </h2>
              <p>
                Pour toute question concernant cette politique de confidentialité ou pour exercer vos droits, vous pouvez nous contacter :
              </p>
              <p className="ml-4 mt-4">
                <strong>LMA Industries</strong>
                <br />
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

