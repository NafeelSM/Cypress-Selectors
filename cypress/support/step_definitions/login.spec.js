import { Given, When, Then, Before } from "@badeball/cypress-cucumber-preprocessor"; 
import LoginPage from "../../e2e/pageObjects/LoginPage";

const loginPage = new LoginPage(); 

let crd = null;

Before(() => {
    cy.fixture("credentials").then((data) => {
        crd = data;
    });
});

Given("I open the Sauce Demo login page", () => {
    loginPage.visit();
});

When("I login as the Standard user with valid password", () => {
    loginPage.login(crd.username, crd.password);
});

Then("I should see the Inventory board", () => 
    { loginPage.verifyLogin(); }
);

When("I login with invalid username & password", () =>
    { loginPage.login(crd.invalidUsername, crd.invalidPassword);}
);

Then("I should see an error message", () => 
    { loginPage.invalid_login();}
);

