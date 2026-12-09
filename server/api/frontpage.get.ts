import { GetFrontpageDocument } from '#shared/types/generated/graphql';

export default defineEventHandler(async () => {
  const { frontpage } = await hygraphQuery(GetFrontpageDocument, {
    id: CONTENT_IDS.FRONTPAGE,
  });

  if (!frontpage) {
    throw createError({ status: 404, statusText: 'Frontpage not found' });
  }

  return frontpage;
});
