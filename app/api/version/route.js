export const dynamic = "force-dynamic";

/** GET /api/version — which commit the running deployment was built from.
 *
 *  Vercel injects the git metadata below into every Git-triggered deployment.
 *  The "Deploy to Vercel" workflow polls this endpoint after a push to main and
 *  waits until the live commit matches the pushed SHA, so a blocked or failed
 *  rollout is caught instead of silently leaving the site stale.
 *
 *  CLI deploys carry no git metadata — Vercel sets the git variables to empty
 *  strings rather than omitting them — so the workflow also passes
 *  NEXT_PUBLIC_BUILD_SHA as a build env var (Next inlines it at build time),
 *  which keeps the fallback path verifiable too. Empty strings are treated as
 *  missing. */
const firstValue = (...values) =>
  values.find((value) => typeof value === "string" && value.length > 0) ?? null;

export function GET() {
  return Response.json(
    {
      commit: firstValue(
        process.env.VERCEL_GIT_COMMIT_SHA,
        process.env.NEXT_PUBLIC_BUILD_SHA,
      ),
      ref: firstValue(process.env.VERCEL_GIT_COMMIT_REF),
      environment: firstValue(process.env.VERCEL_ENV),
      deployment: firstValue(process.env.VERCEL_URL),
    },
    { headers: { "cache-control": "no-store, max-age=0" } },
  );
}
