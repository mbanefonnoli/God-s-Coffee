import coreWebVitals from 'eslint-config-next/core-web-vitals';
import nextTypescript from 'eslint-config-next/typescript';

const config = [
  ...coreWebVitals,
  ...nextTypescript,
  { ignores: ['out/**', '.next/**', '.wrangler/**', 'node_modules/**'] },
];

export default config;
