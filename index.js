// 1. Criação das variáveis
let nomeHeroi = "Aragorn"; // Você pode alterar o nome aqui
let xpHeroi = 7200;        // Você pode alterar a quantidade de XP aqui
let nivel;

// 2. Estrutura de decisão para definir o nível com base no XP
if (xpHeroi < 1000) {
    nivel = "Ferro";
} else if (xpHeroi >= 1001 && xpHeroi <= 2000) {
    nivel = "Bronze";
} else if (xpHeroi >= 2001 && xpHeroi <= 5000) {
    nivel = "Prata";
} else if (xpHeroi >= 5001 && xpHeroi <= 7000) {
    nivel = "Ouro";
} else if (xpHeroi >= 7001 && xpHeroi <= 8000) {
    nivel = "Platina";
} else if (xpHeroi >= 8001 && xpHeroi <= 9000) {
    nivel = "Ascendente";
} else if (xpHeroi >= 9001 && xpHeroi <= 10000) {
    nivel = "Imortal";
} else if (xpHeroi >= 10001) {
    nivel = "Radiante";
} else {
    // Caso caia em um número não especificado (ex: exatamente 1000), definimos um padrão
    nivel = "Indefinido (Verifique o XP)"; 
}

// 3. Saída da mensagem final
console.log(`O Herói de nome ${nomeHeroi} está no nível de ${nivel}`);