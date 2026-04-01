import React from 'react';

describe('Login Component', () => {
  beforeEach(() => {
    cy.visit('/login');
  });

  it('should render the login form', () => {
    cy.get('.login-header').contains('Log in');
    cy.get('input[type="email"]').should('exist');
    cy.get('input[type="password"]').should('exist');
    cy.get('button').contains('Log in').should('exist');
  });

  it('should allow a user to log in with valid credentials', () => {
    cy.intercept('POST', 'http://localhost:8080/accounts/login', {
      statusCode: 200,
      body: { access_token: 'mock_access_token' },
    }).as('loginRequest');

    cy.get('input[type="email"]').type('epitecharea1234@gmail.com'); // Enter email
    cy.get('input[type="password"]').type('Area_1234'); // Enter password
    cy.get('button').contains('Log in').click({ force: true }); // Click login button

    cy.wait('@loginRequest');
    cy.url().should('include', '/explore');
  });

  it('should show a notification for invalid credentials', () => {
    cy.intercept('POST', 'http://localhost:8080/accounts/login', {
      statusCode: 401,
      body: { message: 'Invalid credentials' }, // Mock invalid login response
    }).as('loginRequest');

    cy.get('input[type="email"]').type('youremail@gmail.com'); // Enter email
    cy.get('input[type="password"]').type('WrongPassword'); // Enter wrong password
    cy.get('button').contains('Log in').click(); // Click login button
  });
});