---
id: RES-T-246
tipo_documento: avaliacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-13
atualizado_em: 2026-10-13
tarefa_id: T-246
gerado_por: agente-cientifico
---

# RES-T-246 — `compute_ap_fast_v3` (carater sextico em Z[w]) devolve o `a_p` igual a forca bruta nos 1609 primos e em todos os 4783 primos `p = 1 mod 3` ate 10^5, incluindo p=13 e p=181

## 0. Estado e rigor

- **Estado de execucao: `passou`** (criterio de morte pre-registrado nao disparou). `passou` nao significa teorema provado.
- **Rigor: R2** (verificacao exaustiva contra dois oraculos de forca bruta na faixa; **sem prova formal**: a formula e uma
  citacao relatada de memoria, ver §2). Nada vale fora de `13 <= p <= 10^5`.
- Pre-registro: o objetivo, o criterio de morte e a convencao de calibracao estao em `bundle/instrucoes.md`, congelado
  antes da primeira contagem (digest do build: `totalBytes = 559008`, saida de `montar-contexto.js build`).
- Autoria: a pergunta (OP-899, T-239) e do Guilherme; aqui estao a implementacao e o teste.

## 1. Criterio usado

Terceira abordagem, diferente das duas do criterio de morte (torcao quadratica; Hasse+expoente): nenhuma delas e usada.
Nao ha teste `[N]P=O` nem lista de candidatos: o `a_p` e **uma** expressao em `pi`, o primo primario de `Z[w]` com norma `p`,
e o simbolo sextico `u = (4D)^((p-1)/6) mod pi`, `D = 7`. Passos (arquivo `outbox/codigo/compute-ap-v3.cpp`):

1. `r` com `r^2+r+1 = 0 mod p` (`r = g^((p-1)/3)`, `g` nao-cubo; laco curto);
2. `pi` de norma `p` por reducao de Gauss do reticulo `{x+y w : x+y r = 0 mod p}`;
3. associado primario (`x = 2`, `y = 0 mod 3`);
4. `chi = (4D)^((p-1)/6) mod p`; `u` = a unica unidade `{±1, ±w, ±w^2}` cuja imagem em `F_p` (`w -> -x/y`) e `chi`;
5. `a_p = -Tr(conj(u) * pi)`, `Tr(x+y w) = 2x - y`.

## 2. O que sustenta e o que nao

- **Formula (Ireland-Rosen, cap. 18, `N_p = p+1 + conj(u) pi + u conj(pi)`): relatada de memoria, nao relida nesta sessao
  (sem acesso a fonte externa; marcador: NAO LIDO).** A convencao exata (`u` ou `conj(u)`; sinal) foi **calibrada** em
  `p <= 1000` (79 primos): `outbox/tabelas/calibracao.txt`, gerado por `teste-ap-v3 1000 calibra`; so a variante 1
  acerta 79 de 79 (as outras 22, 0, 0). A calibracao nao toca os outros 4704 primos do teste (4783 - 79, aritmetica de shell).
- Portanto o que esta provado e **computacional**, nao formal. Uma demonstracao completa pediria o teorema de
  Gauss/Jacobi sobre o simbolo sextico; isso fica como lacuna declarada, nao como fato.

## 3. Resultados (comando: `g++ -O2 -std=c++17 teste-ap-v3.cpp` e `teste 100000`; saida: `outbox/tabelas/teste-100000.txt`)

| quantidade | valor |
|---|---|
| ground truth `pi(10^6)` | 78498 (esperado 78498) OK |
| primos `p = 1 mod 3`, `13 <= p <= 10^5` | 4783 |
| divergencias v3 x forca bruta (tabela de quadrados), 4783 primos | **0** |
| os dois oraculos (tabela x Euler) discordam | 0 |
| alvo da tarefa: `p = 1 mod 3`, `13 <= p < 30000` | 1609 primos, **0 divergencias** |
| p=13 | v3 = 7, forca bruta = 7 |
| p=181 | v3 = -26, forca bruta = -26 |
| tempo `v3` por chamada | 2,295e-06 s (soma 0.010975 s sobre 4783; relogio de parede; maquina com outras sessoes, cpu/parede nao medido: numero informativo) |

Sem forca bruta por `p` dentro da funcao: `grep -n "for (\|for(\|while" outbox/codigo/compute-ap-v3.cpp` mostra
5 lacos (powmod; busca de nao-cubo ate o primeiro `g` com `g^((p-1)/3) != 1`; reducao de Gauss `< 200`; 6 unidades; 6 unidades).
Nenhum percorre `x` em `[0,p)`. O laco do nao-cubo e sublinear mas **nao tem cota provada aqui**.

## 4. Limites e o que ficou fora

- Os oraculos sao contagem de pontos pelo mesmo `D = 7`; concordam entre si (0 discordancias), mas a independencia do
  oraculo em relacao a v3 e total so por serem metodos distintos (nenhum codigo compartilhado alem de `powmod`).
- Nao foi medido alem de 10^5 (a forca bruta custa ~78 s ate la). Nao integra no `m2_ec_fast`; T-245 segue com a v2.
- `D` fixo em 7 (`T246_D`); outros `D` nao testados.
- Anomalia: nenhuma observada (0 divergencias; sem p com ambiguidade, pois o `u` e unico por construcao).

## 5. Transferencia

**Sim.** Estrutura: trocar "descobrir a ordem do grupo testando pontos" por "ler a ordem no carater do primo de
`Z[w]`". Frentes candidatas: qualquer curva `y^2=x^3+D` (e `y^2=x^3+Dx` com `Z[i]`) em `m2_ec_*`; custo de testar: baixo
(minutos, compilar com `-DT246_D=...`). Risco: o sinal/conjugacao depende de `D` e do tipo de CM; a analogia nao
dispensa nova calibracao.

## 6. Comandos

`g++ -O2 -std=c++17 -o teste outbox/codigo/teste-ap-v3.cpp` ; `./teste 1000 calibra` ; `./teste 100000`
(compilador: g++ 15.2.0 MinGW-W64, `x86_64-ucrt-posix-seh`). `sha256` (bytes brutos): `compute-ap-v3.cpp` e9426b30c7...,
`teste-ap-v3.cpp` 45725bc4a1..., `teste-100000.txt` 4feb579c9b..., `calibracao.txt` fc6827f8d5....
