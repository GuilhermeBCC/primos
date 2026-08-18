/**
 * Prova Computacional 1.1: O Cristal Primorial (P6)
 * Validação do tamanho físico e das simetrias matemáticas do Molde Mestre.
 */

function gcd(a, b) {
    while (b !== 0) {
        let temp = b;
        b = a % b;
        a = temp;
    }
    return a;
}

function runProof() {
    console.log("=== INICIANDO PROVA 1.1: O CRISTAL PRIMORIAL P6 ===");
    const P6 = 2 * 3 * 5 * 7 * 11 * 13; // 30030
    console.log(`Construindo espaço para Primorial P6 = ${P6}`);

    const spokes = [];

    // Gerar os candidatos copiando a matemática real (resíduos coprimos)
    for (let i = 1; i < P6; i++) {
        if (gcd(i, P6) === 1) {
            spokes.push(i);
        }
    }

    const totalBits = spokes.length;
    const totalBytes = totalBits / 8;

    console.log(`\n[+] Verificação de Tamanho da Memória:`);
    console.log(` - Candidatos Sobreviventes (Bits na Janela): ${totalBits}`);
    console.log(` - Tamanho físico ideal da fita: ${totalBytes} Bytes`);
    
    if (totalBits === 5760 && totalBytes === 720) {
        console.log(` [SUCESSO] O Cristal possui exatamente 5760 bits / 720 Bytes.`);
    } else {
        console.log(` [FALHA] Tamanho inesperado.`);
    }

    console.log(`\n[+] Verificação de Simetria Espelhada (X e P - X):`);
    let symmetryPerfect = true;
    for (let i = 0; i < totalBits / 2; i++) {
        const left = spokes[i];
        const right = spokes[totalBits - 1 - i];
        if (left + right !== P6) {
            symmetryPerfect = false;
            console.log(`Erro de simetria nos índices ${i} e ${totalBits - 1 - i}`);
            break;
        }
    }

    if (symmetryPerfect) {
        console.log(` [SUCESSO] Geometria validada. A Roda é um palíndromo numérico perfeito.`);
        console.log(` - Exemplo Espelho 1: ${spokes[0]} + ${spokes[totalBits - 1]} = ${spokes[0] + spokes[totalBits - 1]}`);
        console.log(` - Exemplo Espelho 2: ${spokes[1]} + ${spokes[totalBits - 2]} = ${spokes[1] + spokes[totalBits - 2]}`);
        console.log(` - Exemplo Centro:    ${spokes[2879]} + ${spokes[2880]} = ${spokes[2879] + spokes[2880]}`);
    }

    console.log("\n=== PROVA CONCLUIDA COM SUCESSO ===");
}

runProof();
