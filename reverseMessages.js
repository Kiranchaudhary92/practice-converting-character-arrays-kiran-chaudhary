// Task 1: Decode Reversed Messages

let message1 = " !yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let decodedMessage1 = message1.split('').reverse().join('');
console.log(decodedMessage1);

let message2 = "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let decodedMessage2 = message2.split('').reverse().join('');
console.log(decodedMessage2);

let message3 = "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
let decodedMessage3 = message3.split('').reverse().join('');
console.log(decodedMessage3);

let message4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";
let decodedMessage4 = message4.split('').reverse().join('');
console.log(decodedMessage4);

// Task 2: Write and Reverse Your Own Messages

let inspirationMessage1 = "Keep pushing forward, no matter the obstacles!";
let inspirationMessage2 = "Success is the sum of small efforts repeated daily.";
let inspirationMessage3 = "Believe in yourself, you are capable of amazing things!";

// Reverse the messages
let reversedMessage1 = inspirationMessage1.split('').reverse().join('');
let reversedMessage2 = inspirationMessage2.split('').reverse().join('');
let reversedMessage3 = inspirationMessage3.split('').reverse().join('');

// Log the reversed messages
console.log(reversedMessage1); // !selbatso ni redeep ,drawrof gnihsup peeK
console.log(reversedMessage2); // .ylid a detaeper stfore smllahs fo mus eht si sseccuS
console.log(reversedMessage3); // !sgniht dna gnizama fo elbapac era uoy ,flesruoy neevieB
