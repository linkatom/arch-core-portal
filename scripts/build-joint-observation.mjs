import { cp, mkdir, readFile, readdir, rename, rm, stat, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const portalRoot = path.resolve(__dirname, '..');
const defaultSourceRoot =
  process.env.GEV_SOURCE_ROOT || path.resolve(portalRoot, '../../report/visualize/development/gev-demo-workflow');

function parseArgs(argv) {
  const opts = {
    sourceRoot: defaultSourceRoot,
    basePath: '/joint-observation/',
    outDirRelative: 'output/cloud-release/joint-observation',
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === '--source' && argv[i + 1]) opts.sourceRoot = path.resolve(argv[++i]);
    else if (arg === '--base' && argv[i + 1]) opts.basePath = argv[++i];
    else if (arg === '--out-dir' && argv[i + 1]) opts.outDirRelative = argv[++i];
  }
  if (!opts.basePath.startsWith('/')) opts.basePath = `/${opts.basePath}`;
  if (!opts.basePath.endsWith('/')) opts.basePath = `${opts.basePath}/`;
  return opts;
}

function normalizePosixPrefix(basePath) {
  return basePath.replace(/\/+$/, '');
}

async function listPublicFiles(publicDir) {
  const names = new Set();
  async function walk(dir) {
    const entries = await readdir(dir, { withFileTypes: true });
    for (const entry of entries) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        await walk(full);
      } else {
        const rel = path.relative(publicDir, full).replaceAll('\\', '/');
        names.add(`/${rel}`);
      }
    }
  }
  await walk(publicDir);
  return names;
}

function rewriteRootPublicUrls(text, basePrefix, publicPaths) {
  let out = text;
  for (const pubPath of publicPaths) {
    const escaped = pubPath.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    const re = new RegExp(`(["'(\`])${escaped}(["')\`])`, 'g');
    out = out.replace(re, `$1${basePrefix}${pubPath}$2`);
    const unquotedCssRe = new RegExp(`url\\(${escaped}\\)`, 'g');
    out = out.replace(unquotedCssRe, `url(${basePrefix}${pubPath})`);
  }
  return out;
}

