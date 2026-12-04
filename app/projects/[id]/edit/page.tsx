import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getProjectById } from '@/lib/projects-db';
import EditProjectForm from '@/components/EditProjectForm';

interface EditProjectPageProps {
  params: Promise<{ id: string }>;
}

async function EditProjectLoader({ params }: EditProjectPageProps) {
  const { id: rawId } = await params;
  const projectId = Number(rawId);

  if (!Number.isInteger(projectId) || projectId < 1) {
    notFound();
  }

  const project = await getProjectById(projectId);

  if (!project) {
    notFound();
  }

  return <EditProjectForm project={project} />;
}

export default function EditProjectPage({ params }: EditProjectPageProps) {
  return (
    <main className="max-w-2xl mx-auto p-6 text-white space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Edit Project</h1>
        <Link
          href="/projects"
          className="text-sm text-gray-300 hover:text-white underline"
        >
          Back to Projects
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="rounded border border-white/15 bg-white/5 p-6 text-sm text-gray-300">
            Loading project...
          </div>
        }
      >
        <EditProjectLoader params={params} />
      </Suspense>
    </main>
  );
}