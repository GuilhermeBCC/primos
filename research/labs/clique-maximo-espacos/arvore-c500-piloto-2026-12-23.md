---
id: research.labs.clique-maximo-espacos.arvore-c500-piloto-2026-12-23
tipo_documento: sintese.nota_tecnica
estado_documental: rascunho
autoria: Guilherme Farias Lima
criado_em: 2026-12-23
atualizado_em: 2026-12-23
---

# Piloto da árvore de ω(C500.9) ≤ 72: driver geral, controles e custo medido

> [!aviso] **Instrumento, não avanço** (`AGENTS.md` §2.13). O piloto certifica 20 das 500 raízes; o certificado de
> ω(C500.9) ≤ 72 depende da rodada inteira, que estava em curso quando esta nota foi escrita. Feito pelo agente
> (arquiteto, em chat), por decisão do Guilherme em chat (2026-12-23): *"Sim, seguir"*. Nada passou por
> `revisor-critico` nem `revisor-integrador`.

Continua [[research/labs/clique-maximo-espacos/arvore-c500-plano-2026-12-22.md]]. Alvo: o teto publicado 73 de
Krpan e Povh, arXiv:2607.11726 §9.2, contra [[research/labs/clique-maximo-espacos/fronteira.md]] §3.

## 1. O driver

`experimentos/arvore-geral.js` generaliza `experimentos/arvore-c1000.js`: recebe instância, alvo e modo, e calibra a
estimativa do theta na própria instância (6 tamanhos de subconjunto aleatório). A estimativa só escolhe o que tentar;
o certificado é sempre o da Cholesky (λ_max < a + 1) ou dsatur ≤ a, como em C-114.

Modo **prefixo**: o nó (S, a) que não sai ramifica só nos vértices fora de um prefixo P = S[0..p) com ω(G[P]) ≤ a
certificado (|P| ≤ a, dsatur ≤ a ou theta). *Por que cobre:* seja K um clique de a + 1 vértices em S. K tem vértice
fora de P, porque ω(G[P]) ≤ a. Seja w = S[i] o primeiro deles, com i ≥ p. Então K − w está em
N(w) ∩ (P ∪ {S[j] : j > i}), que é o filho de w, com a − 1. ∎ Com p = 0 é a ramificação de `arvore-c1000.js`.

## 2. Controles

`experimentos/arvore-geral/controles.saida.txt`, todos com `AUDITORIA=1`. A auditoria recalcula o ω exato de cada
conjunto certificado (folha pelo theta e prefixo) e aborta se algum passar de a. Nenhum abortou.

| grafo | ω exato | ALVO = ω + 1 | ALVO = ω |
|---|---|---|---|
| G(40, 0.9), semente 1 | 18 | certifica nos dois modos | não certifica nos dois modos |
| G(60, 0.9), semente 2 | 24 | certifica nos dois modos | não certifica nos dois modos |
| G(80, 0.85), semente 3 | 23 | certifica nos dois modos | não certifica nos dois modos |
| C125.9 | 34 | todos: 1597 nós; prefixo: 301 nós | não rodado |

O ω exato dos três grafos aleatórios saiu de `T.omegaExato` (`theta-escala.js`) nesta sessão. O de C125.9 é o
conhecido do DIMACS, e o lab já o reproduziu antes (34 em 1982 ms com `raio-j.js`).

Na linha "não certifica", a árvore chega a um nó com a = 0 que ainda ramifica, e o caminho até ele é um clique de ω
vértices: o controle negativo acha o clique.

## 3. Piloto: 20 raízes espalhadas por tamanho

`PILOTO=20 WORKERS=11 node experimentos/arvore-geral.js rodar dados/C500.9.clq 73 prefixo …`. Saídas:
`experimentos/arvore-geral/piloto-c500.saida.txt` e `experimentos/arvore-geral/C500_9-alvo73-prefixo-piloto.tsv`.

