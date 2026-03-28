describe('Funcionalidade: Contato', () => {
  beforeEach (() => {
    cy.visit('index.html')
  })

  it('Deve preencher formulário de contato com sucesso', () => {
    //Aqui vai ser implementado o primeiro teste
    
    cy.get('[name="name"]').type('Jéssica Farias')
    cy.get('[name="email"]').type('jess@gmail.com')
    cy.get('[name="subject"]').select('Suporte Técnico')
    cy.get('[name="message"]').type('Teste mensagem')
    cy.get('#btn-submit').click()

    //Resultado Esperado
    cy.contains('Contato enviado com sucesso!').should('exist')

  })
  it('Deve Validar Mensagem de erro ao enviar sem preencher nome', () => {
  
    cy.get('[name="name"]').clear()
    cy.get('[name="email"]').type('jess@gmail.com')
    cy.get('[name="subject"]').select('Suporte Técnico')
    cy.get('[name="message"]').type('Teste mensagem')
    cy.get('#btn-submit').click()
    //resultado esperado
    cy.get('#alert-container').should('contain', 'Por favor, preencha o campo Nome')

  });
  it('Deve Validar Mensagem de erro ao enviar sem preencher email', () => {
    
    cy.get('[name="name"]').type('Jéssica Farias')
    cy.get('[name="email"]').clear()
    cy.get('[name="subject"]').select('Suporte Técnico')
    cy.get('[name="message"]').type('Teste mensagem')
    cy.get('#btn-submit').click()
    //resultado esperado
    cy.get('#alert-container').should('contain', 'Por favor, preencha o campo E-mail')

  });
  it('Deve Validar Mensagem de erro ao enviar sem selecionar o assunto', () => {
    
    cy.get('[name="name"]').type('Jéssica Farias')
    cy.get('[name="email"]').type('jess@gmail.com')
    //cy.get('[name="subject"]').select('Suporte Técnico')
    cy.get('[name="message"]').type('Teste mensagem')
    cy.get('#btn-submit').click()
    //resultado esperado
    cy.get('#alert-container').should('contain', 'Por favor, selecione o Assunto')

  });
  it('Deve Validar Mensagem de erro ao enviar sem preencher a mensagem', () => {
   
    cy.get('[name="name"]').type('Jéssica Farias')
    cy.get('[name="email"]').type('jess@gmail.com')
    cy.get('[name="subject"]').select('Suporte Técnico')
    //cy.get('[name="message"]').type('Teste mensagem')
    cy.get('#btn-submit').click()
    //resultado esperado
    cy.get('#alert-container').should('contain', 'Por favor, escreva sua Mensagem')

  });
})