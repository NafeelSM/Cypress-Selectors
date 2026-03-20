Feature: Inventory functionality

    Scenario: Add products and verify cart
        Given I am logged into the application
        Then I should see the product list
        When I add Sauce Labs Backpack to the cart 
        When I add the 3rd product
        Then I should see cart badge count as 2
        When I open the cart page
        Then I should see 2 items in the cart

    Scenario: Open cart with no items
        Given I am logged into the application
        When I open the cart page
        Then I should see empty cart