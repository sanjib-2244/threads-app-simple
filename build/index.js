import express from 'express';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';
import { prismaClient } from './lib/db.js';
async function init() {
    const app = express();
    app.use(express.json());
    const PORT = Number(process.env.PORT) || 8000;
    // Apollo Server Setup
    const gqlServer = new ApolloServer({
        typeDefs: `
   type Query {
     hello: String
     say(name: String): String
   }
   type Mutation{
   createUser(firstName: String!, lastName: String!, email: String!, password: String!): Boolean
   }
   `,
        resolvers: {
            Query: {
                hello: () => 'Hey there! iam graphql server',
                say: (_, { name }) => `Hello, ${name}!,how are you doing?`,
            },
            Mutation: {
                createUser: async (_, { firstName, lastName, email, password }) => {
                    await prismaClient.user.create({
                        data: {
                            email,
                            firstName,
                            lastName,
                            password,
                            salt: "random_salt",
                        }
                    });
                    return true;
                }
            }
        }
    });
    // start the Apollo server
    await gqlServer.start();
    app.get('/', (req, res) => { res.json({ message: 'server is running' }); });
    app.use('/graphql', expressMiddleware(gqlServer));
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
}
init();
//# sourceMappingURL=index.js.map