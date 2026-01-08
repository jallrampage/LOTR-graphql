import { Op } from 'sequelize';
import { models } from '../../db/db';

export class PlaceResolver {
  constructor() {}

  async getPlaceById(PlaceId: number) {
    try {
      return await models.Place.findOne({
        where: {
          id: PlaceId,
        },
        raw: true,
      });
    } catch (error) {
      console.error('Something went wrong fetching Place with id ' + PlaceId);
      throw new Error(String(error));
    }
  }
  async getPlaceByName(PlaceName: string) {
    try {
      return await models.Place.findOne({
        where: {
          name: {
            [Op.iLike]: `%${PlaceName.trim()}%`,
          },
        },
        raw: true,
      });
    } catch (error) {
      console.error(
        'Something went wrong fetching Place with name ' + PlaceName,
      );
      throw new Error(String(error));
    }
  }
  async getAllPlaces() {
    try {
      return await models.Place.findAll({
        raw: true,
      });
    } catch (error) {
      console.error('Something went wrong fetching Places');
      throw new Error(String(error));
    }
  }
}
