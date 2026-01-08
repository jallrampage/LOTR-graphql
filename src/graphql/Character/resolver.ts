import { CharacterResolver } from './Character';
import { Character } from '../../db/models/character';
import { SpecieResolver } from '../Specie/Specie';
import { PlaceResolver } from '../Place/Place';
import { Place } from '../../db/models/place';
import { AffiliationResolver } from '../Affiliation/Affiliation';

module.exports = {
  Query: {
    character: async (_parent: any, args: any, context: any) => {
      const { name, id } = args;

      if (id) {
        return new CharacterResolver().getCharacterById(Number(id));
      }

      if (name) {
        return new CharacterResolver().getCharacterByName(name);
      }

      throw new Error('Missing parameter id/name');
    },
    characters: async (_parent: any, args: any, context: any) => {
      const { specie } = args;

      if (specie) {
        return new CharacterResolver().getCharactersBySpecie(specie);
      }

      return new CharacterResolver().getAllCharacters();
    },
  },
  Character: {
    birthPlace: (_parent: Character) => {
      return new PlaceResolver().getPlaceById(_parent.birth_place_id!);
    },
    specie: (_parent: Character) => {
      return new SpecieResolver().getSpecieById(_parent.species_id!);
    },
    affiliations: (_parent: Character) => {
      return new AffiliationResolver().getAffiliationsByCharacterId(_parent.id);
    },
  },
  Place: {
    parentPlace: (_parent: Place) => {
      if (_parent.parent_place_id)
        return new PlaceResolver().getPlaceById(_parent.parent_place_id);
    },
  },
};
