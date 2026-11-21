var app = angular.module('myApp', []);
app.controller('myCtrl', function($scope, $location) {
    // dùng $location để lấy thông tin của url
    var absUrl = $location.absUrl(); //=>"http://example.com/#/some/path?foo=bar&baz=xoxo"
    var url = $location.url() //=> '/some/path?foo=bar&baz=xoxo'
    var path = $location.path() //=> 'some/path'
    var search = $location.search() => '{foo: 'bar', baz: 'xoxo'}'
});
