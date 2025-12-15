function greetuser(name,bankname) {
    console.log( `Merry Chrismas ${name} ${bankname}` );
}

greetuser("Alice, FirstBank");

function sum(num1, num2) {
    console.log ( num1 + num2 );
}

console.log( sum(5, 14 ) )

// function convert aud to usd
 function convertusdtoAud(usd,) {
     return ( usd * 1.5 );
 }

    console.log( convertusdtoAud(1000) );


// function expressions
    let showtex = function() {
        console.log("Hello World");
        return "Hello World";
    }
    console.log( showtex());

    // showtext is different from showtext
    let newtext = showtex;

    console.log(newtext);
    let oldtext = showtex;
    console.log( oldtext() );