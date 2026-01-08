import { Op } from 'sequelize';
import { models } from '../../db/db';

export class SpecieResolver {
  constructor() {}

  async getSpecieById(specieId: number) {
    try {
      return await models.Species.findOne({
        where: {
          id: specieId,
        },
        raw: true,
      });
    } catch (error) {
      console.error('Something went wrong fetching specie with id ' + specieId);
      throw new Error(String(error));
    }
  }
  async getSpecieByName(specieName: string) {
    try {
      return await models.Species.findOne({
        where: {
          name: {
            [Op.iLike]: `%${specieName.trim()}%`,
          },
        },
        raw: true,
      });
    } catch (error) {
      console.error(
        'Something went wrong fetching specie with name ' + specieName,
      );
      throw new Error(String(error));
    }
  }
  async getAllSpecies() {
    try {
      return await models.Species.findAll({
        raw: true,
      });
    } catch (error) {
      console.error('Something went wrong fetching species');
      throw new Error(String(error));
    }
  }
}
