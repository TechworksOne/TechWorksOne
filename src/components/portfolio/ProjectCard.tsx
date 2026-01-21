'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import type { Project } from '@/content/projects';

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <Card hover className="h-full flex flex-col">
        {/* Imagen del Proyecto */}
        <div className="relative w-full h-48 bg-primary/5 rounded-t-xl overflow-hidden -m-6 mb-0">
          <Image
            src={project.images[0]}
            alt={project.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          <div className="absolute top-4 right-4">
            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-white/90 backdrop-blur-sm text-primary border border-accent/30">
              {project.status}
            </span>
          </div>
        </div>

        <CardHeader className="mt-6">
          <div className="flex items-start justify-between">
            <div>
              <CardTitle>{project.name}</CardTitle>
              <p className="text-sm text-[#758585] mt-1">{project.year}</p>
            </div>
          </div>
          <CardDescription>{project.shortDescription}</CardDescription>
        </CardHeader>

        <CardContent className="flex-1">
          {/* Stack Tecnológico */}
          <div className="flex flex-wrap gap-2">
            {project.stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-primary/10 text-primary border border-primary/20"
              >
                {tech}
              </span>
            ))}
            {project.stack.length > 4 && (
              <span className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium bg-accent/10 text-accent-dark border border-accent/20">
                +{project.stack.length - 4} más
              </span>
            )}
          </div>
        </CardContent>

        <CardFooter>
          <Button asChild variant="outline" size="sm" className="w-full group">
            <Link
              href={`/portfolio/${project.slug}`}
              target="_blank"
              rel="noopener noreferrer"
            >
              Ver Detalles del Proyecto
              <svg
                className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1"
                fill="none"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </Link>
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
