#!/usr/bin/env node
/**
 * Submit BAL Coffee sitemap URLs to IndexNow for host www.balcoffee.com only.
 *
 * Usage:
 *   pnpm indexnow              # submit to https://api.indexnow.org/indexnow
 *   pnpm indexnow --dry-run    # print the payload without submitting
 *
 * Key verification file: public/<key>.txt → https://www.balcoffee.com/<key>.txt
 * This key is dedicated to BAL Coffee. Do not reuse it on another site.
 */
import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const HOST = "www.balcoffee.com";
const ENDPOINT = "https://api.indexnow.org/indexnow";
const KEY = "4472c8cba2d18a55810f4059cc34036c";
const KEY_LOCATION = `https://${HOST}/${KEY}.txt`;
const ORIGIN = `https://${HOST}`;

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

function loadContentPaths() {
  const source = readFileSync(join(ROOT, "lib/sitemap-entries.ts"), "utf8");
  const block = source.match(
    /export const CONTENT_PATHS = \[([\s\S]*?)\] as const/,
  );
  if (!block) {
    throw new Error(
      "Could not parse CONTENT_PATHS from lib/sitemap-entries.ts",
    );
  }
  return [...block[1].matchAll(/"([^"]*)"/g)].map((match) => match[1]);
}

async function loadProductPaths() {
  try {
    const response = await fetch(`${ORIGIN}/sitemap.xml`, {
      headers: { accept: "application/xml,text/xml,*/*" },
    });
    if (!response.ok) {
      throw new Error(`sitemap.xml HTTP ${response.status}`);
    }
    const xml = await response.text();
    const urls = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
    return urls
      .map((url) => {
        try {
          return new URL(url);
        } catch {
          return null;
        }
      })
      .filter((url) => url && url.hostname === HOST)
      .map((url) => url.pathname + url.search);
  } catch (error) {
    console.warn(
      `Could not fetch live sitemap (${error instanceof Error ? error.message : error}). Falling back to content paths only.`,
    );
    return [];
  }
}

function uniqueUrls(paths) {
  const seen = new Set();
  const urls = [];
  for (const path of paths) {
    const normalized =
      path === "" ? "/" : path.startsWith("/") ? path : `/${path}`;
    const url = `${ORIGIN}${normalized === "/" ? "/" : normalized}`;
    if (seen.has(url)) continue;
    seen.add(url);
    urls.push(url);
  }
  return urls;
}

async function main() {
  const dryRun = process.argv.includes("--dry-run");
  const contentPaths = loadContentPaths();
  const sitemapPaths = await loadProductPaths();
  const urlList = uniqueUrls(
    sitemapPaths.length > 0 ? sitemapPaths : contentPaths,
  );

  const payload = {
    host: HOST,
    key: KEY,
    keyLocation: KEY_LOCATION,
    urlList,
  };

  console.log(`IndexNow host: ${HOST}`);
  console.log(`Key location:  ${KEY_LOCATION}`);
  console.log(`URL count:     ${urlList.length}`);
  for (const url of urlList) {
    console.log(`  ${url}`);
  }

  if (dryRun) {
    console.log("\nDry run — payload not submitted:");
    console.log(JSON.stringify(payload, null, 2));
    return;
  }

  const response = await fetch(ENDPOINT, {
    method: "POST",
    headers: { "content-type": "application/json; charset=utf-8" },
    body: JSON.stringify(payload),
  });
  const body = await response.text();
  console.log(`\nResponse: HTTP ${response.status}`);
  if (body) console.log(body);

  // IndexNow: 200/202 success; 422 invalid; etc.
  if (response.status !== 200 && response.status !== 202) {
    process.exitCode = 1;
  }
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
