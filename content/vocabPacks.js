import { VOCAB_RACE_UNITS } from './vocabRace.js';
import { VOCAB_RACE_UNITS_DESTINATION_B2 } from './vocabPackDestinationB2.js';
import { VOCAB_PACKS_EXTRA } from './vocabPacksExtra.js';
import { VOCAB_PACK_COLLOCATIONS_INTERMEDIATE } from './vocabPackCollocationsIntermediate.js';
import { VOCAB_PACK_EVU_UPPER_INTERMEDIATE } from './vocabPackEVUUpperIntermediate.js';
import { VOCAB_PACK_SAT } from './vocabPackSAT.js';
import { VOCAB_PACK_IELTS_CAMBRIDGE } from './vocabPackIeltsCambridge.js';

/**
 * Every vocabulary source Word Sprint can race with. A teacher picks one
 * pack, then one or more of its units -- see services/VocabRaceHub.js.
 */
export const VOCAB_PACKS = [
  { key: 'destination-b1', title: 'Destination B1', units: VOCAB_RACE_UNITS.map(u => ({ id: String(u.num), title: u.title, words: u.words })) },
  { key: 'destination-b2', title: 'Destination B2', units: VOCAB_RACE_UNITS_DESTINATION_B2.map(u => ({ id: String(u.num), title: u.title, words: u.words })) },
  ...VOCAB_PACKS_EXTRA,
  VOCAB_PACK_COLLOCATIONS_INTERMEDIATE,
  VOCAB_PACK_EVU_UPPER_INTERMEDIATE,
  VOCAB_PACK_SAT,
  VOCAB_PACK_IELTS_CAMBRIDGE
];

export default VOCAB_PACKS;
