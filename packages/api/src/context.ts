import type { Session } from "@platform/auth";
import type { Database } from "@platform/db";

export type Context = {
  session: Session | null;
  db: Database;
};