async function main() {
  const { sourceRoot, basePath, outDirRelative } = parseArgs(process.argv.slice(2));
  process.chdir(sourceRoot);
  const basePrefix = normalizePosixPrefix(basePath);
  const resolvedOutDir = path.resolve(sourceRoot, outDirRelative);

  const viteModuleUrl = pathToFileURL(
    path.join(sourceRoot, 'node_modules/vite/dist/node/index.js'),
  ).href;
  const { build } = await import(viteModuleUrl);

  const { createBrowserViteConfig } = await import(
    pathToFileURL(path.join(sourceRoot, 'build/vite.js')).href
  );
  const versionRaw = await readFile(
    path.join(sourceRoot, 'public/constellation-version.json'),
    'utf8',
  );
  const baseVersion = JSON.parse(versionRaw);
  const buildVersion = {
    ...baseVersion,
    releaseId: `${baseVersion.version}-cloud.20261125`,
    channel: 'cloud-hosting',
  };

  const publicPaths = await listPublicFiles(path.join(sourceRoot, 'public'));

  const baseConfig = createBrowserViteConfig({
    googleApiKey: '',
    cesiumToken: '',
    host: '127.0.0.1',
    port: 4199,
    plugins: [
      {
        name: 'cloud-joint-observation-subpath',
        transformIndexHtml(html) {
          let next = html.replace(
            /<link\b[^>]*href=["']https:\/\/fonts\.(?:googleapis|gstatic)\.com[^"']*["'][^>]*>\s*/gi,
            '',
          );
          next = rewriteRootPublicUrls(next, basePrefix, publicPaths);
          const bootstrapSnippet = `  <script>
    window.CESIUM_BASE_URL = ${JSON.stringify(`${basePath}cesium/`)};
    (function () {
      var params = new URLSearchParams(location.search);
      if (!params.has('workspace')) {
        params.set('workspace', 'constellation');
        if (!params.has('example')) params.set('example', 'generic-objects');
        var target = location.pathname + '?' + params.toString() + location.hash;
        history.replaceState(null, '', target);
      }
    })();
  </script>\n`;
          next = next.replace(
            /(<script>\s*if\s*\(\s*new URLSearchParams\(location\.search\)\.get\('workspace'\)\s*===\s*'constellation'\s*\))/,
            `${bootstrapSnippet}$1`,
          );
          return next;
        },
        generateBundle(_, bundle) {
          for (const asset of Object.values(bundle)) {
            if (asset.type === 'asset' && asset.fileName.endsWith('.css') && typeof asset.source === 'string') {
              asset.source = rewriteRootPublicUrls(asset.source, basePrefix, publicPaths);
            } else if (asset.type === 'chunk' && asset.fileName.endsWith('.js') && typeof asset.code === 'string') {
              asset.code = rewriteRootPublicUrls(asset.code, basePrefix, publicPaths);
            }
          }
        },
        async writeBundle({ dir }) {
          await writeFile(
            path.join(dir, 'constellation-version.json'),
            JSON.stringify(buildVersion, null, 2) + '\n',
          );
        },
      },
    ],
  });

  await rm(resolvedOutDir, { recursive: true, force: true });
  await mkdir(resolvedOutDir, { recursive: true });

  await build({
    ...baseConfig,
    configFile: false,
    root: sourceRoot,
    base: basePath,
    envFile: false,
    envPrefix: [],
    define: {
      ...baseConfig.define,
      __GEV_CONSTELLATION_BUILD__: JSON.stringify(buildVersion),
    },
    build: {
      ...baseConfig.build,
      outDir: outDirRelative,
      emptyOutDir: true,
      sourcemap: false,
    },
  });

  // Fix vite-plugin-cesium closeBundle quirk when base is a subpath:
  // path.join(outDir, '/joint-observation/cesium/', ...) writes into <outDir>/joint-observation/cesium.
  const nestedSubpathRoot = path.join(resolvedOutDir, basePrefix.replace(/^\/+/, ''));
  const nestedCesiumDir = path.join(nestedSubpathRoot, 'cesium');
  const expectedCesiumDir = path.join(resolvedOutDir, 'cesium');
  try {
    const nestedStat = await stat(nestedCesiumDir);
    if (nestedStat.isDirectory()) {
      await rm(expectedCesiumDir, { recursive: true, force: true });
      await rename(nestedCesiumDir, expectedCesiumDir);
      // Remove now-empty nested parent folders created by vite-plugin-cesium.
      const topNestedFolder = path.join(
        resolvedOutDir,
        basePrefix.replace(/^\/+/, '').split('/')[0],
      );
      await rm(topNestedFolder, { recursive: true, force: true });
    }
  } catch {
    // Expected if cesium was already placed directly at <outDir>/cesium.
  }

  // Copy Cesium LICENSE alongside bundle just like earth-hypervolume.
  const cesiumLicenseSrc = path.join(sourceRoot, 'node_modules/cesium/LICENSE.md');
  try {
    await cp(cesiumLicenseSrc, path.join(resolvedOutDir, 'CESIUM-LICENSE.md'));
  } catch {
    // Ignore if missing.
  }

  const required = [
    'index.html',
    'constellation-version.json',
    'observation-mark.svg',
    'cesium/Cesium.js',
    'cesium/Widgets/widgets.css',
    'cesium/Assets/Textures/NaturalEarthII/tilemapresource.xml',
    'cesium/ThirdParty/basis_transcoder.wasm',
  ];
  for (const rel of required) {
    const filePath = path.join(resolvedOutDir, rel);
    const s = await stat(filePath);
    if (!s.isFile()) throw new Error(`Missing required build file: ${filePath}`);
  }

  const builtIndex = await readFile(path.join(resolvedOutDir, 'index.html'), 'utf8');
  if (builtIndex.includes('fonts.googleapis.com') || builtIndex.includes('fonts.gstatic.com')) {
    throw new Error('Built index.html still contains Google Fonts references');
  }
  const expectedRefs = [
    `${basePath}cesium/Widgets/widgets.css`,
    `${basePath}cesium/Cesium.js`,
    `${basePath}observation-mark.svg`,
    `${basePath}assets/`,
  ];
  for (const ref of expectedRefs) {
    if (!builtIndex.includes(ref)) {
      throw new Error(`Built index.html is missing expected subpath reference: ${ref}`);
    }
  }

  const summary = {
    sourceRoot,
    portalRoot,
    basePath,
    outDir: resolvedOutDir,
    version: buildVersion,
  };
  console.log(JSON.stringify(summary, null, 2));
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
});
