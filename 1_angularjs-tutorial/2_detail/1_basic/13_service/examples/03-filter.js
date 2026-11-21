var app = angular.module('myApp', []);
app.controller('myCtrl', function($scope, $filter) {
    var students = [
      {id: 1, name: 'bob', age: 20, gender: 'male'},
      {id: 2, name: 'Alice', age: 25, gender: 'female'},
      {id: 3, name: 'Emma', age: 18, gender: 'female'},
    $scope.studentsFilterdByGender = $filter.filter(students, {gender: 'female'});
    ];
});
