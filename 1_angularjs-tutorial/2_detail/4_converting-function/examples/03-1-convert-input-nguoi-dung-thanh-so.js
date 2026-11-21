// app.js
angular.module('app', []).controller('CalcCtrl', function ($scope) {
  // Ham convert: bat buoc qua Number() de dam bao la so
  function toNumber(value, fallback) {
    var n = Number(value);
    return isNaN(n) ? (fallback || 0) : n;
  }

  $scope.calcTotal = function () {
    // Convert truoc khi tinh — tranh noi chuoi
    var price = toNumber($scope.price);
    var qty = toNumber($scope.qty);
    $scope.total = price * qty;
    return $scope.total;
  };
});
