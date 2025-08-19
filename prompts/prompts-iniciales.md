### Prompt 1
> quiero hacer pruebas Pruebas E2E con cypres, que debo hacer? debo crear alguna fichero primero? como debe ser la configuracion inicial y como se utiliza

**Respuesta:**
Para comenzar con pruebas E2E usando Cypress, ya tienes parte de la configuración inicial en tu workspace (`cypress.config.js` y la carpeta `cypress/e2e`). Solo necesitas asegurarte de que Cypress esté instalado y crear/editar archivos de prueba según tu necesidad.

**Pasos:**
1. Instala Cypress:  
   `npm install --save-dev cypress`
2. Crea un archivo de prueba básico en `cypress/e2e/hello.cy.js`:
   ```javascript
   describe('Hello World Test', () => {
     it('should display the welcome message', () => {
       cy.visit('/');
       cy.contains('Bienvenido');
     });
   });
   ```
3. Ejecuta Cypress:  
   `npx cypress open`  
   o  
   `npx cypress run`

---

### Prompt 2
> Eres experto en  pruebas E2E usando Cypress.
Necesito que me expliques como debe ser la configuracion inicial en mi proyecto.
como debe ser la configuracion inicial y como se utiliza

**Respuesta:**
Para configurar Cypress en tu proyecto y comenzar con pruebas E2E, sigue estos pasos:

1. Instala Cypress en tu proyecto:  
   `npm install --save-dev cypress`
2. (Opcional) Agrega un test de ejemplo en `cypress/e2e/hello.cy.js`:
   ```javascript
   describe('Hello World Test', () => {
     it('should display the welcome message', () => {
       cy.visit('/');
       cy.contains('Bienvenido');
     });
   });
   ```
3. Para abrir la interfaz de Cypress y ejecutar tus pruebas:  
   `npx cypress open`
4. Para ejecutar las pruebas en modo headless:  
   `npx cypress run`

---

### Prompt 3
> Debes crear pruebas E2E para verificar los siguientes escenarios:

**Respuesta:**
Aquí tienes ejemplos de pruebas E2E con Cypress para los escenarios más comunes. Puedes agregar estos ejemplos en un archivo dentro de `cypress/e2e/` (por ejemplo, `escenarios.cy.js`):

```javascript
describe('Escenarios principales de la aplicación', () => {
  it('Carga la página principal y muestra el mensaje de bienvenida', () => {
    cy.visit('/');
    cy.contains('Bienvenido');
  });

  it('Permite iniciar sesión con credenciales válidas', () => {
    cy.visit('/login');
    cy.get('input[name="usuario"]').type('usuarioDemo');
    cy.get('input[name="password"]').type('contraseñaDemo');
    cy.get('button[type="submit"]').click();
    cy.contains('Inicio exitoso');
  });

  it('Muestra error al iniciar sesión con credenciales inválidas', () => {
    cy.visit('/login');
    cy.get('input[name="usuario"]').type('usuarioIncorrecto');
    cy.get('input[name="password"]').type('contraseñaIncorrecta');
    cy.get('button[type="submit"]').click();
    cy.contains('Credenciales incorrectas');
  });

  it('Permite cerrar sesión correctamente', () => {
    cy.visit('/');
    cy.get('button#logout').click();
    cy.contains('Sesión cerrada');
  });
});
```

---

### Prompt 4
> Crear Pruebas E2E para la Interfaz "position":

Debes crear pruebas E2E para verificar los siguientes escenarios:
Carga de la Página de Position:
Verifica que el título de la posición se muestra correctamente.
Verifica que se muestran las columnas correspondientes a cada fase del proceso de contratación.
Verifica que las tarjetas de los candidatos se muestran en la columna correcta según su fase actual.
Cambio de Fase de un Candidato:
Simula el arrastre de una tarjeta de candidato de una columna a otra.
Verifica que la tarjeta del candidato se mueve a la nueva columna.
Verifica que la fase del candidato se actualiza correctamente en el backend mediante el endpoint PUT /candidate/:id.

**Respuesta:**
```javascript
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
    cy.intercept('PUT', '/candidate/*').as('actualizaFase');
    cy.get('.fase-columna[data-fase="Aplicación"]')
      .contains('.candidato-tarjeta', 'Juan Pérez')
      .trigger('dragstart');
    cy.get('.fase-columna[data-fase="Entrevista"]')
      .trigger('drop');

    cy.get('.fase-columna[data-fase="Entrevista"]')
      .contains('.candidato-tarjeta', 'Juan Pérez')
      .should('exist');

    cy.wait('@actualizaFase').its('request.body').should('include', {
      fase: 'Entrevista'
    });
  });
});
```