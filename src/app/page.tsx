"use client";

import React from "react";
import Link from "next/link";
import { Button } from "../components/ui/Button";
import {
  ChartBarIcon,
  DocumentTextIcon,
  CalculatorIcon,
  ShieldCheckIcon,
  CloudArrowUpIcon,
  CurrencyDollarIcon,
  BuildingOfficeIcon,
  UserGroupIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  PlayCircleIcon,
  StarIcon,
} from "@heroicons/react/24/outline";

export default function LandingPage() {
  const features = [
    {
      name: "États Financiers SYSCOHADA",
      description:
        "Générez automatiquement vos bilans, comptes de résultat et tableaux de flux conformes aux normes OHADA.",
      icon: DocumentTextIcon,
      color: "text-blue-600",
      bgColor: "bg-blue-100",
    },
    {
      name: "Calculs Fiscaux Automatisés",
      description:
        "Calculez précisément vos impôts sur les sociétés et TVA selon la réglementation camerounaise.",
      icon: CalculatorIcon,
      color: "text-green-600",
      bgColor: "bg-green-100",
    },
    {
      name: "Rapports Professionnels",
      description:
        "Créez des rapports détaillés avec analyses financières et recommandations d'experts.",
      icon: ChartBarIcon,
      color: "text-purple-600",
      bgColor: "bg-purple-100",
    },
    {
      name: "Gestion Documentaire",
      description:
        "Organisez et gérez tous vos documents financiers avec recherche avancée et archivage sécurisé.",
      icon: CloudArrowUpIcon,
      color: "text-orange-600",
      bgColor: "bg-orange-100",
    },
    {
      name: "Conformité Réglementaire",
      description:
        "Respectez automatiquement toutes les obligations comptables et fiscales du Cameroun.",
      icon: ShieldCheckIcon,
      color: "text-red-600",
      bgColor: "bg-red-100",
    },
    {
      name: "Analyses Financières",
      description:
        "Obtenez des insights précieux avec des tableaux de bord interactifs et des KPIs en temps réel.",
      icon: CurrencyDollarIcon,
      color: "text-indigo-600",
      bgColor: "bg-indigo-100",
    },
  ];

  const benefits = [
    "Conformité SYSCOHADA garantie",
    "Calculs fiscaux précis",
    "Rapports professionnels",
    "Interface en français",
    "Support expert inclus",
    "Mises à jour automatiques",
  ];

  const testimonials = [
    {
      name: "Marie Dubois",
      role: "Directrice Financière, TechCorp Inc.",
      content:
        "DSF Platform a révolutionné notre gestion financière. Les rapports SYSCOHADA sont générés en quelques clics et parfaitement conformes.",
      rating: 5,
    },
    {
      name: "Jean-Paul Kamga",
      role: "Expert-Comptable, Cabinet Kamga & Associés",
      content:
        "Un outil indispensable pour tous les professionnels de la comptabilité au Cameroun. L'interface est intuitive et les calculs fiscaux impeccables.",
      rating: 5,
    },
    {
      name: "Fatima Nkomo",
      role: "CEO, FinancePlus Ltd.",
      content:
        "Grâce à DSF Platform, nous avons réduit de 70% le temps consacré à la préparation de nos états financiers. Excellent investissement !",
      rating: 5,
    },
  ];

  const stats = [
    { label: "Entreprises Clientes", value: "500+" },
    { label: "Rapports Générés", value: "10,000+" },
    { label: "Temps Économisé", value: "70%" },
    { label: "Satisfaction Client", value: "98%" },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <h1 className="text-2xl font-bold text-blue-600">
                  DSF Platform
                </h1>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <Link href="/auth/login">
                <Button variant="outline">Connexion</Button>
              </Link>
              <Link href="/auth/register">
                <Button>Essai Gratuit</Button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-50 via-white to-purple-50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 mb-6">
              La Solution Comptable
              <span className="text-blue-600 block">SYSCOHADA Complète</span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Automatisez votre comptabilité, générez vos états financiers
              conformes OHADA et calculez vos impôts avec précision. Conçu
              spécialement pour les entreprises camerounaises.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link href="/auth/register">
                <Button size="lg" className="text-lg px-8 py-4">
                  Commencer Gratuitement
                  <ArrowRightIcon className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Button variant="outline" size="lg" className="text-lg px-8 py-4">
                <PlayCircleIcon className="mr-2 h-5 w-5" />
                Voir la Démo
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white mb-2">
                  {stat.value}
                </div>
                <div className="text-blue-100">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Fonctionnalités Complètes
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tout ce dont vous avez besoin pour une gestion financière
              professionnelle et conforme aux normes camerounaises.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow-lg p-8 hover:shadow-xl transition-shadow"
              >
                <div
                  className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${feature.bgColor} mb-6`}
                >
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-4">
                  {feature.name}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Pourquoi Choisir DSF Platform ?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Notre plateforme a été spécialement conçue pour répondre aux
                besoins des entreprises camerounaises et respecter
                scrupuleusement la réglementation locale.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {benefits.map((benefit, index) => (
                  <div key={index} className="flex items-center">
                    <CheckCircleIcon className="h-5 w-5 text-green-500 mr-3 flex-shrink-0" />
                    <span className="text-gray-700">{benefit}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl p-8 text-white">
                <BuildingOfficeIcon className="h-16 w-16 mb-6 opacity-80" />
                <h3 className="text-2xl font-bold mb-4">Solution Entreprise</h3>
                <p className="text-blue-100 mb-6">
                  Gérez plusieurs entreprises, collaborez avec votre équipe et
                  bénéficiez d'un support prioritaire.
                </p>
                <Button
                  variant="outline"
                  className="text-white border-white hover:bg-white hover:text-blue-600"
                >
                  En Savoir Plus
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              Ce Que Disent Nos Clients
            </h2>
            <p className="text-xl text-gray-600">
              Rejoignez des centaines d'entreprises qui nous font confiance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div key={index} className="bg-white rounded-xl shadow-lg p-8">
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <StarIcon
                      key={i}
                      className="h-5 w-5 text-yellow-400 fill-current"
                    />
                  ))}
                </div>
                <p className="text-gray-600 mb-6 italic">
                  "{testimonial.content}"
                </p>
                <div>
                  <div className="font-semibold text-gray-900">
                    {testimonial.name}
                  </div>
                  <div className="text-sm text-gray-500">
                    {testimonial.role}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 to-purple-600">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
            Prêt à Révolutionner Votre Comptabilité ?
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Rejoignez des centaines d'entreprises qui ont déjà fait le choix de
            l'excellence avec DSF Platform. Essai gratuit de 30 jours, sans
            engagement.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/auth/register">
              <Button
                size="lg"
                variant="outline"
                className="text-lg px-8 py-4 bg-white text-blue-600 hover:bg-gray-50"
              >
                Commencer Maintenant
                <ArrowRightIcon className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-4 text-white border-white hover:bg-white hover:text-blue-600"
            >
              Contacter un Expert
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold text-blue-400 mb-4">
                DSF Platform
              </h3>
              <p className="text-gray-400">
                La solution comptable SYSCOHADA de référence pour les
                entreprises camerounaises.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Produit</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Fonctionnalités
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Tarifs
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Sécurité
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    API
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Documentation
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Tutoriels
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Contact
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Entreprise</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    À Propos
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Blog
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Carrières
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Partenaires
                  </a>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 DSF Platform. Tous droits réservés.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
