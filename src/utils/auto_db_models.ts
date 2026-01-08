import { SequelizeAuto } from 'sequelize-auto';
import { env, loadEnv } from '../../env';

loadEnv();

const auto = new SequelizeAuto(env.PGPDATABASE!, env.PGUSER!, env.PGPASSWORD!, {
  host: env.PGHOST,
  port: env.PGPORT,
  dialect: 'postgres',
  directory: 'src/db/models',
  caseModel: 'p',
  caseFile: 'c',
  singularize: true,
  useDefine: true,
  lang: 'ts',
  additional: {
    timestamps: false,
  },
});

auto.run().then((data) => {
  console.log('Modelos generados en:', data.tables);
});
