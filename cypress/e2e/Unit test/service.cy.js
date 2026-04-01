describe('Services Page', () => {
    const baseUrl = '/services';

    beforeEach(() => {
      cy.visit(baseUrl);
    });

    it('should render the Services page with header, search input, and footer', () => {
      cy.get('.explore-page').should('exist');
      cy.get('header').should('exist');
      cy.get('input#search.input-field').should('exist').and('have.attr', 'placeholder', 'Search');
      cy.get('footer').should('exist');
    });

    it('should display a list of services', () => {
      cy.get('.services-section').children().should('have.length.greaterThan', 0);
      cy.get('.services-section .service-card').each(($card, index) => {
        cy.wrap($card).find('h3').should('exist');
        cy.wrap($card).find('p').should('exist');
      });
    });

    it('should navigate to the Area page when a service card is clicked', () => {
      cy.get('.services-section .service-card').first().click();
      cy.url().should('include', '/area');
    });

    it('should filter services based on search input', () => {
      cy.get('input#search').type('Service 1');
      cy.get('.services-section .service-card').should('have.length', 1);
      cy.get('.services-section').contains('Service 1').should('exist');
    });
  });