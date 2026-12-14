import { getCollection } from 'astro:content';
import { OGImageRoute } from 'astro-og-canvas';

const work = await getCollection('work', ({ data }) => !data.draft);

const pages: Record<string, { title: string; description: string }> = {
  index: {
    title: 'Gionata Barale',
    description: 'Senior Android Engineer · Kotlin & Compose Multiplatform · AI-augmented engineering',
  },
  ai: {
    title: 'How I build software with AI',
    description: 'Interrogate → Spec → Plan → Agent-driven TDD → Review → Ship. Gionata Barale',
  },
  ...Object.fromEntries(
    work.map((w) => [`work/${w.id}`, { title: w.data.title, description: `Case study · ${w.data.client.split(' — ')[0]} · Gionata Barale` }]),
  ),
};

export const { getStaticPaths, GET } = await OGImageRoute({
  pages,
  getImageOptions: (_path, page) => ({
    title: page.title,
    description: page.description,
    bgGradient: [
      [10, 10, 11],
      [22, 24, 18],
    ],
    border: { color: [212, 255, 63], width: 14, side: 'inline-start' },
    padding: 80,
    fonts: [
      './src/assets/og-fonts/inter-tight-latin-700-normal.ttf',
      './src/assets/og-fonts/inter-tight-latin-400-normal.ttf',
    ],
    font: {
      title: { families: ['Inter Tight'], weight: 'Bold', size: 76, lineHeight: 1.05, color: [237, 237, 232] },
      description: { families: ['Inter Tight'], weight: 'Normal', size: 34, lineHeight: 1.4, color: [163, 163, 156] },
    },
  }),
});
