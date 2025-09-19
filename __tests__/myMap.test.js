// __tests__/myMap.test.js
require('../src/myMap'); // 确保原型方法已挂载

describe('Array.prototype.myMap', () => {
  test('1) 基本功能：对每个元素做映射', () => {
    const result = [1, 2, 3].myMap(x => x * 2);
    expect(result).toEqual([2, 4, 6]);
  });

  test('2) 空数组：返回空数组', () => {
    const result = [].myMap(x => x * 2);
    expect(result).toEqual([]);
    expect(result.length).toBe(0);
  });

  test('3) 稀疏数组：保留空洞，且不调用空洞的回调', () => {
    const cb = jest.fn(x => x);
    const arr = [1, , 3]; // 索引1是空洞
    const res = arr.myMap(cb);

    expect(res.length).toBe(3);
    expect(1 in res).toBe(false);       // 依然是空洞
    expect(cb).toHaveBeenCalledTimes(2); // 只对索引0和2调用
    expect(cb.mock.calls.map(c => c[1])).toEqual([0, 2]); // 被调用的索引
  });

  test('4) thisArg：回调内 this 绑定生效', () => {
    function plus(v) { return v + this.inc; }
    const res = [1, 2].myMap(plus, { inc: 10 });
    expect(res).toEqual([11, 12]);
  });

  test('5) 类数组对象：支持 {0..length-1} + length', () => {
    const like = { 0: 'a', 2: 'c', length: 3 }; // 索引1缺失=空洞
    const res = Array.prototype.myMap.call(like, s => s.toUpperCase());
    expect(res.length).toBe(3);
    expect(res[0]).toBe('A');
    expect(1 in res).toBe(false); // 中间空洞保留
    expect(res[2]).toBe('C');
  });

  test('6) callback 不是函数：抛 TypeError', () => {
    expect(() => [1].myMap(null)).toThrow(TypeError);
    expect(() => [1].myMap(123)).toThrow(TypeError);
  });

  test('7) 在 null 上调用：抛 TypeError', () => {
    expect(() => Array.prototype.myMap.call(null, x => x)).toThrow(TypeError);
  });

  test('8) 在 undefined 上调用：抛 TypeError', () => {
    expect(() => Array.prototype.myMap.call(undefined, x => x)).toThrow(TypeError);
  });

  test('9) 不应修改原数组（非就地操作）', () => {
    const arr = [1, 2, 3];
    const copy = arr.slice();
    const res = arr.myMap(x => x * 10);
    expect(arr).toEqual(copy);       // 原数组不变
    expect(res).toEqual([10, 20, 30]);
  });

  test('10) 长度快照：遍历次数基于初始 length（回调内 push 不影响本轮）', () => {
    const arr = [1, 2, 3];
    const res = arr.myMap((x, i) => {
      if (i === 0) arr.push(4); // 尝试在迭代中扩展
      return x * 2;
    });
    expect(res).toEqual([2, 4, 6]); // 只处理最初的 3 个元素
    expect(arr.length).toBe(4);     // 原数组确实被 push 了，但 map 没“跟进”新元素
  });
});
