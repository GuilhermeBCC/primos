---
id: OP-234
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: encerrada
origem: T-053
papel_alvo: diretor
criado_em: 2026-08-20
medido_em:
  - research/tarefas/T-053/bundle/arquivos/legacy/brain/.research/RETRACTIONS.md@662e222bdca8
atualizado_em: 2026-08-31
---

# OP-234 — o gate mod (p-5) de S1-309/S1-311 seleciona a favor de identidade formal: fechar equivale a (p-5) dividir a forma fechada identicamente (249/249, zero excecao nas 439 orbitas com modelo exato) e FALHA & polinomio em p = 0 em 220

## Oportunidade

O gate `residuo mod (p-5)` de S1-309/S1-311 nao mede conteudo aritmetico: ele detecta se a forma fechada do candidato e identicamente divisivel por `(p-5)`, e por isso seleciona A FAVOR do modo de falha de R-13.

## Por que vale

Medido em T-053 sobre as 439 de 571 orbitas que admitem forma fechada exata em `(p, u^2)`
(ajuste em 16 primos, predicao cega em 4 enumerados depois):

| | `(p-5)` divide identicamente | nao divide |
|---|--:|--:|
| **FECHA** | 249 | 0 |
| **FALHA** | 0 | 190 |

Fonte: `research/tarefas/T-053/outbox/tabelas/mecanismo_divisibilidade.csv` e
`saida_mecanismo_e_massa.txt`.

O mecanismo e conferido por enumeracao direta e nao por extrapolacao: `D4` e **vazio** em
`p = 5` (`F_5` tem so 3 valores fora de `{0,1}`, e nao ha 4 distintos), entao toda forma
fechada se anula la. O controle que separa o ponto do divisor esta medido: **439 de 439**
modelos se anulam em `(p, u^2) = (5,1)`, inclusive os 190 que FALHAM -- logo o discriminante
e a divisibilidade **identica**, nao o ponto.

Consequencia operacional, e e ela que importa: `FALHA & polinomio em p = 0` em 220 casos,
isto e, ser polinomio puro em `p` (o marcador exato de R-13) e condicao **suficiente** para
fechar o gate, sem uma excecao. Dai a taxa de 43,5 % de fechamento (260 de 598 candidatos),
contra ~2,4 % em T-050.

**Ao nao fazer:** toda tarefa futura que reusar `mapa_estratos_nao_globais_s1_309.py` vai ler
fechamento como sinal, quando ele e -- em 220 de 256 fechamentos medidos -- o marcador do modo
de falha que R-13 registra.

**Limite desta oportunidade, medido no parecer RC-T-053 (achado 2):** a celula
`FALHA & divisivel = 0` e consequencia algebrica, nao medicao livre -- se a forma fechada e
exata e `(p-5)` a divide identicamente, o candidato fecha necessariamente. O conteudo
empirico esta na celula `FECHA & nao divide = 0`. E o quadro cobre 439 de 571 candidatos:
explica 249 dos 256 fechamentos (97,3 %), ficando de fora as 7 orbitas sem forma fechada.

## Custo estimado

Baixo para o registro (a medicao ja existe e esta em artefato regeneravel). Medio para a
consequencia: decidir se o gate `mod (p-5)` continua sendo o filtro da linha vertical de S1,
ou se e substituido por um filtro que nao seja satisfeito por identidade formal, e decisao de
`diretor` sobre a fila, nao de uma tarefa.

## Critério de morte

A tarefa derivada falha se, reenumerando uma familia de candidatos independente da de T-053
sob o mesmo gate, a associacao `fecha <-> (p-5) divide a forma identicamente` apresentar ao
menos um candidato que fecha nos quatro primos **sem** divisibilidade identica da sua forma
fechada exata -- porque entao o gate tem conteudo alem da divisibilidade e o diagnostico esta
errado. Falha tambem se a taxa de fechamento numa familia com formas fechadas nao divisiveis
por `(p-5)` for comparavel aos 43,5 % medidos, porque entao a selecao a favor de identidade
nao e o mecanismo dominante.

## Busca de duplicata

Buscado em `research/oportunidades/` por `mod (p-5)`, `S1-309`, `S1-311`, `divisibilidade` e
`identidade formal`. `OP-116` trata de `primos_presentes`/estratos ausentes, eixo distinto.
`R-13` em `RETRACTIONS.md` linha 21 registra o modo de falha (polinomio puro em `p`), mas nao
que o gate o **selecione**. Nao encontrei duplicata.

## Decisão

**Encerrada em 2026-08-31.** Conferido que o defeito ainda descrevia a realidade (tabela
249/0/0/190 e 220/260 reconferidas contra `mecanismo_divisibilidade.csv`) e que a parte de
baixo custo — o registro — ainda não existia em lugar nenhum lido por trabalho futuro.
Registrei o achado em `research/labs/sato-tate-vertical-cliques/lab.md`, seção "Técnicas
descartadas": o gate `resíduo mod (p-5)` de `mapa_estratos_nao_globais_s1_309.py` fecha
exatamente quando a forma fechada do candidato é identicamente divisível por `(p-5)` — o
mesmo modo de falha que `R-13` registra (polinômio puro em `p`, sem conteúdo aritmético) — e
por isso não mede sinal aritmético por si só. Qualquer tarefa futura que reabra esse script
agora lê a ressalva antes de tratar fechamento como conteúdo. A "consequência" que a própria
oportunidade separa como custo médio — decidir se o gate continua sendo o filtro de S1 ou é
substituído — permanece decisão do diretor sobre a fila, não fechada aqui.
