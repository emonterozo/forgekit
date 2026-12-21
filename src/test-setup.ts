import { setupNestJS } from './projects/javascript/nestjs/index.js';

async function main() {
  await setupNestJS();
}

main().catch((error) => {
  console.error('Setup test failed:', error);
  process.exitCode = 1;
});
