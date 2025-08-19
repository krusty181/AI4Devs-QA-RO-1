const { defineConfig } = require('cypress');

module.exports = defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3000', // Cambia el puerto si tu app corre en otro
    setupNodeEvents(on, config) {
      // implementa eventos si es necesario
    },
  },
});
