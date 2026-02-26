angular.module("myApp")
.controller("DashboardController", function($scope, UserService) {

    $scope.users = [];

    $scope.loadUsers = function() {
        UserService.getUsers()
            .then(function(response) {
                $scope.users = response.data;
            })
            .catch(function(error) {
                console.log("API Error:", error);
            });
    };

});