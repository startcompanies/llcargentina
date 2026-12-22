import { site } from './site';

export type Author = {
  name: string;
  slug: string;
  role: string;
  bio: string;
  photo: string;
  linkedin: string;
};

export const author: Author = {
  name: 'Santiago Cuellar',
  slug: 'santiago-cuellar',
  role: 'Asesor fiscal de LLC en EE. UU. para argentinos',
  bio: 'Santiago atiende todos los días a argentinos que quieren cobrar en dólares con una LLC: freelancers, agencias y quienes venden al exterior. Les explica qué pide el IRS, cómo se ordena la cuenta bancaria y qué conviene resolver con un contador en Argentina. En LLC Argentina revisa que cada nota hable claro y con los datos de hoy.',
  photo: '/autor/santiago-cuellar.jpg',
  linkedin: 'https://www.linkedin.com/in/lukasantiagocuellar',
};

export const authorPath = `/autor/${author.slug}`;
export const authorUrl = `${site.url}${authorPath}`;
export const authorPhotoUrl = `${site.url}${author.photo}`;

/** Person node for JSON-LD. `sameAs` only when a LinkedIn URL is set. */
export const authorPerson = () => ({
  '@type': 'Person',
  name: author.name,
  jobTitle: author.role,
  image: authorPhotoUrl,
  url: authorUrl,
  ...(author.linkedin ? { sameAs: [author.linkedin] } : {}),
});
