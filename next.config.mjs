/** @type {import('next').NextConfig} */
const config = {
  typescript: { tsconfigPath: "./tsconfig.next.json" },
  outputFileTracingIncludes: {
    '/api/mcp': ['./content/engineering-rulebook/**/*', './skills/**/*'],
  },
  serverExternalPackages: ['@modelcontextprotocol/server', '@modelcontextprotocol/core'],
  webpack(config) {
    config.resolve.extensionAlias = { ".js": [".ts", ".tsx", ".js"] };
    return config;
  },
};
export default config;

