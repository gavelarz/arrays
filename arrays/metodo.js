let times = ["Flamengo", "Palmeiras", "São Paulo"];
times.push("Corinthians");           // Adiciona no final
times.unshift("Grêmio");             // Adiciona no início
times.pop();                         // Remove o último
let posicao = times.indexOf("Palmeiras"); // Encontra posição
times.reverse();                     // Inverte ordem

console.log(times);     // ["São Paulo", "Palmeiras", "Flamengo", "Grêmio"]
console.log(posicao);   // 2 (posição antes do reverse)
