// app.js
angular.module('app', []).controller('ProfileCtrl', function ($scope, $http) {
  $scope.profile = {};

  $http.get('/api/profile').then(function (res) {
    $scope.profile = res.data;
    // Luu ban goc de so sanh sau nay
    $scope.original = angular.copy(res.data);
  });

  // Form co thay doi khong? — so sanh SAU hai object
  $scope.hasChanges = function () {
    return !angular.equals($scope.profile, $scope.original);
  };
});
