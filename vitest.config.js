const { defineConfig } = require('vitest/config');
require('dotenv').config({ path: '.env.test' });

module.exports = defineConfig({
    test: {
        globals: true,
        environment: 'node',
        globalSetup: ['./test/setup/reset-test-db.js'],
        fileParallelism: false
    }
});