import * as v from 'valibot';

// The typed env schema (probed by the plugin from the project root): plain
// objects of Standard Schema validators — valibot here, but zod, arktype, or
// any compliant library works, even mixed per key.
//
// `server` vars come through `virtual:solid-env/server` (server modules only;
// importing it from client code fails the build) and are read from
// process.env at BOOT, validated then: secrets rotate without a rebuild and
// never appear in build artifacts. `client` vars must carry the public
// VITE_ prefix and come through `virtual:solid-env/client` as validated values
// baked into the bundle. Generated types land in solid-env.d.ts.
export default {
  // AUTH_SECRET and MONGODB_URI are read directly from process.env by the
  // server-only modules (src/server/auth.ts and src/server/db.ts) so the app
  // can start with a friendly warning and an in-memory demo store when they
  // are missing. Add them to .env for the real MongoDB + JWT session flow.
  client: {
    VITE_APP_NAME: v.optional(
      v.pipe(v.string(), v.minLength(1)),
      'Acierto UNAM',
    ),
  },
};
