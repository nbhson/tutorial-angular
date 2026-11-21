// Server tra ve "2024-06-24T09:00:00.000Z" — can thanh Date object
angular.module('app').controller('EventCtrl', function ($scope, $http) {
  $http.get('/api/events').then(function (res) {
    $scope.events = res.data.map(function (ev) {
      return angular.extend({}, ev, {
        // Convert ISO string sang Date
        startsAt: new Date(ev.startsAt),
      });
    });
  });
});
