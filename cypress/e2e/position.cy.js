describe('Interfaz Position', () => {
  beforeEach(() => {
    cy.visit('/position');
  });

  it('Verifica que el título de la posición se muestra correctamente', () => {
    cy.get('h1').should('contain', 'Título de la Posición');
  });

  it('Verifica que se muestran las columnas de cada fase del proceso', () => {
    const fases = ['Aplicación', 'Entrevista', 'Oferta', 'Contratado'];
    fases.forEach(fase => {
      cy.contains('.fase-columna', fase).should('exist');
    });
  });

  it('Verifica que las tarjetas de candidatos están en la columna correcta', () => {
    cy.fixture('candidatos.json').then((candidatos) => {
      candidatos.forEach(candidato => {
        cy.get(`.fase-columna[data-fase="${candidato.faseActual}"]`)
          .contains('.candidato-tarjeta', candidato.nombre)
          .should('exist');
      });
    });
  });

  it('Simula el cambio de fase de un candidato y verifica el movimiento', () => {
    // Supón que el candidato "Juan Pérez" está en "Aplicación" y lo movemos a "Entrevista"
    cy.intercept('PUT', '/candidate/*').as('actualizaFase');
    cy.get('.fase-columna[data-fase="Aplicación"]')
      .contains('.candidato-tarjeta', 'Juan Pérez')
      .trigger('dragstart');
    cy.get('.fase-columna[data-fase="Entrevista"]')
      .trigger('drop');

    // Verifica que la tarjeta está en la nueva columna
    cy.get('.fase-columna[data-fase="Entrevista"]')
      .contains('.candidato-tarjeta', 'Juan Pérez')
      .should('exist');

    // Verifica que se hizo la petición al backend
    cy.wait('@actualizaFase').its('request.body').should('include', {
      fase: 'Entrevista'
    });
  });
});