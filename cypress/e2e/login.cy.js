describe('Login Test', () => {
  it('User berhasil login', () => {
    cy.visit('https://example.cypress.io/commands/actions')

    cy.get('.action-email')
      .type('test@email.com')

    cy.get('.action-form')
      .submit()

    cy.url().should('include', 'actions')
  })
})
