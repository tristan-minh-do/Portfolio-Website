import { PageLoader } from "@/src/components/ui/animation/page-loader";

/**
 * Instant Suspense fallback while a route segment streams in.
 * Client navigations also fade this surface via `PageLoaderProvider`.
 */
export default function Loading() {
  return <PageLoader />;
}
