import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor"; 
import Inventory from "../../e2e/pageObjects/Inventory";

const inventory = new Inventory();
let crd = null;

Before(function () {
  cy.fixture("credentials").then((data) => {
    crd = data;
  });
});

Given ("I am logged into the application", () => {
  inventory.visit();
  inventory.login(crd.username, crd.password);
});

// parent - child
Then ("I should see the product list", () => {
    inventory.product_list();
});

// text based
When ("I add Sauce Labs Backpack to the cart", () => {
    inventory.addProduct("Sauce Labs Backpack");
});

//nth child
When ("I add the 3rd product", () => {
    inventory.addThirdProduct(3);
});

Then ("I should see cart badge count as 2", () => {
    inventory.verifyCart("2")
});

When ("I open the cart page", () => {
    inventory.openCart();
});

Then ("I should see 2 items in the cart", () => {
    inventory.verifyAllItems(2)
});

Then("I should see empty cart", () => {
    cy.get('.cart_item').should('have.length', 0);
});