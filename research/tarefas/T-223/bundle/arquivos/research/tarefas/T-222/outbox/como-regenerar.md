---
id: T-222.como-regenerar
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-222
ator: agente-4
criado_em: 2026-10-08
atualizado_em: 2026-10-08
---

# Como regenerar T-222

Ambiente da execucao: Windows 11, Node v26.7.0, g++ do WinLibs (mingw64, POSIX UCRT). Nada
de rede, nada instalado. Todos os comandos a partir de `research/tarefas/T-222/outbox/codigo/`;
`$T` e um diretorio temporario qualquer (binarios e logs), `$B` e
`../../bundle/arquivos/research/tarefas/T-095/outbox` (CSV congelado de T-095, so ground truth).

## 1. Compilar as duas implementacoes C++

```bash
g++ -O2 -std=c++17 -o $T/c4gamma c4gamma.cpp
g++ -O2 -march=native -std=c++17 -o $T/c6direto c6direto.cpp
```

## 2. Listas de n

```bash
node -e "const ip=n=>{if(n<2)return false;for(let d=2;d*d<=n;d++)if(n%d===0)return false;return true};
const P=[],Q=[];for(let n=5;n<=1601;n++)if(n%4===1&&ip(n))P.push(n);
for(let n=9;n<=1001;n++)if(n%4===1&&!ip(n))Q.push(n);
require('fs').writeFileSync('$T/primos.txt',P.join(' '));require('fs').writeFileSync('$T/compostos.txt',Q.join(' '))"
```

120 primos `p = 1 mod 4` em `[5, 1601]`; 170 compostos `q = 1 mod 4` em `[9, 1001]`.

## 3. Contagens C++ (implementacao 2 e c6 direto)

```bash
$T/c4gamma $(cat $T/primos.txt)    > ../tabelas/c4cpp_primos.csv     </dev/null
$T/c4gamma $(cat $T/compostos.txt) > ../tabelas/c4cpp_compostos.csv  </dev/null
$T/c6direto $(node -e "console.log(require('fs').readFileSync('$T/primos.txt','utf8').split(' ').filter(p=>+p<=1009).join(' '))") > ../tabelas/c6direto.csv </dev/null
```

O `c6direto` e o passo caro (contagem global de 6-cliques, cresce como `p^6`); a coluna
`segundos` do CSV traz o tempo de parede de cada primo nesta maquina (informativo, OP-440).

## 4. Implementacao 1 (JS), ground truth, fator 60, ajuste exato, nulo e gate

```bash
node ajuste.js </dev/null      # autoteste do ajustador exato
node executar.js --cpp-primos ../tabelas/c4cpp_primos.csv --cpp-compostos ../tabelas/c4cpp_compostos.csv \
  --c6 ../tabelas/c6direto.csv --t095 $B/dados-contagens.csv --saida ../tabelas </dev/null
```

Escreve em `../tabelas/`: `c4_gamma.csv` (por n: duas implementacoes, `u`, `T5`, `alpha` pelas
duas rotas), `fator60.csv`, `ajuste.csv`, `nulo.csv`, `gate_contagens.csv`, `gate_formas.csv` e
`saida-executar.txt` (a saida integral). O programa aborta antes do ajuste se JS e C++
discordarem ou se qualquer ground truth (G1..G4) falhar.

`node c4gamma.js 97 101 </dev/null` imprime `n,S,c3G,c4G,T5` para n avulsos (JS).
