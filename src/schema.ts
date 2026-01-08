import { gql } from 'graphql-tag';
import { loadResolvers } from '../filename';
import { mergeResolvers, mergeTypeDefs } from '@graphql-tools/merge';
import path from 'path';
import { loadFilesSync } from '@graphql-tools/load-files';
import { makeExecutableSchema } from 'graphql-tools';
import { ApolloServer } from '@apollo/server';

export const typeDefs = gql`
  type Query {
    hola: String
    suma(a: Int, b: Int): Int
  }
`;

export const schema = () => {
  const resolvers = mergeResolvers(loadResolvers('src'));

  const typesArray = loadFilesSync(path.join(__dirname, './**/*.graphql'));
  const typeDefs = mergeTypeDefs(typesArray);

  let schema = makeExecutableSchema({
    typeDefs: [typeDefs],
    resolvers: resolvers,
  });

  const server = new ApolloServer({
    schema: schema,
    csrfPrevention: false,
    introspection: true,
    cache: 'bounded',
    includeStacktraceInErrorResponses: false,
  });

  return server;
};
