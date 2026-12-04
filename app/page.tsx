import { Suspense } from 'react';
import { connection } from 'next/server';
import ProjectList from '@/components/ProjectList';
import { getProjects, type Project } from '@/lib/projects-db';

async function HomeProjectsLoader() {
  await connection();

  let projects: Project[] = [];
  let dbError = false;

  try {
    projects = await getProjects();
  } catch (error) {
    console.error('Failed to load home page projects:', error);
    dbError = true;
  }

  if (dbError) {
    return (
      <div
        role="alert"
        className="rounded border border-yellow-500/40 bg-yellow-500/10 p-4 text-sm text-yellow-200"
      >
        Unable to load projects from the database right now. Please check your connection and try again.
      </div>
    );
  }

  return <ProjectList projects={projects} />;
}

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-12 space-y-8">
      <section className="text-center py-8 space-y-2">
        <h1 className="text-4xl font-bold">My Portfolio</h1>
        <p className="text-lg text-gray-400">
          I&apos;m a full-stack developer learning Next.js and React. Here are some of my recent projects.
        </p>
      </section>

      <Suspense
        fallback={
          <div className="rounded border border-white/15 bg-white/5 p-6 text-sm text-gray-300">
            Loading projects...
          </div>
        }
      >
        <HomeProjectsLoader />
      </Suspense>
    </main>
  );
}