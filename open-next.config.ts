import { defineCloudflareConfig } from '@opennextjs/cloudflare';
import staticAssetsIncrementalCache from '@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache';

// Pages read `content/` from disk, which Workers cannot do, so serve the build-time renders.
export default defineCloudflareConfig({ incrementalCache: staticAssetsIncrementalCache });
