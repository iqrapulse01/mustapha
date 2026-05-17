import { usePageSEO } from '@/hooks/usePageSEO';
import Header from '@/components/feature/Header';
import Footer from '@/components/feature/Footer';
import Hero from './components/Hero';
import Intro from './components/Intro';
import ComparatifCards from './components/ComparatifCards';
import TableauComparatif from './components/TableauComparatif';
import Signes from './components/Signes';
import PourquoiNous from './components/PourquoiNous';
import Temoignage from './components/Temoignage';
import FAQ from './components/FAQ';
import QuoteForm from './components/QuoteForm';
import CTAFinal from './components/CTAFinal';

const breadcrumbSchema = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://couvreur-levis.com/' },
    { '@type': 'ListItem', position: 2, name: 'Toiture à Lévis', item: 'https://couvreur-levis.com/toiture-levis' },
  ],
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@type': 'Service',
  serviceType: 'Toiture résidentielle',
  provider: { '@type': 'LocalBusiness', '@id': 'https://couvreur-levis.com/#business' },
  areaServed: { '@type': 'City', name: 'Lévis' },
  description: "Services complets de toiture à Lévis : bardeau, tôle, membrane, toit blanc. Comparatif des matériaux et prix.",
  offers: {
    '@type': 'AggregateOffer',
    priceCurrency: 'CAD',
    lowPrice: '7000',
    highPrice: '85000',
    offerCount: '8',
  },
};

export default function ToiturePage() {
  usePageSEO({
    title: 'Toiture à Lévis | Comparatif Bardeau, Tôle, Membrane',
    description: 'Quel matériau pour votre toiture à Lévis ? Comparatif complet : bardeau, tôle, membrane élastomère. Soumission gratuite en 2h. 418-476-9950.',
    urlPath: '/toiture-levis',
    keywords: 'toiture Lévis, bardeau asphalte, toiture métal, membrane élastomère, comparatif toiture, couvreur',
    ogImage: 'https://readdy.ai/api/search-image?query=Professional%20roofing%20materials%20comparison%20display%20on%20clean%20concrete%20surface%2C%20asphalt%20shingle%20samples%2C%20dark%20grey%20metal%20roofing%20panels%2C%20white%20TPO%20membrane%20rolls%20arranged%20aesthetically%20with%20construction%20tools%2C%20soft%20natural%20lighting%20from%20above%2C%20modern%20professional%20product%20photography%2C%20warm%20burnt%20orange%20accent%20elements%20and%20color%20swatches%2C%20minimal%20clean%20background%2C%20deep%20charcoal%20and%20orange%20color%20palette%2C%20photorealistic%20high%20quality&width=1200&height=630&seq=og-toiture&orientation=landscape',
    ogImageAlt: 'Toiture à Lévis - Comparatif bardeau, tôle, membrane',
    jsonLdSchema: [breadcrumbSchema, serviceSchema],
  });

  return (
    <div className="font-inter min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Intro />
        <ComparatifCards />
        <TableauComparatif />
        <Signes />
        <PourquoiNous />
        <Temoignage />
        <FAQ />
        <QuoteForm />
        <CTAFinal />
      </main>
      <Footer />
    </div>
  );
}