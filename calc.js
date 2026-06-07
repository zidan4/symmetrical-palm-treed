let myPromise = new Promise( function( resolve, reject ) {
  let a = 1 + 1;
  if ( a === 2 ) {
    resolve( 'Success' );
  } else {
    reject( 'Failed' );
  }
} );

myPromise.then( function( message ) {
  console.log( 'This is in the then: ' + message );
} ).catch( function( message ) {
  console.log( 'This is in the catch: ' + message );
} );


async function myAsyncFunction( ) {
  try {
    let result = await myPromise;
    console.log( 'This is in the async function: ' + result );
  } catch ( error ) {
    console.log( 'This is in the async function catch: ' + error );
  }
}

myAsyncFunction( );


const myAsyncArrowFunction = async ( ) => {
  try {
    let result = await myPromise;
    console.log( 'This is in the async arrow function: ' + result );
  } catch ( error ) {
    console.log( 'This is in the async arrow function catch: ' + error );
  }
}

myAsyncArrowFunction( );