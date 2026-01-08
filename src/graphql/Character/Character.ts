import { Op } from 'sequelize';
import { models } from '../../db/db';
import { Specie } from '../Interfaces/Character';

export class CharacterResolver {
  constructor() {}

  async getCharacterByName(name: string) {
    try {
      const character = await models.Character.findOne({
        where: {
          name: {
            [Op.iLike]: `%${name.trim()}%`,
          },
        },
      });

      return character;
    } catch (error) {
      console.error('Error fetching character by ID:', error);
      throw new Error('Failed to fetch character');
    }
  }

  async getCharacterById(characterId: number) {
    try {
      const character = await models.Character.findOne({
        where: { id: characterId },
      });

      return character;
    } catch (error) {
      console.error('Error fetching character by ID:', error);
      throw new Error('Failed to fetch character');
    }
  }

  async getAllCharacters() {
    try {
      const characters = await models.Character.findAll({
        include: [
          {
            model: models.Place,
            as: 'birth_place',
            include: [{ model: models.Place, as: 'parent_place' }],
          },
        ],
      });

      return characters;
    } catch (error) {
      console.error('Error fetching character by ID:', error);
      throw new Error('Failed to fetch character');
    }
  }

  async getCharactersBySpecie(specie: Specie) {
    try {
      const specieModel = await models.Species.findOne({
        where: {
          name: specie,
        },
      });

      if (!specieModel) {
        throw new Error('Unknown specie type');
      }

      const characters = await models.Character.findAll({
        where: { species_id: specieModel.get({ plain: true }).id },
        include: [
          {
            model: models.Place,
            as: 'birth_place',
            include: [{ model: models.Place, as: 'parent_place' }],
          },
        ],
      });

      return characters;
    } catch (error) {
      console.error('Error fetching characters by specie:', error);
      throw new Error('Failed to fetch characters by specie');
    }
  }
}
