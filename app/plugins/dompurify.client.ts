import DOMPurify from 'isomorphic-dompurify';

// Client-only on purpose: the server entry of isomorphic-dompurify loads jsdom,
// which can't run on Vercel (bundled or traced). The browser entry is plain DOMPurify.
export default defineNuxtPlugin(() => {
  return {
    provide: {
      sanitize: (html: string) => DOMPurify.sanitize(html),
    },
  };
});
