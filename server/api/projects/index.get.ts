import { GetProjectsDocument } from '#shared/types/generated/graphql';

export default defineEventHandler(async () => {
  const { projects } = await hygraphQuery(GetProjectsDocument);
  return projects;
});
