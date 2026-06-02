var app = angular.module('cafeApp', ['ngRoute']);

app.config(function($routeProvider) {
  $routeProvider
    .when('/', {
      templateUrl: 'home.html'
    })
    .when('/menu', {
      templateUrl: 'menu.html',
      controller: 'MenuController'
    })
    .when('/events', {
        templateUrl: 'events.html',
        controller: 'EventsController'
    })
    .when('/reviews', {
        templateUrl: 'reviews.html',
        controller: 'ReviewsController'
    })
    .when('/contact', {
      templateUrl: 'contact.html',
      controller: 'ContactController'
    })
    .otherwise({
      redirectTo: '/'
    });
});

app.controller('MenuController', function($scope) {
  $scope.menuItems = [
    { name: 'Espresso', price: '$2.50' },
    { name: 'Cappuccino', price: '$3.50' },
    { name: 'Latte', price: '$4.00' },
    { name: 'Croissant', price: '$2.00' },
    { name: 'Muffin', price: '$1.50' }
  ];
});

app.controller('ContactController', function($scope) {
  $scope.contact = {
    phone: '123-456-7890',
    email: 'info@novabrew.com',
    address: '123 Coffee Lane, Mocha City'
  };
});

app.controller('EventsController', function($scope) {
    $scope.events = [
      { title: 'Live Music Night', date: 'April 25, 2025', description: 'Join us for live acoustic performances.' },
      { title: 'Latte Art Workshop', date: 'May 5, 2025', description: 'Learn to create stunning latte art!' },
      { title: 'Poetry Slam', date: 'May 15, 2025', description: 'Share your poems with a cozy crowd.' }
    ];
  });
  
  app.controller('ReviewsController', function($scope) {
    $scope.reviews = [
      { name: 'Alice', rating: 5, comment: 'Best coffee in town and a super cozy vibe!' },
      { name: 'John', rating: 4, comment: 'Great atmosphere and friendly staff.' },
      { name: 'Sara', rating: 5, comment: 'Love the pastries! Highly recommend the croissant.' }
    ];
  });
  
app.run(function($rootScope, $location) {
  $rootScope.location = $location;
});