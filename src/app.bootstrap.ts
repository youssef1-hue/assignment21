import express from "express";
import { createHandler } from "graphql-http/lib/use/express";
import { buildGraphQLContext } from "./common/auth/graphql.context.js";
import { schema } from "./modules/graphql/index.js";

const bootstrap = async (): Promise<void> => {
    const app: express.Express = express();

    app.use(express.json());
    app.get("/", (_req: express.Request, res: express.Response) => {
        res.status(200).send({ message: "Hello, World!" });
    });

    app.all("/graphql", createHandler({ schema, context: buildGraphQLContext }));

    app.all("/*dummy", (_req: express.Request, res: express.Response) => {
        res.status(404).send({ message: "Invalid application routing" });
    });

    app.listen(3000, () => {
        console.log("Server is running on port 3000...");
    });
};

export default bootstrap;
