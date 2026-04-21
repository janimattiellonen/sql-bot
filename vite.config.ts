import { reactRouter } from "@react-router/dev/vite";
import { defineConfig, type Plugin } from "vite";
import stylexPlugin from "unplugin-stylex/vite";
import tsconfigPaths from "vite-tsconfig-paths";

const stylex = stylexPlugin();
const stylexWithPreEnforce = (Array.isArray(stylex) ? stylex : [stylex]).map(
  (p) => ({ ...p, enforce: "pre" }) as Plugin,
);

export default defineConfig({
  server: {
    port: 5182,
    strictPort: true,
  },
  plugins: [reactRouter(), tsconfigPaths(), stylexWithPreEnforce],
});
