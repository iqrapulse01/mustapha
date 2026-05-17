import { useEffect } from 'react';
import { usePageSEO } from '@/hooks/usePageSEO';
import { useTranslation } from 'react-i18next';
import FadeInSection from '@/components/base/FadeInSection';
import Header from '@/components/feature/Header';
import Footer from '@/components/feature/Footer';
import ContentConfidentialite from './components/ContentConfidentialite';

function setMeta(name: string, content: string) {
  let meta = document.querySelector(`meta[name="${name}"]`);
  if (!meta) {
    meta = document.createElement('meta');
    meta.setAttribute('name', name);
    document.head.appendChild(meta);
  }
  meta.setAttribute('content', content);
}

function removeOldLdJson() {
  const existing = document.querySelectorAll('script[type="application/ld+json"]');
  existing.forEach((el) => {
    if (el.id === 'confidentialite-ld') el.remove();
  });
}

export default function PolitiqueConfidentialitePage() {
  const { t } = useTranslation('confidentialite');

  usePageSEO({
    title: "Politique de confidentialité | Couvreur-Lévis.com",
    description: "Politique de confidentialité de Couvreur-Lévis.com. Comment nous protégeons vos données personnelles et respectons la loi 25 du Québec.",
    urlPath: "/politique-confidentialite",
    keywords: "politique confidentialité, Loi 25, données personnelles, Couvreur-Lévis.com, Québec",
    ogImage: 'https://readdy.ai/api/search-image?query=Modern%20digital%20security%20concept%20with%20glowing%20padlock%20icon%20on%20dark%20background%2C%20shield%20protection%20symbol%20with%20data%20encryption%20streams%2C%20clean%20cybersecurity%20visualization%2C%20blue%20and%20orange%20light%20particles%20forming%20protective%20barrier%20around%20personal%20data%2C%20deep%20charcoal%20and%20navy%20background%20with%20burnt%20orange%20security%20accent%20highlights%2C%20photorealistic%203D%20render%20with%20professional%20tech%20atmosphere&width=1200&height=630&seq=og-confidentialite&orientation=landscape',
    ogImageAlt: 'Confidentialité - Vos données protégées',
    jsonLdSchema: {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://couvreur-levis.com/' },
        { '@type': 'ListItem', position: 2, name: 'Politique confidentialité', item: 'https://couvreur-levis.com/politique-confidentialite' },
      ],
    },
  });

  useEffect(() => {
    document.title = "Politique de confidentialité | Couvreur-Lévis.com";
    setMeta('description', "Politique de confidentialité de Couvreur-Lévis.com. Comment nous protégeons vos données personnelles et respectons la loi 25 du Québec.");
    setMeta('keywords', 'politique confidentialité, Loi 25, données personnelles, Couvreur-Lévis.com, Québec');

    removeOldLdJson();

    const ld = {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: "Politique de confidentialité",
      url: "https://couvreur-levis.com/politique-confidentialite",
      description: "Politique de confidentialité de Couvreur-Lévis.com. Comment nous protégeons vos données personnelles et respectons la loi 25 du Québec.",
      publisher: {
        "@type": "Organization",
        name: "Couvreur-Lévis.com",
        url: "https://couvreur-levis.com",
        address: {
          "@type": "PostalAddress",
          addressLocality: "Lévis",
          addressRegion: "QC",
          addressCountry: "CA",
        },
      },
      dateModified: "2026-05-16",
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = 'confidentialite-ld';
    script.textContent = JSON.stringify(ld);
    document.head.appendChild(script);

    return () => {
      removeOldLdJson();
    };
  }, []);

  const navigateTo = (path: string) => {
    if (window.REACT_APP_NAVIGATE) {
      window.REACT_APP_NAVIGATE(path);
    }
  };

  return (
    <div className="font-inter min-h-screen bg-white">
      <Header />
      <main>
        {/* Hero compact */}
        <section className="bg-soft-gray pt-24 md:pt-32 pb-8 md:pb-12">
          <div className="max-w-3xl mx-auto px-4 md:px-6">
            {/* Breadcrumb */}
            <nav className="mb-4 md:mb-6">
              <ol className="flex items-center gap-2 text-xs md:text-sm text-gray-500">
                <li>
                  <a
                    href="/"
                    onClick={(e) => { e.preventDefault(); navigateTo('/'); }}
                    className="hover:text-copper transition-colors"
                  >
                    {t('breadcrumb_home')}
                  </a>
                </li>
                <li className="w-4 h-4 flex items-center justify-center">
                  <i className="ri-arrow-right-s-line text-gray-400" />
                </li>
                <li className="text-slate-primary font-medium">
                  {t('breadcrumb_current')}
                </li>
              </ol>
            </nav>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-manrope font-bold text-slate-primary mb-3">
              {t('hero_h1')}
            </h1>
            <p className="text-sm md:text-base text-gray-500">
              {t('hero_date')}
            </p>
          </div>
        </section>

        <FadeInSection delay={150}><ContentConfidentialite /></FadeInSection>
      </main>
      <Footer />
    </div>
  );
}