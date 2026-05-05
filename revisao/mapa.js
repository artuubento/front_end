const frutas = new Map();

frutas.set("maçã", 5);
frutas.set("banana", 7);
frutas.set("laranja", 10);

console.log("o preço da banana é :" + frutas.get("banana"));

const legumes = new Map([
    ["batata, 6"],
    ["cenoura, 4"],
    ["abobrinha, 8"],
])

console.log (`o preço do quilo da abobrinha é: ${legumes.get("abobrinha")}`);
