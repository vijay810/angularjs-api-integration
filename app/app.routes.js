angular.module("myApp")
.config(function($routeProvider, $locationProvider) {
$locationProvider.html5Mode(true);
    $routeProvider
        .when("/", {
            templateUrl: "app/pages/dashboard/dashboard.html",
            controller: "DashboardController"
        })
        .when("/employee", {
            templateUrl: "app/pages/employee/employee.html",
            controller: "EmployeeController"
        })
        .otherwise({
            redirectTo: "/"
        });

});