describe('Lista de tarefas', () => {
  it('Deve adicinonar um nova tarefa', () => {
    cy.visit('https://kaiquecovo.github.io/pagina-html-inserir-tabela-teste-e2e/')

    cy.get("#input-item").type("comprar comida")
    cy.get('button[type="submit"]').click()
    cy.get("#lista-itens li").should("contain", "comprar comida")

  })

  it("Não deve adicionar uma tarefa sem nome",() => {
    cy.visit('https://kaiquecovo.github.io/pagina-html-inserir-tabela-teste-e2e/')

    cy.get('button').click()
    //cy.get("li").should("not.exist")
    cy.get('li').should('have.length', 0)
  })
})