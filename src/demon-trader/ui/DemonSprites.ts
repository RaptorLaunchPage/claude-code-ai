import { DemonEvolutionStage } from './DemonPet.js';

const IMP_SPRITE = [
  '   (\\___/)   ',
  '   ( o   o )  ',
  '  =(  ^  )=  ',
  '   (")___(")  ',
];

const FIEND_SPRITE = [
  '   /\\___/\\   ',
  '  (  -   -  ) ',
  '  (  \\ ω /  ) ',
  '   (")___(")  ',
];

const DEMON_SPRITE = [
  '  /\\  /\\     ',
  ' (  ▼   ▼  )  ',
  ' (   ~~    )  ',
  '  `-vvvv-´    ',
];

const OVERLORD_SPRITE = [
  '   \\^^^/     ',
  '  < ◉   ◉ >   ',
  ' (   ===   )  ',
  '  `-vvvv-´    ',
];

const SPRITES: Record<DemonEvolutionStage, string[]> = {
  'The Imp': IMP_SPRITE,
  'The Fiend': FIEND_SPRITE,
  'The Demon': DEMON_SPRITE,
  'The Overlord': OVERLORD_SPRITE,
};

export function renderDemonSprite(stage: DemonEvolutionStage): string[] {
  return SPRITES[stage] || IMP_SPRITE;
}
