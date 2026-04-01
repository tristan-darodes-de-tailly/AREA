import React from 'react';

describe('Area Page', () => {
    beforeEach(() => {
      cy.visit('/area');
    });

    it('renders the Area page with header, footer, and main sections', () => {
      cy.get('.area-page').should('be.visible');
      cy.get('header').should('be.visible');
      cy.get('footer').should('be.visible');
    });

    it('renders and interacts with the trigger and reaction selectors', () => {
      cy.get('.if-this-block .block-header').should('contain', 'IF THIS');
      cy.get('.then-that-block .block-header').should('contain', 'THEN THAT');

      cy.get('.if-this-block select').should('be.visible').select('Every hour at');
      cy.get('.if-this-block select').should('have.value', 'Every hour at');

      cy.get('.then-that-block select').should('be.visible').select('Receive Email');
      cy.get('.then-that-block select').should('have.value', 'Receive Email');
    });

    it('opens the action and reaction parameter modals, fills and submits forms', () => {
      cy.get('.create-button').click({ force: true });
      cy.get('h2').should('contain', 'Remplir les paramètres de l\'action');

      cy.get('.param-field').each((field, index) => {
        cy.wrap(field).find('input').type(`Value ${index + 1}`);
      });

      cy.get('form').submit();
      cy.get('.modal').should('not.exist');
      cy.get('.then-that-block button').click();
      cy.get('h2').should('contain', 'Remplir les paramètres de la réaction');

      cy.get('.param-field').each((field, index) => {
        cy.wrap(field).find('input').type(`Value ${index + 1}`);
      });

      cy.get('form').submit();
      cy.get('.modal').should('not.exist');
    });

    it('opens and verifies summary modal content', () => {
      cy.get('.create-button').click({ force: true });
      cy.get('.summary-modal').should('be.visible');
      cy.get('.summary-section h3').should('contain', 'Action :').and('contain', 'Réaction :');

      cy.get('.summary-modal button').contains("Confirmer et créer l'Area").click();
      cy.get('.summary-modal').should('not.exist');
    });
  });