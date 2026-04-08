let sommaDispari = 0;
let conteggio = 0;

for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        console.log(i);
    } else {
        sommaDispari = sommaDispari + i;
        conteggio++;
    }
}



console.log(`sommaDispari = ${sommaDispari}`);
console.log(`conteggio = ${conteggio}`);
console.log(`risultato media = ${sommaDispari / conteggio}`);