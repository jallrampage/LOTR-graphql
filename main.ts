// server.ts o index.ts
import express from 'express';
import cors from 'cors';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@apollo/server/express4';
import { ApolloServerPluginLandingPageLocalDefault } from '@apollo/server/plugin/landingPage/default';
import http from 'http';
import { resolvers } from './src/resolver';
import { schema, typeDefs } from './src/schema';

async function startServer() {
  const app = express();

  app.use(cors());
  app.use(express.json());

  const httpServer = http.createServer(app);

  const apolloServer = schema();

  await apolloServer.start();

  app.use(
    '/graphql',
    expressMiddleware(apolloServer, {
      context: async ({ req }) => ({}),
    }),
  );

  httpServer.listen(4000, () => {
    console.log('🚀 Servidor listo en http://localhost:4000/graphql');
  });
}

startServer();
