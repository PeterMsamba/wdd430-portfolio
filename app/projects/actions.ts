'use server';

import { redirect } from 'next/navigation';
import { revalidatePath } from 'next/cache';
import { sql } from '@vercel/postgres';
import { z } from 'zod';

export interface ProjectActionState {
  errors?: {
    title?: string[];
    description?: string[];
    technologies?: string[];
    yearCompleted?: string[];
    type?: string[];
    link?: string[];
  };
  values?: {
    title?: string;
    description?: string;
    technologies?: string;
    yearCompleted?: string;
    type?: string;
    link?: string;
  };
  message?: string | null;
}

const currentYear = new Date().getFullYear();

const ProjectSchema = z.object({
  title: z
    .string()
    .trim()
    .min(3, 'Title must be at least 3 characters.')
    .max(120, 'Title must be 120 characters or fewer.'),
  description: z
    .string()
    .trim()
    .min(10, 'Description must be at least 10 characters.')
    .max(2000, 'Description must be 2,000 characters or fewer.'),
  technologies: z
    .array(z.string().trim().min(1))
    .min(1, 'Please enter at least one technology.'),
  yearCompleted: z.coerce
    .number()
    .int('Year must be a whole number.')
    .gte(2000, 'Year must be 2000 or later.')
    .lte(currentYear, `Year cannot be greater than ${currentYear}.`),
  type: z.enum(['school', 'opensource']).default('school'),
  link: z
    .string()
    .trim()
    .optional()
    .or(z.literal(''))
    .refine(
      (val) => {
        if (!val) return true;
        try {
          const parsed = new URL(val);
          return parsed.protocol === 'http:' || parsed.protocol === 'https:';
        } catch {
          return false;
        }
      },
      { message: 'Link must be a valid http or https URL.' }
    ),
});

function parseTechnologiesInput(rawTech: string): string[] {
  return rawTech
    .split(',')
    .map((item) => item.trim())
    .filter((item) => item.length > 0);
}

export async function createProject(
  _prevState: ProjectActionState,
  formData: FormData
): Promise<ProjectActionState> {
  const rawTitle = String(formData.get('title') ?? '');
  const rawDescription = String(formData.get('description') ?? '');
  const rawTechnologies = String(formData.get('technologies') ?? '');
  const rawYearCompleted = String(formData.get('yearCompleted') ?? '');
  const rawType = String(formData.get('type') ?? 'school');
  const rawLink = String(formData.get('link') ?? '');

  const parsed = ProjectSchema.safeParse({
    title: rawTitle,
    description: rawDescription,
    technologies: parseTechnologiesInput(rawTechnologies),
    yearCompleted: rawYearCompleted,
    type: rawType,
    link: rawLink,
  });

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return {
      errors: {
        title: fieldErrors.title,
        description: fieldErrors.description,
        technologies: fieldErrors.technologies,
        yearCompleted: fieldErrors.yearCompleted,
        type: fieldErrors.type,
        link: fieldErrors.link,
      },
      values: {
        title: rawTitle,
        description: rawDescription,
        technologies: rawTechnologies,
        yearCompleted: rawYearCompleted,
        type: rawType,
        link: rawLink,
      },
      message: 'Missing or invalid fields. Failed to create project.',
    };
  }

  const { title, description, technologies, yearCompleted, type, link } =
    parsed.data;
  const normalizedLink = link && link.length > 0 ? link : null;

  try {
    await sql`
      INSERT INTO projects (title, description, technologies, year_completed, link, type)
      VALUES (
        ${title},
        ${description},
        ${JSON.stringify(technologies)},
        ${yearCompleted},
        ${normalizedLink},
        ${type}
      )
    `;
  } catch (error) {
    console.error('Failed to create project:', error);
    return {
      values: {
        title: rawTitle,
        description: rawDescription,
        technologies: rawTechnologies,
        yearCompleted: rawYearCompleted,
        type: rawType,
        link: rawLink,
      },
      message: 'Database Error: Failed to create project.',
    };
  }

  revalidatePath('/');
  revalidatePath('/projects');
  redirect('/projects');
}

export async function updateProject(
  id: number,
  _prevState: ProjectActionState,
  formData: FormData
): Promise<ProjectActionState> {
  const rawTitle = String(formData.get('title') ?? '');
  const rawDescription = String(formData.get('description') ?? '');
  const rawTechnologies = String(formData.get('technologies') ?? '');
  const rawYearCompleted = String(
    formData.get('yearCompleted') ?? currentYear
  );
  const rawType = String(formData.get('type') ?? 'school');
  const rawLink = String(formData.get('link') ?? '');

  const parsed = ProjectSchema.safeParse({
    title: rawTitle,
    description: rawDescription,
    technologies: parseTechnologiesInput(rawTechnologies),
    yearCompleted: rawYearCompleted,
    type: rawType,
    link: rawLink,
  });

  if (!parsed.success) {
    const fieldErrors = parsed.error.flatten().fieldErrors;
    return {
      errors: {
        title: fieldErrors.title,
        description: fieldErrors.description,
        technologies: fieldErrors.technologies,
        yearCompleted: fieldErrors.yearCompleted,
        type: fieldErrors.type,
        link: fieldErrors.link,
      },
      values: {
        title: rawTitle,
        description: rawDescription,
        technologies: rawTechnologies,
        yearCompleted: rawYearCompleted,
        type: rawType,
        link: rawLink,
      },
      message: 'Missing or invalid fields. Failed to update project.',
    };
  }

  const { title, description, technologies, yearCompleted, type, link } =
    parsed.data;
  const normalizedLink = link && link.length > 0 ? link : null;

  try {
    await sql`
      UPDATE projects
      SET
        title = ${title},
        description = ${description},
        technologies = ${JSON.stringify(technologies)},
        year_completed = ${yearCompleted},
        link = ${normalizedLink},
        type = ${type}
      WHERE id = ${id}
    `;
  } catch (error) {
    console.error('Failed to update project:', error);
    return {
      values: {
        title: rawTitle,
        description: rawDescription,
        technologies: rawTechnologies,
        yearCompleted: rawYearCompleted,
        type: rawType,
        link: rawLink,
      },
      message: 'Database Error: Failed to update project.',
    };
  }

  revalidatePath('/');
  revalidatePath('/projects');
  revalidatePath(`/projects/${id}/edit`);
  redirect('/projects');
}

export async function deleteProject(id: number): Promise<void> {
  try {
    await sql`
      DELETE FROM projects
      WHERE id = ${id}
    `;
  } catch (error) {
    console.error('Failed to delete project:', error);
    throw new Error('Failed to delete project.');
  }

  revalidatePath('/');
  revalidatePath('/projects');
}