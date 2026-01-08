import { PlaceResolver } from './Place';

module.exports = {
  Query: {
    place: async (
      _parent: any,
      args: { name: string; id: number },
      context: any,
    ) => {
      const { name, id } = args;

      if (id) {
        return new PlaceResolver().getPlaceById(Number(id));
      }

      if (name) {
        return new PlaceResolver().getPlaceByName(name);
      }

      throw new Error('Missing parameter id/name');
    },
    places: async (_parent: any, args: any, context: any) => {
      return new PlaceResolver().getAllPlaces();
    },
  },
};
