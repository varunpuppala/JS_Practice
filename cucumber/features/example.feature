Feature: Google Search

    @mytest
    Scenario: sample api test
    When I send a GET request to 'https://jsonplaceholder.typicode.com/users/1'
    Then the response status should be 200
    And the response should contain "Leanne Graham"