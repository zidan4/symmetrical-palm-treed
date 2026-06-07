
const fruits = new Map( );

fruits.set( 'apple', 1 );
fruits.set( 'banana', 2 );
fruits.set( 'orange', 3 );

console.log( fruits.get( 'apple' ) ); // 1
console.log( fruits.get( 'banana' ) ); // 2
console.log( fruits.get( 'orange' ) ); // 3

console.log( fruits.has( 'apple' ) ); // true
console.log( fruits.has( 'grape' ) ); // false

fruits.delete( 'banana' );
console.log( fruits.has( 'banana' ) ); // false

fruits.clear( );
console.log( fruits.size ); // 0


const letters = new Set( );

letters.add( 'a' );
letters.add( 'b' );
letters.add( 'c' );

console.log( letters.has( 'a' ) ); // true
console.log( letters.has( 'd' ) ); // false

letters.delete( 'b' );
console.log( letters.has( 'b' ) ); // false

letters.clear( );
console.log( letters.size ); // 0


const items = [];
items.push( 'item1' );
items.push( 'item2' );
items.push( 'item3' );

console.log( items[ 0 ] ); // item1
console.log( items[ 1 ] ); // item2
console.log( items[ 2 ] ); // item3

items.splice( 1, 1 );
console.log( items[ 0 ] ); // item1
console.log( items[ 1 ] ); // item3

items.length = 0;
console.log( items.length ); // 0

for ( let x in item ) {
  console.log(item[ x ]); // item1, item3
}