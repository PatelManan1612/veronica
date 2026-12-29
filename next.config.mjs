/** @type {import('next').NextConfig} */
const config = {
  typescript: { tsconfigPath: "./tsconfig.next.json" },
  outputFileTracingIncludes: {
    '/api/mcp': ['./content/engineering-rulebook/**/*', './skills/**/*'],
  },
  serverExternalPackages: ['@modelcontextprotocol/sdk'],
  webpack(config) {
    config.resolve.extensionAlias = { ".js": [".ts", ".tsx", ".js"] };
    return config;
  },
};
export default config;

