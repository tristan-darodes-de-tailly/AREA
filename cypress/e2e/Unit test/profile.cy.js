describe('Profile Page', () => {
  const baseUrl = '/profile';

  beforeEach(() => {
    cy.visit(baseUrl);
  });

  it('should render the Profile page with user information', () => {
    cy.get('.profile-container').should('exist');
    cy.get('h1').contains('User Profile').should('exist');
    cy.get('p').contains('Email:').should('exist');
    cy.get('p').contains('Username:').should('exist');
    cy.get('p').contains('First Name:').should('exist');
    cy.get('p').contains('Last Name:').should('exist');
  });

  it('should enter edit mode when Edit button is clicked', () => {
    cy.get('button').contains('Edit').click();

    cy.get('input[name="email"]').should('exist');
    cy.get('input[name="username"]').should('exist');
    cy.get('input[name="firstname"]').should('have.attr', 'readonly');
    cy.get('input[name="lastname"]').should('have.attr', 'readonly');
    cy.get('input[name="password"]').should('exist').and('have.attr', 'placeholder', 'New password');
  });

  it('should save changes when Save button is clicked', () => {
    cy.get('button').contains('Edit').click();

    cy.get('input[name="email"]').clear().type('newemail@example.com');
    cy.get('button').contains('Save').click();

    cy.get('p').contains('Email: newemail@example.com').should('exist');
  });

  it('should cancel editing when Cancel button is clicked', () => {
    cy.get('button').contains('Edit').click();
    cy.get('input[name="email"]').clear().type('cancelledemail@example.com');
    cy.get('button').contains('Cancel').click();

    cy.get('p').contains('Email: cancelledemail@example.com').should('not.exist');
  });
});