import { createAuth } from "@platform/auth";
import { createDb } from "@platform/db";

import { ENV } from "./env.server";

export const db = createDb(ENV);
export const auth = createAuth(ENV, db);
