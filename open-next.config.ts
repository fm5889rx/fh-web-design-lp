import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// 全ページがビルド時に作れる静的ページなので、作成済みの内容を配信する。
// これがないとアクセスのたびに描画し直し、Workers の CPU 時間の上限を超える。
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
  enableCacheInterception: true,
});
