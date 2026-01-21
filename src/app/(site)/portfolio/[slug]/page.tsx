'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';

// Local project data
const PROJECTS = [
  {
    slug: 'micartera',
    name: 'MiCartera',
    longDescription: 'Sistema integral de gestión de cartera diseñado para optimizar el control de préstamos y créditos. Permite administrar registros de clientes, realizar seguimiento de pagos, generar cronogramas de amortización y obtener reportes detallados para una toma de decisiones informada. Ideal para instituciones financieras y empresas que buscan profesionalizar su gestión crediticia.',
    stack: ['React', 'TypeScript', 'Node.js', 'MySQL'],
    highlights: [
      'Gestión de clientes',
      'Control de pagos',
      'Reportes y métricas',
      'Flujo operativo simple'
    ],
    images: [
      '/portfolio/micartera/01.png',
      '/portfolio/micartera/02.png',
      '/portfolio/micartera/03.png'
    ]
  },
  {
    slug: 'comercializadora-sosa',
    name: 'Comercializadora Sosa',
    longDescription: 'Plataforma robusta de gestión comercial que centraliza el control de inventario, ventas y productos. Ofrece funcionalidades avanzadas para la administración de precios, categorías de productos y control operativo integral. Perfecto para comercios que requieren una solución completa para optimizar sus procesos de venta y mantener un inventario actualizado en tiempo real.',
    stack: ['PHP', 'MySQL', 'Docker', 'Bootstrap/Tailwind'],
    highlights: [
      'Inventario',
      'Ventas',
      'Productos y categorías',
      'Control operativo'
    ],
    images: [
      '/portfolio/comercializadora-sosa/01.png',
      '/portfolio/comercializadora-sosa/02.png',
      '/portfolio/comercializadora-sosa/03.png'
    ]
  },
  {
    slug: 'suscrip-manager',
    name: 'Suscrip Manager',
    longDescription: 'Sistema avanzado de gestión de suscripciones que automatiza cobros recurrentes y facilita el control de clientes. Incorpora notificaciones automáticas, panel administrativo intuitivo y manejo inteligente de pagos periódicos. Diseñado para empresas SaaS y negocios basados en modelos de suscripción que necesitan automatizar su facturación y mejorar la retención de clientes.',
    stack: ['React', 'Node.js', 'MySQL', 'APIs'],
    highlights: [
      'Cobros recurrentes',
      'Gestión de clientes',
      'Automatización',
      'Panel administrativo'
    ],
    images: [
      '/portfolio/suscrip-manager/01.png',
      '/portfolio/suscrip-manager/02.png',
      '/portfolio/suscrip-manager/03.png'
    ]
  },
  {
    slug: 'tecnocell',
    name: 'Tecnocell',
    longDescription: 'Sistema comercial especializado para tiendas de tecnología y servicios de reparación. Integra gestión de productos, generación de cotizaciones, control de reparaciones y administración de clientes. Incluye un dashboard completo con métricas de negocio en tiempo real, facilitando la toma de decisiones y el seguimiento operativo del día a día.',
    stack: ['React', 'TypeScript', 'MySQL', 'APIs'],
    highlights: [
      'Ventas y cotizaciones',
      'Reparaciones',
      'Clientes',
      'Dashboard'
    ],
    images: [
      '/portfolio/tecnocell/01.png',
      '/portfolio/tecnocell/02.png',
      '/portfolio/tecnocell/03.png'
    ]
  }
];

interface ProjectDetailPageProps {
  params: {
    slug: string;
  };
}

export default function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const project = PROJECTS.find((p) => p.slug === params.slug);

  // Handle ESC key to close modal
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedImage(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, []);

  // Not found UI
  if (!project) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
          <div className="w-20 h-20 bg-[#004040]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg className="w-10 h-10 text-[#004040]" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Proyecto no encontrado</h1>
          <p className="text-gray-600 mb-6">
            El proyecto que busca no existe o ha sido removido de nuestro portafolio.
          </p>
          <Link
            href="/portfolio"
            className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-[#004040] text-white font-medium hover:bg-[#005050] transition-colors"
          >
            ← Ver todos los proyectos
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      {/* Header Section */}
      <div className="bg-gradient-to-br from-[#004040] to-[#005050] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <Link 
            href="/portfolio"
            className="inline-flex items-center text-sm text-white/80 hover:text-white mb-6 transition-colors"
          >
            <svg className="w-4 h-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Volver al portafolio
          </Link>
          
          <h1 className="text-4xl md:text-5xl font-bold mb-4">{project.name}</h1>
          
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-medium bg-[#C09010] text-white shadow-sm">
              Producción
            </span>
            <span className="text-white/70 text-sm">Sistema en operación real.</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column: Description + Highlights + Stack */}
          <div>
            {/* Description */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Descripción del Proyecto</h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                {project.longDescription}
              </p>
            </div>

            {/* Highlights */}
            <div className="mb-10">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Características Destacadas</h2>
              <ul className="space-y-3">
                {project.highlights.map((highlight, index) => (
                  <li key={index} className="flex items-start">
                    <svg className="w-6 h-6 text-[#C09010] mr-3 flex-shrink-0 mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-gray-700 text-lg">{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Stack */}
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Stack Tecnológico</h2>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech, index) => (
                  <span 
                    key={index}
                    className="px-4 py-2 rounded-lg bg-[#004040]/5 text-[#004040] font-medium text-sm border border-[#004040]/20"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column: Image Gallery */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Galería del Proyecto</h2>
            <div className="grid grid-cols-2 gap-4">
              {project.images.map((image, index) => (
                <div 
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className="relative aspect-video bg-gray-100 rounded-xl overflow-hidden cursor-pointer group shadow-md hover:shadow-xl transition-shadow"
                >
                  <Image
                    src={image}
                    alt={`${project.name} captura ${index + 1}`}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    onError={(e) => {
                      // Graceful fallback for missing images
                      const target = e.target as HTMLImageElement;
                      target.style.display = 'none';
                    }}
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                    <svg className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v6m3-3H7" />
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-br from-gray-50 to-gray-100 border-t border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            ¿Quiere un sistema similar para su negocio?
          </h2>
          <p className="text-gray-600 text-lg mb-8 max-w-2xl mx-auto">
            Contáctenos para discutir cómo podemos desarrollar una solución personalizada que impulse su operación.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 rounded-lg bg-[#004040] text-white font-semibold text-lg hover:bg-[#005050] transition-colors shadow-lg hover:shadow-xl"
          >
            Solicitar Cotización
          </Link>
        </div>
      </div>

      {/* Modal / Lightbox */}
      {selectedImage !== null && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          {/* Close button */}
          <button
            onClick={() => setSelectedImage(null)}
            className="absolute top-4 right-4 text-white hover:text-[#C09010] transition-colors z-10"
            aria-label="Cerrar"
          >
            <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Image */}
          <div 
            className="relative w-full max-w-6xl aspect-video"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={project.images[selectedImage]}
              alt={`${project.name} captura ${selectedImage + 1}`}
              fill
              className="object-contain rounded-lg"
              sizes="100vw"
              onError={(e) => {
                const target = e.target as HTMLImageElement;
                target.style.display = 'none';
              }}
            />
          </div>

          {/* Counter */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-white text-sm font-medium bg-black/50 px-4 py-2 rounded-full">
            {selectedImage + 1} / {project.images.length}
          </div>
        </div>
      )}
    </div>
  );
}
