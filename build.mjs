import { build } from "esbuild";
import { transformFileAsync } from "@babel/core";
import linker from "@angular/compiler-cli/linker/babel";
await build({
  entryPoints: ["out/main.js"],
  bundle: true,
  minify: true,
  outfile: "dist/app.js",
  plugins: [
    {
      name: "angular",
      setup(b) {
        b.onLoad({ filter: /@angular.*\.mjs$/ }, async (args) => ({
          contents: (await transformFileAsync(args.path, { plugins: [linker] }))
            .code,
        }));
      },
    },
  ],
});
