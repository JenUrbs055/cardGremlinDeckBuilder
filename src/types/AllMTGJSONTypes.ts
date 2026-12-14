export interface CardAtomic {
  asciiName?: string;
  colorIdentity: string[];
  colorIndicator?: string[];
  colors: string[];
  convertedManaCost: number;
  defense?: string;
  faceManaValue?: number;
  faceName?: string;
  hand?: string;
  hasAlternativeDeckLimit?: boolean;
  identifiers: Identifiers;
  keywords?: string[];
  layout: string;
  legalities: Legalities;
  life?: string;
  loyalty?: string;
  manaCost?: string;
  manaValue: number;
  name: string;
  power?: string;
  relatedCards: RelatedCards | null;
  side?: string;
  subsets?: string[];
  subtypes: string[];
  supertypes: string[];
  text?: string;
  toughness?: string;
  type: string;
  types: string[];
};

export type Meta = {
  date: string;
  version: string;
};

export type CardType = {
  subTypes: string[];
  superTypes: string[];
};

export type CardTypes = {
  artifact: CardType;
  battle: CardType;
  conspiracy: CardType;
  creature: CardType;
  enchantment: CardType;
  instant: CardType;
  land: CardType;
  phenomenon: CardType;
  plane: CardType;
  planeswalker: CardType;
  scheme: CardType;
  sorcery: CardType;
  tribal: CardType;
  vanguard: CardType;
};
export type Deck = {
  code: string;
  commander?: CardAtomic;
  name: string;
  type: string;
};
export type DeckList = {
  code: string;
  fileName: string;
  name: string;
  releaseDate: string;
  type: string;
};

export type Identifiers = {
  abuId?: string;
  cardKingdomEtchedId?: string;
  cardKingdomFoilId?: string;
  cardKingdomId?: string;
  cardsphereFoilId?: string;
  cardsphereId?: string;
  cardtraderId?: string;
  csiId?: string;
  mcmId?: string;
  mcmMetaId?: string;
  miniaturemarketId?: string;
  mtgArenaId?: string;
  mtgjsonFoilVersionId?: string;
  mtgjsonNonFoilVersionId?: string;
  mtgjsonV4Id?: string;
  mtgoFoilId?: string;
  mtgoId?: string;
  multiverseId?: string;
  scgId?: string;
  scryfallCardBackId?: string;
  scryfallId?: string;
  scryfallIllustrationId?: string;
  scryfallOracleId?: string;
  tcgplayerAlternativeFoilProductId?: string;
  tcgplayerEtchedProductId?: string;
  tcgplayerProductId?: string;
  tntId?: string;
};
export type Keywords = {
  abilityWords: string[];
  keywordAbilities: string[];
  keywordActions: string[];
};

export type Legalities = {
  alchemy?: string;
  brawl?: string;
  commander?: string;
  duel?: string;
  explorer?: string;
  future?: string;
  gladiator?: string;
  historic?: string;
  historicbrawl?: string;
  legacy?: string;
  modern?: string;
  oathbreaker?: string;
  oldschool?: string;
  pauper?: string;
  paupercommander?: string;
  penny?: string;
  pioneer?: string;
  predh?: string;
  premodern?: string;
  standard?: string;
  standardbrawl?: string;
  timeless?: string;
  vintage?: string;
};


export type RelatedCards = {
  reverseRelated?: string[];
  spellbook?: string[];
  tokens?: string[];
};


export type SkuIds = {
  etched?: string;
  foil?: string;
  nonfoil?: string;
  other?: string;
  signed?: string;
};



export type Translations = {
  "Ancient Greek"?: string;
  Arabic?: string;
  "Chinese Simplified"?: string;
  "Chinese Traditional"?: string;
  French?: string;
  German?: string;
  Hebrew?: string;
  Italian?: string;
  Japanese?: string;
  Korean?: string;
  Latin?: string;
  Phyrexian?: string;
  "Portuguese (Brazil)"?: string;
  Russian?: string;
  Sanskrit?: string;
  Spanish?: string;
};

export type AtomicCardsFile = { meta: Meta; data: Record<string, CardAtomic>; };
export type CompiledListFile = { meta: Meta; data: string[]; };
export type EnumValues = { meta: Meta; data: Record<string, Record<string, string[]>>};
