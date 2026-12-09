import { GetProjectCountDocument } from '#shared/types/generated/graphql';

export default defineEventHandler(async () => {
  const { projects } = await hygraphQuery(GetProjectCountDocument);
  return projects.length;
});
