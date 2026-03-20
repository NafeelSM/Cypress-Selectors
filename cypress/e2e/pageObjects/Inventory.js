class Inventory {
  visit() {
    cy.visit("/");
    cy.wait(5000);
  }

  login(username, password) {
    cy.get("#user-name").type(username);
    cy.get("#password").type(password);
    cy.get("#login-button").click();
    cy.wait(2000);
  }

  // parent - child
  product_list() {
    cy.get(".inventory_list > .inventory_item").should(
      "have.length.greaterThan",
      0,
    );
  }

  // text based
  addProduct(productName) {
    cy.contains(".inventory_item", productName).find("button").click();
  }

  //nth child
  addThirdProduct(index) {
    cy.get(`.inventory_item:nth-child(${index})`).find("button").click();
  }

  verifyCart(count) {
    cy.get(".shopping_cart_badge").should("be.visible").and("have.text", count);
  }

  openCart() {
    cy.get(".shopping_cart_link").click();
    cy.url().should("include", "cart.html");
  }

  verifyAllItems(count) {
    cy.get(".cart_item").should("have.length", count);
  }
}
export default Inventory;
