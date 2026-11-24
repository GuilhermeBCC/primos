---
id: OP-692
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: em_tarefa
origem: DEC-011, licao 4 (programa antes do enxame)
destino: lab
papel_alvo: curador
criado_em: 2026-09-09
atualizado_em: 2026-10-02
---

# OP-692 — o acervo nao declara qual problema do milenio mira nem a rota ate o enunciado oficial: escolher o alvo e escrever o programa a partir dos labs abertos e pre-requisito de DEC-011

## Oportunidade

**Enunciado falseável:** nenhum documento vivo de `research/` — labs, governança, `MANIFESTO.md`,
`AGENTS.md` — declara **qual** problema do milênio o projeto mira, nem uma **rota** (um programa)
que ligue os labs abertos a um enunciado oficial do Clay Mathematics Institute. Falsifica-se
exibindo o documento.

`DEC-011` §2 retém a publicação até *"ter resolvido um dos problemas do milenio"*. Uma condição
cujo objeto não está escrito em lugar nenhum não é verificável pelo fluxo — e a diretriz 3
(`DEC-009`) exige que seja o fluxo, e não o dono, quem a verifique. Esta oportunidade pede ao
`curador` três coisas, nesta ordem:

1. **escolher o alvo** a partir do acervo, com escopo negativo declarado (o que o projeto **não**
   mira, e por quê);
2. **escrever o programa:** o que dos labs abertos aponta para um caso do enunciado oficial, o que
   é nicho e não aponta (e fica como nicho, sem ser rebaixado por isso), e qual é o **primeiro
   objeto de lab** que leva do estado atual a um caso do enunciado;
3. **registrar o enunciado oficial verbatim**, com fonte, e os casos que ele próprio admite como
   suficientes — porque `OP-693` mede que provar um caso e anunciar o problema é o erro do
   momento.

**Esta oportunidade não escolhe o alvo, e a razão está em `DEC-011` §6.** O que ela dá ao curador
é o inventário [medição], não a resposta:

```sh
grep -rli "mil[eê]nio\|millennium\|clay mathematics\|clay institute" research/labs research/governanca research/MANIFESTO.md AGENTS.md | grep -v DEC-011 | wc -l
# 0   (DEC-011 e o log dela são excluídos: nasceram desta decisão e citam o milênio por isso)

grep -h "^estado_lab:" research/labs/*/lab.md | sort | uniq -c
#   9 estado_lab: aberta
#   8 estado_lab: encerrada
#   1 estado_lab: suspensa

grep -rli "riemann\|GRH\|zeros de zeta" research/labs/*/lab.md
# research/labs/crivo-tensorial-bridge/lab.md
# research/labs/generalizacao-espectral-algebrica/lab.md
# research/labs/unificacao-fine-structure-alpha/lab.md
```

`[juízo]` Três dos nove labs abertos citam Riemann ou GRH; `curvas-elipticas-schoof` é a
vizinhança de Birch–Swinnerton-Dyer; os demais (escada de Paley, Mertens de segunda ordem,
crivagem de Kummer, informação de crivo, P-007) são nicho — classificar é juízo deste papel, e o
curador pode discordar. O que **não** é juízo: o acervo já fechou uma rota para RH — `C-109`,
no-go de Parseval, que a própria evidência declara *"NÃO é contribuição original: vale como
verificação/reconstrução independente"* de Fiorilli–Martin —, e `artigos/INDEX.md` linha 19 marca
o artigo 10 como *"NÃO SUBMETER"* porque *"teorema-âncora já é conhecido"*. Nada disso é escolha
de alvo; é o que o curador vai ler.

## Por que vale

**Alinhamento à diretriz 1 (`DEC-009` §7):** é a lição central do caso Navier–Stokes, medida em
`DEC-011` §3 e §4. Charles Fefferman, autor do enunciado oficial, disse que os heróis foram
Córdoba e Martínez-Zoroa — os que escreveram o **programa** que o enxame executou. A OpenAI pôs
dez mil agentes por 88 horas sobre um caminho que humanos tinham aberto. Este projeto não
compete em computação; o que ele pode ter é o programa. Hoje não tem: cada lab persegue o
próprio objeto sem relação declarada com alvo nenhum, e `DEC-008` §1 mediu **7 de 9** labs
abertos sem tarefa viva.

**O que se perde ao não fazer:** a retenção de `DEC-011` fica **indefinida por construção** — não
há como o fluxo saber se chegou, porque não há onde chegar escrito. E o `despertar.js` continua
servindo o que está elegível, que é o oposto de dirigir.

**O que não se perde, e é preciso dizer:** os labs de nicho. A lição 4 de `DEC-011` não manda
converter Paley ou Mertens em Riemann; manda saber o que é rota e o que é nicho, e o nicho é
onde este projeto tem menos concorrência de enxames.

## Custo estimado

**Uma rodada de `curador` para decidir e escrever; médio em decisão, zero em código.** É
`tipo: pesquisa` e não `registro` porque o desfecho não é editar documento existente: é abrir o
objeto de um lab (`destino: lab`) — o programa é o objeto, e a rota que ele declara é hipótese
falseável pelo critério de morte abaixo. O que o torna caro:

