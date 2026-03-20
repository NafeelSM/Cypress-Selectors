class LoginPage {
  visit() {
    cy.visit("/");
    cy.wait(5000);
  }

  //login

  login(username, password) {
    cy.get("#user-name").type(username);
    cy.get("#password").type(password);
    cy.get("#login-button").click();
    cy.wait(2000);
  }

  verifyLogin() {
    cy.url().should("include", "/inventory.html");
  }

  //login failure
  invalid_login() {
    cy.get('[data-test="error"]')
      .should("be.visible")
      .and(
        "contain.text",
        "Epic sadface: Username and password do not match any user in this service",
      );
  }
}

export default LoginPage;
