import Fastify from "fastify";
import cors from "@fastify/cors";
import routes from "./routes/index.js";

async function main() {
  const app = Fastify({ logger: true });

  await app.register(cors, { origin: true });
  await app.register(routes);

  const port = Number(process.env.PORT) || 3737;

  try {
    await app.listen({ port, host: "0.0.0.0" });
    console.log(`Server running on port ${port}`);
  } catch (err) {
    app.log.error(err);
    process.exit(1);
  }
}

main();
