/**
 * Photos for the About section. Drop .jpg/.jpeg/.png/.webp files in src/assets/gallery/ and they
 * show up automatically, sorted by file name (prefix with 01-, 02-… to set the order).
 *
 * Describe each photo here for screen readers, keyed by file name. Photos without an entry
 * get the generic description below.
 */
export const galleryAlt: Record<string, { 'pt-br': string; en: string }> = {
  '01-locomotiva.jpg': {
    'pt-br':
      'Carlos tocando guitarra sentado dentro da caldeira de uma locomotiva antiga e enferrujada, com mata e montanhas ao fundo',
    en: 'Carlos playing guitar inside the boiler of an old rusted locomotive, with forest and hills behind',
  },
  '02-banco.jpg': {
    'pt-br': 'Carlos tocando guitarra sentado em um banco diante de uma parede de metal vermelha',
    en: 'Carlos playing guitar on a bench in front of a red corrugated metal wall',
  },
  '03-estudio-guitarra.jpg': {
    'pt-br': 'Carlos de olhos fechados tocando guitarra no estúdio, com computador e fones de ouvido ao fundo',
    en: 'Carlos playing guitar with his eyes closed in the studio, with a computer and headphones behind',
  },
  '04-violao-estante.jpg': {
    'pt-br': 'Uma musicista tocando violão diante de uma estante de livros',
    en: 'A musician playing acoustic guitar in front of a bookshelf',
  },
  '05-guitarra-mesa.jpg': {
    'pt-br': 'Um músico tocando guitarra ao lado de uma mesa com computador',
    en: 'A musician playing guitar next to a desk with a computer',
  },
  '06-gravacao-montagem.jpg': {
    'pt-br': 'Montagem da gravação: um músico tocando violão, mãos em um teclado e Carlos no computador',
    en: 'Recording collage: a musician playing acoustic guitar, hands on a keyboard and Carlos at the computer',
  },
  '07-guitarra-luz-roxa.jpg': {
    'pt-br': 'Carlos tocando guitarra no estúdio sob luz roxa',
    en: 'Carlos playing guitar in the studio under purple light',
  },
  '08-teclado.jpg': {
    'pt-br': 'Mãos tocando um teclado controlador com pads verdes acesos',
    en: 'Hands playing a controller keyboard with glowing green pads',
  },
  '09-maos-guitarra.jpg': {
    'pt-br': 'Mãos de Carlos tocando guitarra, vistas de perto',
    en: 'Close-up of Carlos’s hands playing guitar',
  },
  '10-microfone-perfil.jpg': {
    'pt-br': 'Carlos de perfil diante de um microfone com filtro anti-pop',
    en: 'Carlos in profile in front of a microphone with a pop filter',
  },
  '11-gravacao-teclado.jpg': {
    'pt-br': 'Montagem: mãos na guitarra e Carlos tocando teclado no estúdio',
    en: 'Collage: hands on the guitar and Carlos playing keyboard in the studio',
  },
  '12-microfone.jpg': {
    'pt-br': 'Microfone condensador com filtro anti-pop em primeiro plano',
    en: 'Condenser microphone with a pop filter in the foreground',
  },
}

export const galleryAltFallback = {
  'pt-br': 'Carlos Henrique tocando guitarra',
  en: 'Carlos Henrique playing guitar',
} as const
