# Controller

> ng-controller xác định bộ điều khiển ứng dụng. Trong AngularJS, một bộ điều khiển được xác định bởi một hàm xây dựng Javascript và được sử dụng AngularJS scope và cũng là hàm $scope được xác định khi bộ điều khiển đang xác định và nó trả về nối của $scope.firstname và $scope.lastname.

Ví von: controller giống như đầu bếp trong bếp — $scope là khay giao đồ giữa bếp và bàn ăn. Mọi dữ liệu ($scope.firstname, $scope.lastname...) muốn lên tới thực khách (HTML view) đều phải được đặt lên khay này.

> **Tóm gọn 1 câu:** Controller là hàm JavaScript định nghĩa qua `ng-controller`, làm việc với $scope để đưa dữ liệu (như nối `$scope.firstname` + `$scope.lastname`) ra view.
