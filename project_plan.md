# Couvreur Lévis — Homepage Premium

## 1. Project Description
Site vitrine premium pour Couvreur Lévis, entreprise de toiture résidentielle à Lévis, QC. Objectif : générer des soumissions via une homepage convaincante, optimisée SEO local, avec ton québécois authentique. Cible : propriétaires de maisons à Lévis et environs confrontés à des problèmes de toiture.

## 2. Page Structure
- `/` — Homepage (toutes les sections en une seule page)
- `/a-propos` — À propos (future)
- `/services` — Services (future)
- `/soumission` — Soumission (future)

## 3. Core Features
- [x] Header sticky avec navigation et CTA cuivre
- [x] Hero plein écran avec overlay et badges confiance
- [x] Section empathie (problèmes hiver québécois)
- [x] Grille services 3x2 avec icônes
- [x] Section "Pourquoi nous" 4 colonnes
- [x] Process 4 étapes timeline horizontale
- [x] Zones desservies (secteurs Lévis)
- [x] Témoignages clients 3 cards
- [x] FAQ accordéon 6 questions
- [x] CTA finale pleine largeur cuivre
- [x] Footer 3 colonnes avec NAP
- [x] SEO technique (Schema LocalBusiness, meta tags, alt text)
- [x] Animations scroll reveals subtiles
- [x] Mobile-first responsive
- [x] Numéro téléphone cliquable (tel:)

## 4. Data Model Design
Pas de base de données requise pour cette phase. Les données sont statiques/mockées dans les fichiers de traduction i18n.

## 5. Backend / Third-party Integration Plan
- Supabase : non requis actuellement
- Shopify : non requis
- Stripe : non requis
- Form soumission : utilisation du système de formulaires Readdy (get_form_url)

## 6. Development Phase Plan

### Phase 1 : Fondations + Sections principales
- Goal : Configurer le design system (couleurs, fonts, animations) et construire les sections visuelles clés
- Deliverable : Header, Hero, Empathie, Services, Pourquoi Nous — visibles et fonctionnels

### Phase 2 : Sections secondaires + SEO + Polissage
- Goal : Compléter les sections restantes, intégrer le SEO technique, ajouter les animations finales
- Deliverable : Process, Zones, Témoignages, FAQ, CTA, Footer, Schema.org, meta tags, animations scroll