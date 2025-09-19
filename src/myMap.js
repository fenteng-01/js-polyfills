Array.prototype.myMap = function (callback, thisArg) {
    'use strict'; // 👈 加这一行，保证 null/undefined 不会被自动转成全局对象
    if (this == null) throw new TypeError('Array.prototype.map called on null or undefined');
    if (typeof callback !== 'function') throw new TypeError(callback + ' is not a function');

    const O = Object(this);
    const len = O.length >>> 0;
    const A = new Array(len);

    for (let k = 0; k < len; k++) {
        if (k in O) {
            A[k] = callback.call(thisArg, O[k], k, O);
        }
    }
    return A;
};
