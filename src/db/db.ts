import { Op, Sequelize } from 'sequelize';
import { env, loadEnv } from '../../env';
import { initModels } from './models/init-models';

loadEnv();

export const sequelize = new Sequelize(
  env.PGPDATABASE!,
  env.PGUSER!,
  env.PGPASSWORD!,
  {
    host: env.PGHOST,
    dialect: 'postgres',
    port: env.PGPORT,
    logging: false,
  },
);

export const models = initModels(sequelize);
export const fn = Sequelize.fn;

module.exports = {
  models,
  operators: Op,
  sequelize,
  rawQuery: sequelize.query,
  fn,
};
