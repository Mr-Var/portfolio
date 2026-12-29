import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { FAQ } from './src/faq.js';

const SITE = 'https://var-portfolio-86.vercel.app/';

/** Writes the FAQ into index.html as plain HTML and as FAQPage structured data. */
const faqHtml = () => ({
  name: 'faq-html',
  transformIndexHtml(html) {
    const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
    const list = FAQ.map(([q, a]) => `<h3>${esc(q)}</h3>\n      <p>${esc(a)}</p>`).join('\n      ');
    const data = {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      '@id': `${SITE}#faq`,
      about: { '@id': `${SITE}#person` },
      mainEntity: FAQ.map(([q, a]) => ({
        '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a },
      })),
    };
    const json = JSON.stringify(data).replace(/</g, '\\u003c');
    return html
      .replace('<!--faq-html-->', () => list)
      .replace('<!--faq-jsonld-->', () => `<script type="application/ld+json">${json}</script>`);
  },
});

export default defineConfig({
  plugins: [react(), faqHtml()],
});
