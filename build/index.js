import express from 'express';
import { ApolloServer } from '@apollo/server';
import { expressMiddleware } from '@as-integrations/express5';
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
   `,
        resolvers: {
            Query: {
                hello: () => 'Hey there! iam graphql server',
                say: (_, { name }) => `Hello, ${name}!,how are you doing?`,
            }
        },
    });
    // start the Apollo server
    await gqlServer.start();
    app.get('/', (req, res) => { res.json({ message: 'server is running' }); });
    app.use('/graphql', expressMiddleware(gqlServer));
    app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
}
init();
//# sourceMappingURL=index.js.map