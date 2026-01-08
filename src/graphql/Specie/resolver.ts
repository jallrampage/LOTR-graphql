import { SpecieResolver } from './Specie';

module.exports = {
  Query: {
    specie: async (
      _parent: any,
      args: { name: string; id: number },
      context: any,
    ) => {
      const { name, id } = args;

      if (id) {
        return new SpecieResolver().getSpecieById(Number(id));
      }

      if (name) {
        return new SpecieResolver().getSpecieByName(name);
      }

      throw new Error('Missing parameter id/name');
    },
    species: async (_parent: any, args: any, context: any) => {
      return new SpecieResolver().getAllSpecies();
    },
  },
};
