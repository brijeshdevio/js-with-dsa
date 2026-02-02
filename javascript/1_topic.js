// Set Data type => Set is used to store unique values, and it does NOT store key–value pairs. It can store any value, whether primitive values, object references and functions.

function setFunction() {
  function add(a, b) {
    return a + b;
  }

  const mySet = new Set();
  mySet.add(1);
  mySet.add(2);
  mySet.add(3);
  mySet.add(1); // 1 is already added, so it will not be added again
  mySet.add(); // it will add undefined
  mySet.add(null);
  mySet.add({});
  mySet.add([]);
  mySet.add(function () {});
  mySet.add(add);

  console.log(
    "has function: ",
    mySet.has(function () {}),
  ); // false => it check the value

  console.log("has add: ", mySet.has(add)); // true => it check the reference

  console.log("mySet:", mySet); // Set(8) { 1, 2, 3, undefined, null, {}, [], [Function (anonymous)] }

  mySet.delete(1);
  console.log("delete 1:", mySet); // Set(7) { 2, 3, undefined, null, {}, [], [Function (anonymous)] }

  console.log("has 1:", mySet.has(1)); // false
  console.log("has 2:", mySet.has(2)); // true

  console.log("size:", mySet.size); // 7

  console.log("entries:", mySet.entries()); // Set Iterator { [ 0, 2 ], [ 1, 3 ], [ 2, undefined ], [ 3, null ], [ 4, {} ], [ 5, [] ], [ 6, [Function (anonymous)] ] }

  console.log("values:", mySet.values()); // Set Iterator { 2, 3, undefined, null, {}, [], [Function (anonymous)] }

  console.log("keys:", mySet.keys()); // Set Iterator { 2, 3, undefined, null, {}, [], [Function (anonymous)] }

  mySet.clear(); // it will clear the set
  console.log("clear:", mySet); // Set(0) {}

  const mySet2 = new Set("Hello");
  mySet2.add("_"); // it will add "_"
  console.log(mySet2); // Set(5) { 'H', 'e', 'l', 'o', '_' }
}
// setFunction();

// Map Data type => Map is used to store key–value pairs. It can store any value, whether primitive values, object references and functions.

function mapFunction() {
  const myMap = new Map();
  myMap.set(1, "one");
  myMap.set(2, "two");
  myMap.set(2, 2); // it will update the value
  myMap.set("three", "three");
  myMap.set({}, {});
  myMap.set([], []);
  myMap.set(
    function () {},
    function () {},
  );
  console.log("myMap:", myMap); // Map(1) { 1 => 'one' }

  console.log("has 1:", myMap.has(1)); // true
  console.log("has 2:", myMap.has(2)); // true
  console.log("has 3:", myMap.has(3)); // false

  console.log("get 1:", myMap.get(1)); // 'one'
  console.log("get 2:", myMap.get(2)); // 2
  console.log("get 3:", myMap.get(3)); // undefined

  console.log("delete 1:", myMap.delete(1)); // true
  console.log("delete 2:", myMap.delete(2)); // true
  console.log("delete 3:", myMap.delete(3)); // false

  console.log("has 1:", myMap.has(1)); // false
  console.log("has 2:", myMap.has(2)); // false
  console.log("has 3:", myMap.has(3)); // false

  console.log("clear:", myMap.clear()); // undefined
  console.log("size:", myMap.size); // 0
}
mapFunction();
