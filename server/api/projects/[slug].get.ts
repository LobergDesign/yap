import { GetProjectDocument } from '#shared/types/generated/graphql';

export default defineEventHandler(async (event) => {
  const slug = getRouterParam(event, 'slug')!;
  const { project } = await hygraphQuery(GetProjectDocument, { slug });

  if (!project) {
    throw createError({ status: 404, statusText: 'Project not found' });
  }

  return project;
});
