import { EnvType, load } from 'ts-dotenv';

export type Env = EnvType<typeof schema>;

export const schema = {
  PGPDATABASE: {
    type: String,
    optional: false,
  },
  PGHOST: {
    type: String,
    optional: false,
  },
  PGPORT: {
    type: Number,
    optional: false,
  },
  PGUSER: {
    type: String,
    optional: false,
  },
  PGPASSWORD: {
    type: String,
    optional: false,
  },
};

export let env: Env;

export function loadEnv(): void {
  env = load(schema);
}
