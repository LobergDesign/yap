import { defineHandler } from 'nuxt/server';
import { GetProjectsDocument } from '#shared/types/generated/graphql';

export default defineHandler(async () => {
  const { projects } = await hygraphQuery(GetProjectsDocument);
  return projects;
});
