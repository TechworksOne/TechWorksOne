'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';

export default function HomePage() {
  return (
    <div className="min-h-screen">
      {/* 1. HERO SECTION */}
      <section className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl py-16 md:py-24">
        {/* Background layers - z-0 */}
        <div className="absolute inset-0 z-0 bg-gradient-to-br from-[#004040]/8 via-[#F7F7F7] to-[#C09010]/12" />
        
        {/* Blurred blob: top-left teal */}
        <div className="absolute left-0 top-0 z-0 h-[500px] w-[500px] -translate-x-1/3 -translate-y-1/3 rounded-full bg-[#005050]/25 blur-3xl" />
        
        {/* Blurred blob: bottom-right gold */}
        <div className="absolute bottom-0 right-0 z-0 h-[600px] w-[600px] translate-x-1/3 translate-y-1/3 rounded-full bg-[#C09010]/20 blur-3xl" />
        
        {/* Grid overlay pattern */}
        <div 
          className="absolute inset-0 z-0 opacity-[0.05]"
          style={{
            backgroundImage: `
              linear-gradient(to right, #004040 1px, transparent 1px),
              linear-gradient(to bottom, #004040 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px'
          }}
        />
        
        {/* Content panel - z-10 - SINGLE container with glass effect */}
        <div className="relative z-10 mx-auto max-w-6xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="rounded-2xl bg-white/70 p-6 text-center shadow-xl backdrop-blur-xl md:p-10"
          >
            <h1 className="mb-5 text-4xl font-bold tracking-tight text-[#0B1F1F] sm:text-5xl lg:text-6xl">
              Soluciones de Software{' '}
              <span className="bg-gradient-to-r from-[#004040] to-[#005050] bg-clip-text text-transparent">
                a Medida
              </span>
            </h1>
            <p className="mx-auto mb-4 max-w-2xl text-lg text-[#456565] md:text-xl">
              Construimos sistemas confiables, automatizaciones inteligentes y plataformas escalables 
              que impulsan el crecimiento de tu negocio en la era digital.
            </p>
            
            {/* Authority keywords */}
            <p className="mx-auto mb-8 max-w-xl text-sm font-medium text-[#004040] md:text-base">
              Web • Sistemas • Automatización • Empresas • Escalabilidad
            </p>
            
            {/* CTAs with improved hierarchy */}
            <div className="mb-6 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/portfolio"
                className="inline-flex rounded-xl bg-gradient-to-r from-[#004040] to-[#005050] px-8 py-3.5 text-base font-bold text-white shadow-lg transition hover:scale-105 hover:shadow-xl"
              >
                Ver Portafolio
              </Link>
              <Link
                href="/contact"
                className="inline-flex rounded-xl border-2 border-[#004040] bg-transparent px-8 py-3.5 text-base font-semibold text-[#004040] transition hover:bg-[#004040] hover:text-white"
              >
                Contactar
              </Link>
            </div>
            
            {/* Trust/positioning strip */}
            <p className="text-sm text-[#456565] md:text-base">
              Sistemas empresariales • Automatización • Plataformas a medida
            </p>
          </motion.div>
        </div>
      </section>

      {/* 2. SERVICES SECTION */}
      <section className="bg-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          {/* Section header with gold accent */}
          <div className="mb-12 text-center">
            <div className="mb-3 flex items-center justify-center">
              <div className="h-1.5 w-12 rounded-full bg-gradient-to-r from-[#C09010] to-[#D4A826]" />
            </div>
            <h2 className="mb-4 text-3xl font-bold tracking-tight text-[#0B1F1F] sm:text-4xl">
              Servicios
            </h2>
            <p className="mx-auto max-w-3xl text-lg text-[#456565]">
              Construimos soluciones escalables, seguras y alineadas a objetivos de negocio.
            </p>
          </div>

          {/* Services grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {/* Service Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative rounded-2xl border border-[#004040]/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C09010]/40 hover:shadow-lg"
            >
              {/* Badge */}
              <div className="absolute right-4 top-4 rounded-full bg-[#004040]/5 px-3 py-1 text-xs font-semibold text-[#004040]">
                Full-Stack
              </div>
              
              {/* Icon */}
              <div className="mb-4 text-4xl">
                <svg className="h-10 w-10 text-[#004040]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
                </svg>
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#0B1F1F]">
                Desarrollo Web & Sistemas
              </h3>
              <p className="text-[#456565]">
                Plataformas a medida, paneles administrativos, APIs y sistemas internos listos para producción.
              </p>
            </motion.div>

            {/* Service Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative rounded-2xl border border-[#004040]/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C09010]/40 hover:shadow-lg"
            >
              {/* Badge */}
              <div className="absolute right-4 top-4 rounded-full bg-[#005050]/5 px-3 py-1 text-xs font-semibold text-[#005050]">
                Integraciones
              </div>
              
              {/* Icon */}
              <div className="mb-4 text-4xl">
                <svg className="h-10 w-10 text-[#005050]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#0B1F1F]">
                Automatización & Integraciones
              </h3>
              <p className="text-[#456565]">
                Integración con servicios, flujos de trabajo, notificaciones y procesos que reducen costos operativos.
              </p>
            </motion.div>

            {/* Service Card 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative rounded-2xl border border-[#004040]/10 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C09010]/40 hover:shadow-lg"
            >
              {/* Badge */}
              <div className="absolute right-4 top-4 rounded-full bg-[#C09010]/10 px-3 py-1 text-xs font-semibold text-[#C09010]">
                Escalabilidad
              </div>
              
              {/* Icon */}
              <div className="mb-4 text-4xl">
                <svg className="h-10 w-10 text-[#C09010]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 7v10c0 2.21 3.582 4 8 4s8-1.79 8-4V7M4 7c0 2.21 3.582 4 8 4s8-1.79 8-4M4 7c0-2.21 3.582-4 8-4s8 1.79 8 4m0 5c0 2.21-3.582 4-8 4s-8-1.79-8-4" />
                </svg>
              </div>

              <h3 className="mb-3 text-xl font-bold text-[#0B1F1F]">
                Arquitectura Escalable
              </h3>
              <p className="text-[#456565]">
                Diseño modular, rendimiento, seguridad y bases sólidas para crecer sin reescribir todo.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 3. FEATURED PORTFOLIO */}
      <section className="bg-[#F7F7F7] py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4">
          {/* Section header with "Ver todos" button */}
          <div className="mb-12 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="text-center sm:text-left">
              <h2 className="mb-2 text-3xl font-bold tracking-tight text-[#0B1F1F] sm:text-4xl">
                Portafolio Destacado
              </h2>
              <p className="text-lg text-[#456565]">
                Casos reales: sistemas listos para operar y escalar.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="inline-flex items-center rounded-xl border-2 border-[#004040] bg-transparent px-6 py-2.5 text-sm font-semibold text-[#004040] transition hover:bg-[#004040] hover:text-white"
            >
              Ver todos
              <svg className="ml-2 h-4 w-4" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                <path d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </Link>
          </div>

          {/* Projects grid - 2x2 layout */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
            {/* Project 1: MiCartera */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="group relative overflow-hidden rounded-2xl border border-[#004040]/10 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C09010]/40 hover:shadow-lg"
            >
              {/* Status pill */}
              <div className="absolute right-4 top-4 rounded-full bg-[#004040]/10 px-3 py-1 text-xs font-semibold text-[#004040]">
                Producción
              </div>

              <h3 className="mb-2 mt-6 text-xl font-bold text-[#0B1F1F]">MiCartera</h3>
              <p className="mb-4 text-sm text-[#456565]">
                Plataforma de gestión financiera con pagos y arquitectura cloud escalable
              </p>

              {/* Stack chips */}
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#004040]/5 px-3 py-1 text-xs font-medium text-[#004040]">
                  React
                </span>
                <span className="rounded-full bg-[#004040]/5 px-3 py-1 text-xs font-medium text-[#004040]">
                  Node.js
                </span>
                <span className="rounded-full bg-[#004040]/5 px-3 py-1 text-xs font-medium text-[#004040]">
                  MySQL
                </span>
              </div>

              {/* Ver button */}
              <Link
                href="/portfolio/micartera"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-xl border-2 border-[#004040] bg-transparent px-4 py-2 text-sm font-semibold text-[#004040] transition hover:bg-[#004040] hover:text-white"
              >
                Ver
                <svg className="ml-2 h-4 w-4" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>

            {/* Project 2: Comercializadora Sosa */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="group relative overflow-hidden rounded-2xl border border-[#004040]/10 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C09010]/40 hover:shadow-lg"
            >
              {/* Status pill */}
              <div className="absolute right-4 top-4 rounded-full bg-[#005050]/10 px-3 py-1 text-xs font-semibold text-[#005050]">
                Producción
              </div>

              <h3 className="mb-2 mt-6 text-xl font-bold text-[#0B1F1F]">Comercializadora Sosa</h3>
              <p className="mb-4 text-sm text-[#456565]">
                Sistema de gestión comercial con integración de inventario y ventas
              </p>

              {/* Stack chips */}
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#005050]/5 px-3 py-1 text-xs font-medium text-[#005050]">
                  Next.js
                </span>
                <span className="rounded-full bg-[#005050]/5 px-3 py-1 text-xs font-medium text-[#005050]">
                  Express
                </span>
                <span className="rounded-full bg-[#005050]/5 px-3 py-1 text-xs font-medium text-[#005050]">
                  MongoDB
                </span>
              </div>

              {/* Ver button */}
              <Link
                href="/portfolio/comercializadora-sosa"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-xl border-2 border-[#005050] bg-transparent px-4 py-2 text-sm font-semibold text-[#005050] transition hover:bg-[#005050] hover:text-white"
              >
                Ver
                <svg className="ml-2 h-4 w-4" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>

            {/* Project 3: Suscrip Manager */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="group relative overflow-hidden rounded-2xl border border-[#004040]/10 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C09010]/40 hover:shadow-lg"
            >
              {/* Status pill */}
              <div className="absolute right-4 top-4 rounded-full bg-[#C09010]/10 px-3 py-1 text-xs font-semibold text-[#C09010]">
                MVP
              </div>

              <h3 className="mb-2 mt-6 text-xl font-bold text-[#0B1F1F]">Suscrip Manager</h3>
              <p className="mb-4 text-sm text-[#456565]">
                Gestión automatizada de suscripciones con pagos recurrentes y notificaciones
              </p>

              {/* Stack chips */}
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#C09010]/10 px-3 py-1 text-xs font-medium text-[#C09010]">
                  Vue.js
                </span>
                <span className="rounded-full bg-[#C09010]/10 px-3 py-1 text-xs font-medium text-[#C09010]">
                  Laravel
                </span>
                <span className="rounded-full bg-[#C09010]/10 px-3 py-1 text-xs font-medium text-[#C09010]">
                  MySQL
                </span>
              </div>

              {/* Ver button */}
              <Link
                href="/portfolio/suscrip-manager"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-xl border-2 border-[#C09010] bg-transparent px-4 py-2 text-sm font-semibold text-[#C09010] transition hover:bg-[#C09010] hover:text-white"
              >
                Ver
                <svg className="ml-2 h-4 w-4" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>

            {/* Project 4: Tecnocell */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="group relative overflow-hidden rounded-2xl border border-[#004040]/10 bg-white/80 p-6 shadow-sm backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#C09010]/40 hover:shadow-lg"
            >
              {/* Status pill */}
              <div className="absolute right-4 top-4 rounded-full bg-[#004040]/10 px-3 py-1 text-xs font-semibold text-[#004040]">
                Producción
              </div>

              <h3 className="mb-2 mt-6 text-xl font-bold text-[#0B1F1F]">Tecnocell</h3>
              <p className="mb-4 text-sm text-[#456565]">
                E-commerce con gestión de inventario, ventas y panel administrativo completo
              </p>

              {/* Stack chips */}
              <div className="mb-4 flex flex-wrap gap-2">
                <span className="rounded-full bg-[#004040]/5 px-3 py-1 text-xs font-medium text-[#004040]">
                  React
                </span>
                <span className="rounded-full bg-[#004040]/5 px-3 py-1 text-xs font-medium text-[#004040]">
                  Django
                </span>
                <span className="rounded-full bg-[#004040]/5 px-3 py-1 text-xs font-medium text-[#004040]">
                  PostgreSQL
                </span>
              </div>

              {/* Ver button */}
              <Link
                href="/portfolio/tecnocell"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-xl border-2 border-[#004040] bg-transparent px-4 py-2 text-sm font-semibold text-[#004040] transition hover:bg-[#004040] hover:text-white"
              >
                Ver
                <svg className="ml-2 h-4 w-4" fill="none" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" viewBox="0 0 24 24" stroke="currentColor">
                  <path d="M9 5l7 7-7 7" />
                </svg>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. FINAL CALL TO ACTION */}
      <section className="bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#004040] to-[#005050] p-10 text-center shadow-xl md:p-16"
          >
            {/* Gold accent line at top */}
            <div className="absolute left-0 top-0 h-1.5 w-full bg-gradient-to-r from-transparent via-[#C09010] to-transparent" />
            
            <h2 className="mb-4 text-3xl font-bold text-white sm:text-4xl lg:text-5xl">
              ¿Listo para construir su próximo sistema?
            </h2>
            <p className="mx-auto mb-10 max-w-2xl text-lg text-white/90 md:text-xl">
              Conversemos sobre su idea y transformémosla en una solución escalable y confiable.
            </p>
            
            {/* CTA buttons */}
            <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/contact"
                className="inline-flex rounded-xl border-2 border-[#C09010] bg-[#C09010] px-8 py-4 text-lg font-bold text-white shadow-lg transition hover:scale-105 hover:bg-[#D4A826] hover:border-[#D4A826]"
              >
                Solicitar Cotización
              </Link>
              <Link
                href="/portfolio"
                className="inline-flex rounded-xl border-2 border-white bg-transparent px-8 py-4 text-lg font-semibold text-white transition hover:bg-white hover:text-[#004040]"
              >
                Ver Portafolio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
