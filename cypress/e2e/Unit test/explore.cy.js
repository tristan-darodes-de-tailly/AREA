import React from 'react';

describe('Explore Page', () => {
    beforeEach(() => {
      cy.visit('/explore');
    });

    it('renders the explore page with header, banner, search, and footer', () => {
      cy.get('.explore-page').should('be.visible');
    });

    it('renders the search input field', () => {
      cy.get('#search').should('be.visible').and('have.attr', 'placeholder', 'Explore');
    });

    it('filters and displays service cards based on search input', () => {
      cy.get('#search').type('Timer');
      cy.get('.services-section').within(() => {
        cy.get('.service-card').should('exist').and('have.length.greaterThan', 0);
        cy.get('.service-card').first().within(() => {
          cy.get('.title').should('contain', 'Each Hour At');
        });
      });
    });

    it('navigates to service details on service card click', () => {
      cy.get('.service-card').first().click();
      cy.url().should('include', '/services');
    });
  });