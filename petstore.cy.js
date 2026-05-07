describe('Ejercicio 2: Pruebas de API - PetStore', () => {
  // Generamos un ID único para no chocar con otros candidatos
  const petId = Math.floor(Math.random() * 999999);

  it('Debe realizar el ciclo completo de una mascota (CRUD)', () => {
    
    // 1. Añadir una mascota a la tienda
    cy.request('POST', 'https://petstore.swagger.io/v2/pet', {
      id: petId,
      name: 'Firulais Automation',
      status: 'available'
    }).then((response) => {
      expect(response.status).to.eq(200);
      expect(response.body.name).to.eq('Firulais Automation');

      // 2. Consultar la mascota por ID
      cy.request('GET', `https://petstore.swagger.io/v2/pet/${petId}`)
        .then((res) => {
          expect(res.status).to.eq(200);
          expect(res.body.id).to.eq(petId);
        });

      // 3. Actualizar el nombre y estatus a "sold"
      cy.request('PUT', 'https://petstore.swagger.io/v2/pet', {
        id: petId,
        name: 'Firulais Sold',
        status: 'sold'
      }).then((res) => {
        expect(res.status).to.eq(200);
      });

      // 4. Consultar por estatus "sold" y verificar que exista
      cy.request('GET', 'https://petstore.swagger.io/v2/pet/findByStatus?status=sold')
        .then((res) => {
          expect(res.status).to.eq(200);
          const lista = res.body;
          const mascotaEncontrada = lista.find(p => p.id === petId);
          expect(mascotaEncontrada.status).to.eq('sold');
        });
    });
  });
});