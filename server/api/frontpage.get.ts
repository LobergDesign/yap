import { createError, defineHandler } from 'nuxt/server';
import { GetFrontpageDocument } from '#shared/types/generated/graphql';

export default defineHandler(async () => {
  const { frontpage } = await hygraphQuery(GetFrontpageDocument, {
    id: CONTENT_IDS.FRONTPAGE,
  });

  if (!frontpage) {
    throw createError({ status: 404, statusText: 'Frontpage not found' });
  }

  return frontpage;
});
