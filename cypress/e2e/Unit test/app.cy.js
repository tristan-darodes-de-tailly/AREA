import React from 'react';

describe('App Routing', () => {
  const baseUrl = 'http://localhost:3000';

  it('should render the Home page at "/"', () => {
    cy.visit(baseUrl + '/');
    cy.get('h1').contains('Home').should('exist');
  });

  it('should render the Login page at "/login"', () => {
    cy.visit(baseUrl + '/login');
    cy.get('.login-container').should('exist');
  });

  it('should render the Sign Up page at "/signup"', () => {
    cy.visit(baseUrl + '/signup');
    cy.get('.signup-container').should('exist');
  });

  it('should render the Explore page at "/explore"', () => {
    cy.visit(baseUrl + '/explore');
    cy.get('.explore-page').should('exist');
  });

  it('should render the Profile page at "/profile"', () => {
    cy.visit(baseUrl + '/profile');
    cy.get('.profile-container').should('exist');
  });

  it('should render the Services page at "/services"', () => {
    cy.visit(baseUrl + '/services');
    cy.get('.services-container').should('exist');
  });

  it('should render the Connect page at "/connect"', () => {
    cy.visit(baseUrl + '/connect');
    cy.get('.connect-page').should('exist');
  });

  it('should render the Area page at "/area"', () => {
    cy.visit(baseUrl + '/area');
    cy.get('.area-page').should('exist'); // Replace with a unique element from the Area page
  });

  it('should render the My Area page at "/my-area"', () => {
    cy.visit(baseUrl + '/my-area');
    cy.get('.my-area-page').should('exist'); // Replace with a unique element from the My Area page
  });

  it('should render the Download APK page at "/client.apk"', () => {
    cy.visit(baseUrl + '/client.apk');
    cy.get('.download-page').should('exist'); // Replace with a unique element from the Download APK page
  });
});
