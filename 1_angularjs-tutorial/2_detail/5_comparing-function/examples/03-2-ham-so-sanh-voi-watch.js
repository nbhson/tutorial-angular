$scope.$watch('profile', function (newVal, oldVal) {
  if (newVal && oldVal && !angular.equals(newVal, oldVal)) {
    console.log('Profile da thay doi');
  }
}, true); // true = deep watch
