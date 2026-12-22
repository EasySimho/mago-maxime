/**
 * "L'arte dello stupore": the live appearances, in Maxime's order and words.
 * Media are found by name in public/maxime: stupore-<id>-1.jpg, -2, -3… (the first is the large one)
 * and, optionally, stupore-<id>.mp4 (with stupore-<id>-video.jpg as its still).
 */
export interface Esibizione {
  id: string;
  titolo: string;
  testo: string;
  /** alt text for each photo, in order; falls back to the title */
  alt?: string[];
  /** shape of the smaller photos, as a CSS aspect-ratio (3 / 2 if omitted) */
  formato?: string;
}

export const ESIBIZIONI: Esibizione[] = [
  {
    id: 'traversata',
    titolo: 'La Traversata di Leonardo',
    testo: 'Un festival internazionale che ha riunito artisti da Spagna, Francia, Messico, Grecia e Malesia.',
    alt: [
      'Maxime sul palco, di sera, accanto a un altro uomo davanti al pubblico',
      "Un'acrobata sospesa in spaccata sopra il pubblico",
      'Un funambolo in controluce sulla corda, sopra il campanile',
      'Artista con i cerchi in mezzo alla piazza',
      'Un giocoliere sul palco del festival',
      'Il presentatore al microfono sul palco della Traversata di Leonardo',
      'La piazza piena di pubblico seduto davanti al palco illuminato',
    ],
    formato: '4 / 5',
  },
  {
    id: 'premi',
    titolo: 'Premi e riconoscimenti',
    testo: 'Primo posto ai Got Talent di Vigone e Busca con due esibizioni inedite di magia da palcoscenico.',
    alt: ['Maxime al microfono, con il cappello e la maglietta con gli assi', 'Maxime sorride mentre fa un effetto con le carte sotto un pergolato', 'Maxime ride con le carte in mano tra gli ospiti di una cena, sotto le lucine'],
  },
  {
    id: 'cupole',
    titolo: 'Parco acquatico Cupole Lido',
    testo: "Spettacolo di magia e musica tra schizzi d'acqua e costumi colorati, con il presentatore e DJ Andrea Caponetto.",
    alt: ['Maxime e il pubblico con le mani alzate a bordo piscina', 'Maxime con microfono ad archetto davanti agli scivoli del parco acquatico'],
  },
  {
    id: 'spigno',
    titolo: 'Festival di Spigno',
    testo:
      'Due giorni di magia itinerante al fianco di acrobati, bubble artist e trampolieri. Il mio spettacolo di magia ha chiuso le due giornate del festival, riunendo il pubblico sul meraviglioso prato ai piedi della Chiesa di Spigno.',
    alt: ['Maxime indica il pubblico con le carte in mano davanti alla chiesa di Spigno', 'Il pubblico seduto sul prato guarda Maxime ai piedi della chiesa di Spigno'],
    formato: '1 / 1',
  },
];
