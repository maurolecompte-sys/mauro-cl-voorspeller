import type { Session } from "next-auth";

declare module "next-auth" {
  interface Session { user: { id: string } & NonNullable<Session["user"]> }
}
