'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import type { Project } from '@/lib/projects-db';
import { updateProject, type ProjectActionState } from '@/app/projects/actions';

interface EditProjectFormProps {
  project: Project;
}

const initialState: ProjectActionState = {
  message: null,
  errors: {},
  values: {},
};

export default function EditProjectForm({ project }: EditProjectFormProps) {
  const boundUpdateProject = updateProject.bind(null, project.id);
  const [state, formAction, isPending] = useActionState(
    boundUpdateProject,
    initialState
  );

  const initialTechString = Array.isArray(project.technologies)
    ? project.technologies.join(', ')
    : '';

  return (
    <div className="space-y-4">
      <div aria-live="polite" aria-atomic="true">
        {state.message && (
          <div
            role="alert"
            className="rounded border border-red-500/50 bg-red-500/15 px-4 py-3 text-sm text-red-200"
          >
            {state.message}
          </div>
        )}
      </div>

      <form
        action={formAction}
        noValidate
        className="space-y-4 rounded border border-white/15 bg-white/5 p-6"
      >
        <div>
          <label htmlFor="title" className="mb-1 block text-sm font-medium">
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            defaultValue={state.values?.title ?? project.title}
            aria-describedby="edit-title-error"
            aria-invalid={Boolean(state.errors?.title?.length)}
            className="w-full rounded border border-white/20 bg-black/40 px-3 py-2 text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div id="edit-title-error" aria-live="polite" aria-atomic="true">
            {state.errors?.title?.map((error) => (
              <p key={error} className="mt-1 text-xs text-red-400">
                {error}
              </p>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="type" className="mb-1 block text-sm font-medium">
            Category / Type
          </label>
          <select
            id="type"
            name="type"
            defaultValue={state.values?.type ?? project.type ?? 'school'}
            aria-describedby="edit-type-error"
            aria-invalid={Boolean(state.errors?.type?.length)}
            className="w-full rounded border border-white/20 bg-black/40 px-3 py-2 text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="school">School</option>
            <option value="opensource">Open Source</option>
          </select>
          <div id="edit-type-error" aria-live="polite" aria-atomic="true">
            {state.errors?.type?.map((error) => (
              <p key={error} className="mt-1 text-xs text-red-400">
                {error}
              </p>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="technologies"
            className="mb-1 block text-sm font-medium"
          >
            Technologies (comma-separated)
          </label>
          <input
            id="technologies"
            name="technologies"
            type="text"
            defaultValue={state.values?.technologies ?? initialTechString}
            aria-describedby="edit-technologies-error"
            aria-invalid={Boolean(state.errors?.technologies?.length)}
            className="w-full rounded border border-white/20 bg-black/40 px-3 py-2 text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div
            id="edit-technologies-error"
            aria-live="polite"
            aria-atomic="true"
          >
            {state.errors?.technologies?.map((error) => (
              <p key={error} className="mt-1 text-xs text-red-400">
                {error}
              </p>
            ))}
          </div>
        </div>

        <div>
          <label htmlFor="link" className="mb-1 block text-sm font-medium">
            Project URL (optional)
          </label>
          <input
            id="link"
            name="link"
            type="url"
            defaultValue={state.values?.link ?? project.link ?? ''}
            aria-describedby="edit-link-error"
            aria-invalid={Boolean(state.errors?.link?.length)}
            className="w-full rounded border border-white/20 bg-black/40 px-3 py-2 text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div id="edit-link-error" aria-live="polite" aria-atomic="true">
            {state.errors?.link?.map((error) => (
              <p key={error} className="mt-1 text-xs text-red-400">
                {error}
              </p>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="description"
            className="mb-1 block text-sm font-medium"
          >
            Description
          </label>
          <textarea
            id="description"
            name="description"
            rows={4}
            defaultValue={state.values?.description ?? project.description}
            aria-describedby="edit-description-error"
            aria-invalid={Boolean(state.errors?.description?.length)}
            className="w-full rounded border border-white/20 bg-black/40 px-3 py-2 text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div id="edit-description-error" aria-live="polite" aria-atomic="true">
            {state.errors?.description?.map((error) => (
              <p key={error} className="mt-1 text-xs text-red-400">
                {error}
              </p>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="submit"
            disabled={isPending}
            className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-50"
          >
            {isPending ? 'Updating...' : 'Update Project'}
          </button>
          <Link
            href="/projects"
            className="rounded border border-white/20 px-4 py-2 text-sm text-gray-300 hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            Cancel
          </Link>
        </div>
      </form>
    </div>
  );
}