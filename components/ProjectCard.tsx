'use client';

import Link from 'next/link';
import { deleteProject } from '@/app/projects/actions';

interface ProjectCardProps {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  type?: string;
}

export default function ProjectCard({
  id,
  title,
  description,
  technologies,
  link,
}: ProjectCardProps) {
  const handleDelete = deleteProject.bind(null, id);

  return (
    <article className="rounded border border-white/15 bg-white/5 p-5 text-white flex flex-col justify-between space-y-4">
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <h4 className="text-lg font-semibold">{title}</h4>
          {link && (
            <a
              href={link}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-blue-400 hover:underline shrink-0"
            >
              Visit
            </a>
          )}
        </div>

        <p className="text-sm text-gray-300">{description}</p>

        <div className="flex flex-wrap gap-1.5 pt-1">
          {technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-gray-200"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-end gap-2 pt-2 border-t border-white/10">
        <Link
          href={`/projects/${id}/edit`}
          className="rounded border border-white/20 px-3 py-1 text-xs font-medium text-gray-200 hover:bg-white/10"
        >
          Edit
        </Link>

        <form action={handleDelete}>
          <button
            type="submit"
            className="rounded bg-red-600/80 px-3 py-1 text-xs font-medium text-white hover:bg-red-600"
          >
            Delete
          </button>
        </form>
      </div>
    </article>
  );
}