import { startServer } from "./server";
import { validateEnv } from "./utils/env";

validateEnv();
startServer();