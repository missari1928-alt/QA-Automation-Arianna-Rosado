describe('Ejercicio 1: Automatización E2E - SauceDemo', () => {
  it('Debe completar el flujo de compra exitosamente', () => {
    // 1. Visitar la página
    cy.visit('https://www.saucedemo.com/');

    // 2. Login
    cy.get('[data-test="username"]').type('standard_user');
    cy.get('[data-test="password"]').type('secret_sauce');
    cy.get('[data-test="login-button"]').click();

    // 3. Agregar dos productos al carrito
    cy.get('.inventory_item').eq(0).find('button').click();
    cy.get('.inventory_item').eq(1).find('button').click();

    // 4. Ir al carrito
    cy.get('.shopping_cart_link').click();
    cy.get('[data-test="checkout"]').click();

    // 5. Formulario de compra
    cy.get('[data-test="firstName"]').type('Paulette');
    cy.get('[data-test="lastName"]').type('QA');
    cy.get('[data-test="postalCode"]').type('090101');
    cy.get('[data-test="continue"]').click();

    // 6. Finalizar y validar
    cy.get('[data-test="finish"]').click();
    cy.get('.complete-header').should('contain', 'THANK YOU FOR YOUR ORDER');
  });
});