// Cac ham convert/utility cua AngularJS 1.x
angular.lowercase('Học Angular'); // "học angular" (deprecated tu 1.5)
angular.uppercase('angular');     // "ANGULAR" (deprecated tu 1.5)

// Cac ham kiem tra kieu (is* — van con dung pho bien)
angular.isArray([1, 2]);      // true
angular.isString('abc');      // true
angular.isNumber(42);         // true
angular.isDate(new Date());   // true
angular.isFunction(function () {}); // true
angular.isDefined(x);         // khac undefined
angular.isUndefined(x);       // la undefined
angular.isObject({});         // object hoac function
