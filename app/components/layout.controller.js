angular.module("myApp")
.controller("LayoutController", function($scope) {

    $scope.isSidebarOpen = false;

    $scope.toggleSidebar = function() {
        $scope.isSidebarOpen = !$scope.isSidebarOpen;
    };

});