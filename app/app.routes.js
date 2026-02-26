angular.module("myApp")
.config(function($routeProvider) {

    $routeProvider
        .when("/", {
            templateUrl: "app/pages/dashboard/dashboard.html",
            controller: "DashboardController"
        })
        .otherwise({
            redirectTo: "/"
        });

});