- As 20 raízes saíram certificadas, num total de 4138 nós: 4 por dsatur, 3892 pelo theta e 242 ramificados.
  Foram 4184 thetas, 8.77 h de CPU e 4502 s de parede.
- As raízes de 157 a 305 vértices saem na própria raiz, com λ de 66.80 a 71.99. A calibração por subconjunto
  aleatório já previa isso; o nó de 335 vértices da sonda (λ = 72.47) é o limite.
- As raízes de 323 a 427 vértices ramificam com prefixo certificado p de 289 a 359.
- Por raiz, a cauda manda: 427 vértices custaram 1936 nós e 4.53 h; 412 vértices, 640 nós e 1.79 h; 394 vértices,
  997 nós e 1.51 h.
- Nós internos: 235 ramificaram, e só 17 deles depois de um theta que falhou. O prefixo errou pouco.

## 4. Custo da árvore inteira

`node experimentos/arvore-geral/extrapolar.js` (saída em `experimentos/arvore-geral/extrapolar.saida.txt`). O
script interpola o custo por raiz em log do tamanho e soma sobre os tamanhos reais das 425 raízes que não saem de
graça (a maior tem 432 vértices). Resultado: **188.7 h de CPU, 0.71 dia em 11 workers**. Por faixa de tamanho:

| faixa | > 400 | 351–400 | 301–350 | ≤ 300 |
|---|---|---|---|---|
| h de CPU | 143.3 | 43 | 2.4 | 0.1 |

A média simples das 20 raízes vezes 425 dá 186.4 h, a mesma ordem. O plano de 2026-12-22 previa de 2.0 a 2.8 dias
`[relato: arvore-c500-plano-2026-12-22.md §4]`. A previsão errou para cima porque a estimativa linear do theta nos
nós grandes inflava a árvore.

**Risco:** só 2 raízes do piloto passam de 400 vértices, e essa faixa tem 143.3 das 188.7 h estimadas. O custo
real das 46 raízes da faixa `[relato: arvore-c500-sonda.saida.txt]` pode sair bem longe da interpolação.

## 5. Rodada inteira

Disparada em 2026-12-23 reaproveitando os nós do piloto (mesmas chaves e parâmetros):
`WORKERS=11 node experimentos/arvore-geral.js rodar dados/C500.9.clq 73 prefixo experimentos/arvore-geral/C500_9-alvo73-prefixo.tsv`,
com o log em `experimentos/arvore-geral/rodada-c500-alvo73.saida.txt`. A rodada se retoma pelo `.tsv`. O resultado
entra numa nota própria. Se ela terminar com `FIM`, o passo seguinte é a conferência independente das folhas, como
foi feito para C-114, e depois o rito de claim.

## 6. Interrupção e retomada (2026-12-29)

A rodada morreu em 2026-12-23 às 18:44 (hora local), depois de 19870 s, sem linha de erro no log
(`rodada-c500-alvo73.saida.txt`) e sem a linha `exit=` que o comando acrescentaria. A causa não foi determinada; o
padrão é de processo encerrado de fora `[juízo]`. Até ali, o `.tsv` tinha 16131 nós e 69.6 h de CPU contadas, piloto
incluído (`awk` sobre a coluna `ms`). A fila tinha 53312 nós pendentes.

**A árvore é maior que a extrapolação da §4.** As 69.6 h de CPU já gastas, com 53312 nós ainda na fila e cerca de
15.6 s de CPU por nó, apontam para um total acima das 188.7 h estimadas `[juízo]`. A parede estimada passa de 0.71
dia para algo acima de 1.2 dia em 11 workers `[juízo]`.

Retomada em 2026-12-29 por `Start-Process`, desacoplada da sessão, com o log em
`experimentos/arvore-geral/rodada-c500-alvo73-retomada1.saida.txt`. A calibração saiu idêntica à da primeira rodada.
