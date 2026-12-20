import { defineHandler } from 'nuxt/server';
import { GetProjectCountDocument } from '#shared/types/generated/graphql';

export default defineHandler(async () => {
  const { projects } = await hygraphQuery(GetProjectCountDocument);
  return projects.length;
});
