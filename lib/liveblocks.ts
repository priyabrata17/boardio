import { createClient } from "@liveblocks/client";

export const liveblocks = createClient({
  authEndpoint: "/api/liveblocks-auth",
  throttle: 16,
});