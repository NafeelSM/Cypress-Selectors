Feature: login functionality

  Scenario: Successful login
    Given I open the Sauce Demo login page
    When I login as the Standard user with valid password
    Then I should see the Inventory board

  Scenario: Login failure
    Given I open the Sauce Demo login page
    When I login with invalid username & password
    Then I should see an error message