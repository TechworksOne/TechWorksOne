'use client';

import { useState, useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';

// Inline project data
const PROJECTS = [
  {
    name: 'MiCartera',
    slug: 'micartera',
    status: 'Producción',
    shortDescription: 'Plataforma de gestión financiera con pagos y arquitectura cloud escalable',
    stack: ['React', 'Node.js', 'PostgreSQL', 'AWS'],
  },
  {
    name: 'Comercializadora Sosa',
    slug: 'comercializadora-sosa',
    status: 'Producción',
    shortDescription: 'Sistema de gestión comercial con integración de inventario y ventas',
    stack: ['Next.js', 'Express', 'MongoDB', 'Redis'],
  },
  {
    name: 'Suscrip Manager',
    slug: 'suscrip-manager',
    status: 'Producción',
    shortDescription: 'Gestión automatizada de suscripciones con pagos recurrentes y notificaciones',
    stack: ['Vue.js', 'Laravel', 'MySQL', 'Stripe'],
  },
  {
    name: 'Tecnocell',
    slug: 'tecnocell',
    status: 'Producción',
    shortDescription: 'E-commerce con gestión de inventario, ventas y panel administrativo completo',
    stack: ['React', 'Django', 'PostgreSQL', 'Docker'],
  },
];

type StatusFilter = 'Todos' | 'Producción';

export default function PortfolioPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('Todos');

  // Filter projects
  const filteredProjects = useMemo(() => {
    return PROJECTS.filter((project) => {
      const matchesSearch = project.name.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesStatus = statusFilter === 'Todos' || project.status === statusFilter;
      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  return (
    <div className="min-h-screen py-10">
      {/* 1. Header Section */}
      <section className="mb-12">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <h1 className="mb-3 text-4xl font-bold tracking-tight text-[#0B1F1F] sm:text-5xl">
              Portafolio
            </h1>
            <p className="max-w-2xl text-lg text-[#456565]">
              Sistemas reales, listos para operar y escalar.
            </p>
            <p className="mt-2 text-sm font-medium text-[#004040]">
              Todos los sistemas mostrados están en operación real.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex rounded-xl bg-gradient-to-r from-[#004040] to-[#005050] px-6 py-3 text-base font-bold text-white shadow-lg transition hover:scale-105"
          >
            Solicitar Cotización
          </Link>
        </div>
      </section>

      {/* 2. Controls Row */}
      <section className="mb-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          {/* Search input */}
          <div className="relative flex-1 max-w-md">
            <svg
              className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-[#456565]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Buscar proyectos..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-xl border border-[#004040]/20 bg-white py-2.5 pl-10 pr-4 text-sm text-[#0B1F1F] placeholder-[#456565]/50 transition focus:border-[#004040] focus:outline-none focus:ring-2 focus:ring-[#004040]/20"
            />
          </div>

          {/* Status filter pills */}
          <div className="flex flex-wrap items-center gap-3">
            {(['Todos', 'Producción'] as StatusFilter[]).map((status) => (
              <button
                key={status}
                onClick={() => setStatusFilter(status)}
                className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                  statusFilter === status
                    ? 'bg-[#004040] text-white shadow-md'
                    : 'bg-white text-[#456565] hover:bg-[#004040]/5 border border-[#004040]/10'
                }`}
              >
                {status}
              </button>
            ))}
            
            {/* Counter */}
            <span className="ml-2 text-sm text-[#456565]">
              Mostrando {filteredProjects.length} {filteredProjects.length === 1 ? 'proyecto' : 'proyectos'}
            </span>
          </div>
        </div>
      </section>

      {/* 3. Projects Grid */}
      <section className="mb-16">
        {filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-[#004040]/10 bg-white p-12 text-center">
            <p className="text-lg text-[#456565]">
              No se encontraron proyectos con los filtros seleccionados.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, index) => (
              <motion.div
                key={project.slug}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl border border-[#004040]/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C09010]/40 hover:shadow-lg"
              >
                {/* Status badge */}
                <div className="absolute right-4 top-4 rounded-full bg-[#004040]/10 px-3 py-1 text-xs font-semibold text-[#004040]">
                  {project.status}
                </div>

                <div className="mb-6 mt-6">
                  <h3 className="mb-2 text-xl font-bold text-[#0B1F1F]">{project.name}</h3>
                  <p className="text-sm text-[#456565]">{project.shortDescription}</p>
                </div>

                {/* Stack chips */}
                <div className="mb-6 flex flex-wrap gap-2">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full bg-[#004040]/5 px-3 py-1 text-xs font-medium text-[#004040]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Button */}
                <Link
                  href={`/portfolio/${project.slug}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center rounded-xl border-2 border-[#004040] bg-transparent px-4 py-2 text-sm font-semibold text-[#004040] transition hover:bg-[#004040] hover:text-white"
                >
                  Ver detalles
                  <svg
                    className="ml-2 h-4 w-4"
                    fill="none"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* 4. Bottom CTA Strip */}
      <section>
        <div className="rounded-2xl border-2 border-[#C09010]/30 bg-gradient-to-br from-[#004040]/5 to-[#C09010]/5 p-8 text-center md:p-10">
          <h3 className="mb-4 text-2xl font-bold text-[#0B1F1F]">
            ¿Quiere un sistema similar para su negocio?
          </h3>
          <p className="mb-6 text-lg text-[#456565]">
            Conversemos sobre su proyecto y encontremos la mejor solución.
          </p>
          <Link
            href="/contact"
            className="inline-flex rounded-xl border-2 border-[#C09010] bg-[#C09010] px-8 py-3 text-base font-bold text-white shadow-lg transition hover:scale-105 hover:bg-[#D4A826] hover:border-[#D4A826]"
          >
            Contactar
          </Link>
        </div>
      </section>
    </div>
  );
}

