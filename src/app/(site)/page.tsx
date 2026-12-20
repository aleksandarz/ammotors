import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
import SplitFeatureSection from "@/components/SplitFeatureSection";

export default function Home() {
  return (
    <>
      <main className="flex-1">
        <Hero />
        <AboutSection />
        <SplitFeatureSection
          id="otkup-prodaja"
          title={["OTKUP VOZILA"]}
          description="Otkupljujemo sve vrste vozila – ispravna, neispravna i havarisana, bez obzira na marku, model ili godište. Izlazimo na teren, radimo besplatnu procenu i isplaćujemo odmah, u kešu, bez čekanja i suvišne papirologije. Kako otkup podrazumeva brzu isplatu i preuzimanje svih obaveza oko vozila, otkupna cena je niža od tržišne vrednosti – to je cena koju plaćamo za brzinu, jednostavnost i sigurnost celog procesa."
          ctaLabel="Saznajte više"
          ctaHref="/#kontakt"
          imageSrc="/images/otkup-prodaja.jpg"
          imageAlt="Otkup i prodaja vozila u AM Motors"
          imagePosition="left"
        />
        <SplitFeatureSection
          id="usluzna-prodaja"
          title={["USLUŽNA PRODAJA VOZILA"]}
          description="Prodajemo vaše vozilo umesto vas. Vozilo preuzimamo na prodaju, radimo procenu i određujemo realnu cenu, oglašavamo ga, odgovaramo na pozive kupaca i vodimo ceo proces do potpisivanja ugovora i isplate. Vi ne gubite vreme na oglase i razgledanja, a vozilo se prodaje po tržišnoj ceni."
          ctaLabel="Saznajte više"
          ctaHref="/#kontakt"
          imageSrc="/images/uvoz-vozila.jpg"
          imageAlt="Uslužna prodaja vozila u AM Motors"
          imagePosition="right"
        />
      </main>
    </>
  );
}
