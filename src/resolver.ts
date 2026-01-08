import { where } from 'sequelize';
import { models } from './db/db';

export const resolvers = {
  Query: {
    hola: async () => {
      const frodo = await models.Character.findOne({
        where: {
          id: 1,
        },
      });

      return frodo?.get({ plain: true }).name;
    },
    suma: (_: any, { a, b }: { a: number; b: number }) => a + b,
  },
};
