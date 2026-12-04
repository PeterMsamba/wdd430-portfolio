'use client';

import { useActionState } from 'react';
import { createProject, type ProjectActionState } from '@/app/projects/actions';

const initialState: ProjectActionState = {
  message: null,
  errors: {},
  values: {},
};

export default function CreateProjectForm() {
  const [state, formAction, isPending] = useActionState(
    createProject,
    initialState
  );
  const currentYear = new Date().getFullYear();

  return (
    <form
      action={formAction}
      noValidate
      className="space-y-4 rounded-lg border border-slate-700 bg-slate-900 p-6 text-white shadow-sm"
    >
      <div>
        <label
          htmlFor="title"
          className="mb-2 block text-sm font-medium text-slate-200"
        >
          Project Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          defaultValue={state.values?.title ?? ''}
          aria-describedby="title-error"
          aria-invalid={Boolean(state.errors?.title?.length)}
          className="block w-full rounded-md border border-slate-600 bg-slate-950 px-3 py-2 text-sm text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div id="title-error" aria-live="polite" aria-atomic="true">
          {state.errors?.title?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-400">
              {error}
            </p>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="description"
          className="mb-2 block text-sm font-medium text-slate-200"
        >
          Description
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          defaultValue={state.values?.description ?? ''}
          aria-describedby="description-error"
          aria-invalid={Boolean(state.errors?.description?.length)}
          className="block w-full rounded-md border border-slate-600 bg-slate-950 px-3 py-2 text-sm text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div id="description-error" aria-live="polite" aria-atomic="true">
          {state.errors?.description?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-400">
              {error}
            </p>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="technologies"
          className="mb-2 block text-sm font-medium text-slate-200"
        >
          Technologies (comma-separated)
        </label>
        <input
          id="technologies"
          name="technologies"
          type="text"
          defaultValue={state.values?.technologies ?? ''}
          aria-describedby="technologies-error"
          aria-invalid={Boolean(state.errors?.technologies?.length)}
          className="block w-full rounded-md border border-slate-600 bg-slate-950 px-3 py-2 text-sm text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div id="technologies-error" aria-live="polite" aria-atomic="true">
          {state.errors?.technologies?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-400">
              {error}
            </p>
          ))}
        </div>
      </div>

      <div>
        <label
          htmlFor="yearCompleted"
          className="mb-2 block text-sm font-medium text-slate-200"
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
          aria-describedby="yearCompleted-error"
          aria-invalid={Boolean(state.errors?.yearCompleted?.length)}
          className="block w-full rounded-md border border-slate-600 bg-slate-950 px-3 py-2 text-sm text-white focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />
        <div id="yearCompleted-error" aria-live="polite" aria-atomic="true">
          {state.errors?.yearCompleted?.map((error) => (
            <p key={error} className="mt-1 text-sm text-red-400">
              {error}
            </p>
          ))}
        </div>
      </div>

      <div aria-live="polite" aria-atomic="true">
        {state.message ? (
          <p className="text-sm text-red-400">{state.message}</p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={isPending}
        className="rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-400 focus:ring-offset-2 focus:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending ? 'Saving...' : 'Save Project'}
      </button>
    </form>
  );
}