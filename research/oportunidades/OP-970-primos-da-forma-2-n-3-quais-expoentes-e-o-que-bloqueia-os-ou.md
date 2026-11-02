---
id: OP-970
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: aberta
origem: ideia do dono em chat, 2026-11-02 (tabela n=0..35)
destino: lab
papel_alvo: planejador
criado_em: 2026-11-02
atualizado_em: 2026-11-02
---

# OP-970 — Primos da forma 2^n + 3: quais expoentes, e o que bloqueia os outros

## Oportunidade

**Ideia do Guilherme (2026-11-02):** ao tabelar as potências de 2 (que ele relaciona ao
Triângulo de Pascal, porque a soma da linha n é 2^n) somadas de 3, algumas dão primo. Ele
registrou três observações: (a) certos 2^n + 3 são primos; (b) há expoentes pares e ímpares;
(c) as ocorrências parecem aleatórias.

**Frase falseável:** fora dos bloqueios de congruência por primos pequenos (abaixo), os
expoentes n com 2^n + 3 primo se distribuem como prevê a heurística de densidade, sem
estrutura adicional.

**Conferência feita no registro** (`node research/evidencias/potencias-2-mais-3.js 300`):

- A tabela do dono, n = 0..35, confere inteira: `divergencias com a tabela do dono = []`.
  Primos em n = 1, 2, 3, 4, 6, 7, 12, 15, 16, 18, 28, 30.
- Até n = 300: `n ate 300 com 2^n+3 primo (16): 1, 2, 3, 4, 6, 7, 12, 15, 16, 18, 28, 30, 55, 67, 84, 228`.
  Acima de ~3,3·10²⁴ o teste é Miller–Rabin, ou seja, primo provável, sem certificado.
- **A observação (c) vale só em parte.** Há bloqueios exatos (saída do script):
  - `q=5: ... quando n mod 4 em [1]`: se n ≡ 1 (mod 4), 2^n + 3 termina em 5 e só é primo em
    n = 1, onde vale 5;
  - `q=7: ... quando n mod 3 em [2]`: se n ≡ 2 (mod 3), 7 divide, e só é primo em n = 2, onde
    vale 7;
  - também q=11 (n ≡ 3 mod 10), q=13 (n ≡ 10 mod 12) e q=19 (n ≡ 4 mod 18). Os primos q=17 e
    q=23 nunca dividem.
  - Contagem: `primos por n mod 4: 6 / 1 / 4 / 5 | por n mod 3: 8 / 7 / 1`. O único primo nas
    classes bloqueadas é o caso pequeno (n=1 e n=2).
- (b) confere: `pares=10 impares=6` até n = 300.

## Por que vale

É uma família de primos de forma especial, perto da linha dos primos de Mersenne e de
Fermat, e também do Triângulo de Pascal que o dono usa como ponto de partida. A separação
entre "bloqueado por congruência" e "livre" pode ser testada com uma conta e um script, e
transforma a observação (c) em afirmação com número.

## Custo estimado

Baixo. A conferência até n = 300 levou segundos. Ir além de n ~ 10⁴ exige um teste de
primalidade dedicado (PFGW/LLR, fora do repositório), e um certificado exige ainda mais.

## Critério de morte

Morre como pesquisa própria se a varredura de literatura mostrar que a sequência, os
bloqueios e a heurística de densidade já estão estabelecidos. Nesse caso ela vira só
referência. Morre também como hipótese se a densidade medida dos expoentes livres sair da
faixa da heurística com significância. Isso seria estrutura nova, e mudaria o objeto.

## Busca de duplicata

- **No repositório:** `grep -rlE "2\^n *\+ *3|2\^\{?n\}? *\+ *3|A057732|potências de (base )?2"`
  em `research/` e `fontes-legadas/` (`*.md`). A única ocorrência foi
  `research/tarefas/T-195/fontes/colecao-blobs.md` (l. 2612, "potências de 2,3,5", outro
  assunto). Nenhum precedente interno.
- **Na literatura `[NÃO LIDO]`:** por relato, a lista de n com 2^n + 3 primo é a sequência OEIS
  A057732, e a heurística de densidade para formas a·2^n + b é material clássico. A lista
  acima coincide com o que lembro da A057732 (memória, não conferido). Conferir antes de
  qualquer afirmação de novidade.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
