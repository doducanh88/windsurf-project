var app = angular.module("myApp", ["ui.router"]);

app.config([
    "$stateProvider",
    "$urlRouterProvider",
    "$locationProvider",
    function ($stateProvider, $urlRouterProvider, $locationProvider) {
        // Remove '!' from hash prefix
        $locationProvider.hashPrefix("");

        // Default route
        $urlRouterProvider.otherwise("/home");

        // Define states
        $stateProvider
            .state("home", {
                url: "/home",
                templateUrl: "home/home.html",
            })
            .state("business", {
                url: "/business",
                templateUrl: "business/business.html",
            })
            .state("agent", {
                url: "/agent",
                templateUrl: "agent/agent.html",
            })
            .state("province", {
                url: "/province",
                templateUrl: "province/province.html",
            })
            .state("admin", {
                url: "/admin",
                templateUrl: "admin/admin.html",
            });
    },
]);

app.controller("MainController", [
    "$scope",
    "$state",
    function ($scope, $state) {
        // Check active state for navbar
        $scope.isActive = function (stateName) {
            return $state.includes(stateName);
        };

        // Current time using moment.js
        $scope.currentTime = moment().format("HH:mm:ss DD/MM/YYYY");

        // Update time every second
        setInterval(function () {
            $scope.$apply(function () {
                $scope.currentTime = moment().format("HH:mm:ss DD/MM/YYYY");
            });
        }, 1000);
    },
]);

// Initialize Materialize components after Angular is ready
app.run([
    "$rootScope",
    function ($rootScope) {
        $rootScope.$on("$viewContentLoaded", function () {
            // Initialize sidenav
            var elems = document.querySelectorAll(".sidenav");
            M.Sidenav.init(elems);

            // Initialize other Materialize components if needed
            var dropdowns = document.querySelectorAll(".dropdown-trigger");
            M.Dropdown.init(dropdowns);
        });
    },
]);
