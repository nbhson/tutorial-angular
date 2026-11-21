// rspack/rsbuild — dùng @module-federation/enhanced
const { ModuleFederationPlugin } = require('@module-federation/enhanced/rspack');

module.exports = {
  plugins: [
    new ModuleFederationPlugin({
      name: 'mfe1',
      exposes: { './Module': './src/app/flights/flights.module.ts' },
      shared: { '@angular/core': { singleton: true } },
    }),
  ],
};