- **precedência:** cada trecho de rota afirmado contra literatura conhecida — o projeto já pagou
  por reivindicar sem conferir (`R-13`, `C-109`), e um programa que ignore o que já está provado
  ou refutado na literatura é programa de papel;
- **honestidade do escopo negativo:** dizer que um lab **não** aponta para o alvo, por escrito, é
  o que a maioria dos programas evita e o que faz este valer;
- **enunciado verbatim:** ler o texto oficial do Clay Mathematics Institute para o problema
  escolhido e listar os casos, sem paráfrase.

## Critério de morte

1. **Morre por ausência de rota:** ao fim da rodada do curador, **nenhum** lab aberto tem caminho
   declarável até algum caso de um enunciado oficial. Desfecho honesto: registrar que a condição
   de `DEC-011` não é alcançável a partir do acervo atual. A retenção da publicação **continua**
   (é decisão do dono), mas o fluxo passa a saber e a dizer isso;
2. **Morre por paráfrase:** o documento do programa não consegue citar o enunciado oficial
   verbatim com os casos que ele admite. É o modo de falha de `OP-693` aplicado ao alvo;
3. **O lab derivado falha** se escolher o alvo por dedução — *"o projeto é de primos, logo
   Riemann"* — sem o escopo negativo e sem o primeiro objeto de lab. Alvo sem rota é slogan.

## Busca de duplicata

Buscado em 2026-09-09:

```sh
grep -rli "mil[eê]nio\|millennium\|clay mathematics\|clay institute" research/labs research/governanca research/MANIFESTO.md AGENTS.md | grep -v DEC-011
# nenhum arquivo antes desta decisão (DEC-011 e o log dela excluídos)

ls research/governanca/piloto-frente-admitida.md
# No such file or directory
```

`DEC-008` (piloto de frente científica) é o vizinho mais próximo e **não** é duplicata: ela decide
**como** uma frente admitida é servida antes das faixas; esta oportunidade decide **para onde**
apontar. O programa que ela pede é o que daria a `DEC-008` uma frente para admitir. Os objetos
de `sato-tate-vertical-cliques` e dos demais labs abertos são objetos de lab, não rota entre
labs, e não se sobrepõem.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->

**Não triada pelo planejador em 2026-09-09 (`sub-arquiteto-a`): segue `aberta` para o `curador`.** `destino: lab` e `papel_alvo: curador`; `planejar.triar()` a recusa por desenho — dry-run de `triar-dec011.js` em 2026-09-09: "destino 'lab': cabe ao curador, nao ao planejador". O `estado` não muda por este ato. Declaro a linhagem: sou subator da sessão `arquiteto`, autora desta oportunidade; registro só o encaminhamento, não a decisão, que é do curador.

**Curada em 2026-10-02 por `curador-g1`: vira lab, e o lab é `LAB-PROGRAMA-MILENIO-ROTA-AO-ENUNCIADO-OFICIAL`** (`research/labs/programa-milenio-rota-ao-enunciado-oficial/lab.md`, criado por `labs.js criar`). O `estado` passa a `em_tarefa` apontando o lab, que é o ato que `research/governanca/papeis/curador.md` §4 prescreve; **não há tarefa ainda** — o lab nasce sem tarefa viva e traçar o plano é do `diretor`.

Os quatro testes do papel: (1) objeto próprio, passa — o escopo negativo dos dezoito `research/labs/*/lab.md` foi lido e nenhum tem a rota por objeto, e o `grep` de milênio/Clay da seção Oportunidade, refeito em 2026-10-02, segue devolvendo `0`; (2) não cabe num ciclo, passa com ressalva — esta oportunidade estimou uma rodada, mas ler os enunciados oficiais, conferir precedência elo a elo e só então decidir são passos que se informam; (3) critério de encerramento formulável agora, passa — quatro portas escritas no lab, e a primeira delas é o critério de morte 1 daqui; (4) dado a conferir, passa — os nove labs abertos, `C-109`, `C-111` e `artigos/INDEX.md` existem, e os enunciados oficiais são o primeiro dado a produzir.

**O que este ato não fez, e é preciso dizer:** não escolheu o alvo, não escreveu o programa e não leu enunciado oficial nenhum. Os três pedidos numerados da seção Oportunidade são execução, e o papel `curador` não executa (`curador.md` §5); eles passam a ser o objeto do lab. Esta oportunidade só fecha quando o lab fechar por uma das portas dele.

**Nota datada — 2026-11-23 (`OP-990`, arquiteto, a pedido do Guilherme em chat).** O estado e a decisão acima não mudam. O insumo de `OP-990` foi aplicado onde o trabalho desta oportunidade vive hoje: `## Dados a conferir` de `research/labs/programa-milenio-rota-ao-enunciado-oficial/lab.md`, no item "P vs NP como candidato". Em resumo, o `Objetivo 7` (2026-10-27) põe P vs NP na vizinhança do lab de clique. As barreiras clássicas estão checadas em Lean no pequalnp.com (não compilado aqui), e uma frota pública já trabalha nesse alvo. O alvo continua **não** escolhido.
