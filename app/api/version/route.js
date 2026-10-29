export const dynamic = "force-dynamic";

/** GET /api/version — which commit the running deployment was built from.
 *
 *  Vercel injects the git metadata below into every deployment. The
 *  "Verify Vercel deploy" workflow polls this endpoint after a push to main
 *  and waits until the live commit matches the pushed SHA, so a red build or
 *  a stuck rollout is caught without needing a Vercel API token. */
export function GET() {
  return Response.json(
    {
      commit: process.env.VERCEL_GIT_COMMIT_SHA ?? null,
      ref: process.env.VERCEL_GIT_COMMIT_REF ?? null,
      environment: process.env.VERCEL_ENV ?? null,
      deployment: process.env.VERCEL_URL ?? null,
    },
    { headers: { "cache-control": "no-store, max-age=0" } },
  );
}
