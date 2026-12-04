'use client';

import { useActionState } from 'react';
import Link from 'next/link';
import { createProject, type ProjectActionState } from '@/app/projects/actions';

const initialState: ProjectActionState = {
  message: null,
  errors: {},
  values: {},
};

export default function CreateProjectPage() {
  const [state, formAction, isPending] = useActionState(
    createProject,
    initialState
  );
  const currentYear = new Date().getFullYear();

  return (
    <main className="mx-auto max-w-2xl space-y-6 p-6 text-white">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Create New Project</h1>
        <Link
          href="/projects"
          className="text-sm text-gray-300 underline hover:text-white focus:outline-none focus:ring-2 focus:ring-blue-400"
        >
          Back to Projects
        </Link>
      </div>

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
            defaultValue={state.values?.title ?? ''}
            placeholder="e.g., i-Learn Platform"
            aria-describedby="title-error"
            aria-invalid={Boolean(state.errors?.title?.length)}
            className="w-full rounded border border-white/20 bg-black/40 px-3 py-2 text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div id="title-error" aria-live="polite" aria-atomic="true">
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
            defaultValue={state.values?.type ?? 'school'}
            aria-describedby="type-error"
            aria-invalid={Boolean(state.errors?.type?.length)}
            className="w-full rounded border border-white/20 bg-black/40 px-3 py-2 text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="school">School</option>
            <option value="opensource">Open Source</option>
          </select>
          <div id="type-error" aria-live="polite" aria-atomic="true">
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
            defaultValue={state.values?.technologies ?? ''}
            placeholder="Next.js, TypeScript, PostgreSQL"
            aria-describedby="technologies-error"
            aria-invalid={Boolean(state.errors?.technologies?.length)}
            className="w-full rounded border border-white/20 bg-black/40 px-3 py-2 text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div id="technologies-error" aria-live="polite" aria-atomic="true">
            {state.errors?.technologies?.map((error) => (
              <p key={error} className="mt-1 text-xs text-red-400">
                {error}
              </p>
            ))}
          </div>
        </div>

        <div>
          <label
            htmlFor="yearCompleted"
            className="mb-1 block text-sm font-medium"
          >
            Year Completed
          </label>
          <input
            id="yearCompleted"
            name="yearCompleted"
            type="number"
            min={2000}
            max={currentYear}
            defaultValue={state.values?.yearCompleted ?? ''}
            placeholder={String(currentYear)}
            aria-describedby="yearCompleted-error"
            aria-invalid={Boolean(state.errors?.yearCompleted?.length)}
            className="w-full rounded border border-white/20 bg-black/40 px-3 py-2 text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div id="yearCompleted-error" aria-live="polite" aria-atomic="true">
            {state.errors?.yearCompleted?.map((error) => (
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
            defaultValue={state.values?.link ?? ''}
            placeholder="https://example.com"
            aria-describedby="link-error"
            aria-invalid={Boolean(state.errors?.link?.length)}
            className="w-full rounded border border-white/20 bg-black/40 px-3 py-2 text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div id="link-error" aria-live="polite" aria-atomic="true">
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
            defaultValue={state.values?.description ?? ''}
            placeholder="Describe what the project does and what you built..."
            aria-describedby="description-error"
            aria-invalid={Boolean(state.errors?.description?.length)}
            className="w-full rounded border border-white/20 bg-black/40 px-3 py-2 text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <div id="description-error" aria-live="polite" aria-atomic="true">
            {state.errors?.description?.map((error) => (
              <p key={error} className="mt-1 text-xs text-red-400">
                {error}
              </p>
            ))}
          </div>
        </div>

        <button
          type="submit"
          disabled={isPending}
          className="rounded bg-blue-600 px-4 py-2 font-medium text-white hover:bg-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-400 disabled:opacity-50"
        >
          {isPending ? 'Saving...' : 'Save Project'}
        </button>
      </form>
    </main>
  );
}