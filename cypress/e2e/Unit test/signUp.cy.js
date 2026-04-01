import React from 'react';

describe('SignUp Page', () => {
    beforeEach(() => {
      cy.visit('/signup');
    });

    it('renders the Sign Up page', () => {
      cy.get('.signup-header').should('contain', 'Sign up');
    });

    it('renders all input fields and allows data entry', () => {
      cy.get('#username-signup').should('be.visible').type('TestUser');
      cy.get('#username-signup').should('have.value', 'TestUser');

      cy.get('#email-signup').should('be.visible').type('test@example.com');
      cy.get('#email-signup').should('have.value', 'test@example.com');

      cy.get('#password-signup').should('be.visible').type('ExamplePassword@');
      cy.get('#password-signup').should('have.value', 'ExamplePassword@');

      cy.get('#lastname-signup').should('be.visible').type('Doe');
      cy.get('#lastname-signup').should('have.value', 'Doe');

      cy.get('#firstname-signup').should('be.visible').type('John');
      cy.get('#firstname-signup').should('have.value', 'John');
    });

    it('allows form submission', () => {
      cy.get('#username-signup').type('TestUser');
      cy.get('#email-signup').type('test@example.com');
      cy.get('#password-signup').type('ExamplePassword@');
      cy.get('#lastname-signup').type('Doe');
      cy.get('#firstname-signup').type('John');

      // Submit the form
      cy.get('.signup-button').click();
      // Add assertions here to verify the expected behavior upon form submission, such as:
      // - Redirecting to another page
      // - Showing a success message
      // - Mocking an API response if needed
    });

    // it('has an OAuth button for Google sign-up', () => {
    //   cy.get('.google-button').should('be.visible').and('contain', 'Continue with Google');
    // });

    it('has a link to log in if the user already has an account', () => {
      cy.get('.login-prompt').should('contain', 'Already have an account?');
      cy.get('.login-prompt').contains('Log in').click();
    //   cy.url().should('eq', `${Cypress.config().baseUrl}/login`);
    });
  });