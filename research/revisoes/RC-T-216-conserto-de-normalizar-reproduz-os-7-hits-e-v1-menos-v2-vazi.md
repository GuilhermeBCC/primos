---
id: RC-T-216
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-216
ator: agente-4
severidade: menor
estado: aberta
origem: research/tarefas/T-216
criado_em: 2026-10-04T23:50:44-03:00
atualizado_em: 2026-10-04T23:50:44-03:00
---

# RC-T-216 — conserto de normalizar reproduz os 7 hits e V1 menos V2 vazio nos 46 termos; V2 nao contem V1 em geral

Parecer de merito do `revisor-critico` (`agente-4`) sobre a entrega de `agente-2`
(`research/tarefas/T-216/outbox/resultado.md`). Postura: refutar. Toda afirmacao abaixo nomeia
o comando que a produziu; scripts do critico no apendice, para regeneracao.

## Contrato e execução

**Prometido** (`tarefa.md`, criterio de morte e criterio de aceitacao): separar por espaco, em
`normalizar` de `research/ferramentas/portao-precedencia.js`, o comando LaTeX colado ao vizinho,
devolvendo `ln` REGISTRY:156-157, `zeta` MOTOR:43/76/195/338 e `omega` duas_forcas:382, sem
reintroduzir `MAX_P`@REGISTRY:157, sem perder hit do vivo (V1 menos V2 vazio na varredura
pre-registrada), sem hit TOKEN INTEIRO em V0 menos V2, com teste novo que falha contra V1 e
passa depois, suite/catraca/preflight intactas e diff restrito a `normalizar` e ao teste.

**Medido pelo critico, independente das tabelas da entrega:**

| conferencia | comando | saida |
|---|---|---|
| vivo instalado | `sha256sum research/ferramentas/portao-precedencia.js research/testes/operacao.test.js` | `ad1fba36...`, `c78852e0...` — iguais a resultado.md §1 |
| V1 extraida | `git show 2eb42c40~1:research/ferramentas/portao-precedencia.js \| sha256sum` | `107a90fe...` (= vivo pre-conserto declarado) |
| diff do vivo | `git diff 74301abe -- research/ferramentas/portao-precedencia.js` | uma linha, 24: `"$1"` -> `" $1 "`; nada fora de `normalizar` |
| criterio (1) | `node research/ferramentas/portao-precedencia.js buscar --termo ln --em fontes-legadas/brain/REGISTRY.md` (idem `zeta`, `omega`) | `ln` 14 hits com 156 e 157; `zeta` 15 com 43, 76, 195, 338; `omega` 2 (382, 386) |
| criterio (2) | `buscar --termo MAX_P --em fontes-legadas/brain` e `--em research/tarefas/T-092/bundle/arquivos/fontes-legadas/brain`, contando `REGISTRY.md` | 0 e 0 |
| suite | `node --test research/testes/operacao.test.js` | tests 195, pass 195, fail 0 |
| catraca | `node research/ferramentas/catraca-normativa.js` | PASSOU, 28 ancoras em 6 arquivos |
| varredura (4), replicada | `node rep.js <repo>` (apendice): `buscar` exportado de V1 e V2, os 46 termos de `tabelas/termos-varredura.txt`, 632 arquivos, `maxHits: Infinity` | V1 14709, V2 14885, **V1 menos V2 = 0**, V2 menos V1 = 176 — identico a resultado.md §4 |
| pre-registro | `sha256sum outbox/codigo/oraculo.js outbox/tabelas/termos-varredura.txt` | `f146c78d...`, `1f3fa6a8...` — iguais ao pre-registro §0 |

Nao reexecutei: o teste novo contra V1 (exigiria trocar o vivo; li `tabelas/teste-novo-contra-v1.txt`,
que declara `actual: []`), `npm test` completo, `research:preflight` pre/pos da entrega, as 20
consultas de T-092 e a classificacao do oraculo em V0 menos V2. Esses ficam como leitura da
entrega, nao como medicao minha.

**Lacuna:** nenhuma entre o prometido e o medido, dentro do universo pre-registrado. A unica
lacuna e de redacao, no Achado 1.

## Achados

### Achado 1 — `menor`: "V2 contem V1" esta escrito sem o escopo dos 46 termos

`resultado.md` §5 diz: *"Essas perdas ja existiam em V1 (V1 menos V2 e vazio, entao V2 contem V1)"*.
A §8 declara corretamente que "V1 menos V2 vazio vale para estes termos neste universo", mas a §5
usa a inclusao sem esse escopo, e a inclusao **nao vale em geral**.

Medicao (`node perdas.js <repo> perdas.json`, apendice): para cada linha de todo `.md/.txt/.tex`
UTF-8 de `fontes-legadas/` (632 arquivos, 0 nao UTF-8, 124685 linhas), conta os tokens presentes
na linha normalizada por V1 e ausentes na normalizada por V2 — isto e, consultas de um token que
perdem hit. Resultado: **203 tokens distintos, em 528 linhas**. Os mais frequentes: `nn` 63,
`lnln` 60, `pright` 37, `kln` 26, `igamma` 19, `oleft` 18.

Todos os que li sao artefato de colagem de V1, nao token legitimo: `sin` vem de
`\(s\in\{...\}\)` (`fontes-legadas/brain/pesquisas/teoria_rh/aplicacoes_elevacao_fraccional.md:226`),
`uf` de `U\F` (`.../formulas_quadraticas_internas_c4_gamma_v1.md:175`), `po` de `O_p\O_q`
(`spoke_bit_original.md:245`), `ane` de `a\ne b`, `sto` de `s\to1`, `loglog` de `\log\log N`
(`artigo_final_primorial_dilation.md:31`), `nn`/`primess`/`squarefreen` de `\n` literal em `.txt`
de referencias (`od -c` em `carlitz_1956_...txt` mostra `\ n \ n`). Li 12 exemplos e a lista
inteira de tokens; **nao li as 528 linhas**. Nenhum token da lista parece palavra do acervo
consultavel como termo de precedencia, mas isso e juizo sobre a lista, nao medicao linha a linha.

Por que nao derruba: o contrato media V1 menos V2 nos termos pre-registrados, e ali e 0 (replicado).
As perdas fora deles sao, nas amostras, falsos positivos de V1 (`sin` casava `s\in`), ou seja,
V2 e mais correta. Mas a frase da §5 e afirmacao universal sem lastro, e o contraexemplo existe.

**Menor conserto:** na §5, trocar "entao V2 contem V1" por "entao, nos 46 termos pre-registrados,
V2 contem V1"; opcionalmente citar que, em token unico sobre o universo inteiro, V1 menos V2 e
nao vazio e composto de colagens.

### Sem outros achados

Perguntas 1-10 aplicadas. (1) contraexemplo: so o do Achado 1. (2) artefato de implementacao:
o oraculo (`outbox/codigo/oraculo.js`, lido) nao chama `normalizar` e trata `\` como fronteira, o
que e o enunciado da tarefa; a replicacao com minhas copias de V1/V2 da as mesmas contagens.
(3)/(4) a metrica (hits por `buscar` sem teto, comparacao por conjunto termo|arquivo|linha) mede o
que o criterio pede. (8) conclusao: fora da §5, as afirmacoes estao escopadas (§8). (9) nenhuma
afirmacao de ausencia sobre fonte externa; as de ausencia sobre o repositorio (MAX_P, V1 menos V2)
nomeiam comando e reproduzem. (10) `bundle/prova-contexto.md` exclui 23 arquivos, todos
dependencias estaticas da suite; nenhum mediria a mesma coisa por outro caminho; "Referencias nao
resolvidas" vazia. Gate de tautologia (§3 do papel): nao se aplica, entrega de ferramenta.

## Explicação rival

Rival construida: *"os 176 hits novos sao falsos positivos criados pelo espaco inserido, e os 7
hits voltaram por acidente de tokenizacao, nao porque o comando foi separado"*. Excluida: os 176
pertencem so a termos que sao nomes de comando LaTeX (`ln`, `sqrt`, `gamma`, `delta`, `log`,
`sum`, ...; resultado.md §4, por termo), nenhum a `primo`, `a_p`, `S_r` ou `MAX_P`; o oraculo
independente de `normalizar` os classifica TOKEN INTEIRO; e o mecanismo e uma linha, lida no
diff. Segunda rival: *"o conserto troca perda de hit por perda de outro hit"* — e a do Achado 1,
medida: existe fora dos 46 termos, e nas amostras e perda de falso positivo.

Nao medido, e fica como risco, nao como achado: com o teto padrao `maxHits = 200` do CLI, mais hits
por termo podem empurrar hits antigos para fora da janela truncada em consultas largas. As 20
consultas de T-092 (10 hits) estao longe do teto.

## O que não caiu

- Os 7 hits LaTeX do criterio (1) voltam, e `MAX_P`@REGISTRY:157 continua ausente nas duas raizes
  (CLI, rodado pelo critico).
- V1 menos V2 = 0 e V2 menos V1 = 176 nos 46 termos pre-registrados, sobre 632 arquivos
  (replicacao independente, `rep.js`).
- O diff do vivo e uma linha dentro de `normalizar` mais o teste; suite 195/195; catraca PASSOU.
- O pre-registro do oraculo e dos termos esta intacto por sha256; o reempacotamento depois de V2
  esta declarado na §0 e nao tocou nenhum dos dois.

Nao ter encontrado defeito alem do Achado 1 e resultado da tentativa de refutar, nao endosso.

## Oportunidades

Nenhuma nova registrada. A perda por grega colada ja esta em `OP-826`, e as flexoes em `OP-825`.
O risco do teto `maxHits` acima nao foi medido e nao foi registrado como defeito.

## Apendice — scripts do critico

Ambos rodaram em pasta descartavel com `v1.js` = `git show 2eb42c40~1:research/ferramentas/portao-precedencia.js`
(sha256 `107a90fe...`) e `v2.js` = copia do vivo (`ad1fba36...`).

`rep.js` (replicacao do passo 4):

```js
const fs=require("fs"),path=require("path");
const D=__dirname, repo=process.argv[2];
const termos=fs.readFileSync(path.join(repo,"research/tarefas/T-216/outbox/tabelas/termos-varredura.txt"),"utf8").split(/\r?\n/).filter(Boolean);
const files=[];(function w(p){for(const n of fs.readdirSync(p).sort()){const f=path.join(p,n),s=fs.lstatSync(f);if(s.isSymbolicLink())continue;if(s.isDirectory())w(f);else if(/\.(md|txt|tex)$/i.test(n))files.push(path.relative(repo,f).split(path.sep).join("/"));}})(path.join(repo,"fontes-legadas"));
const run=(m)=>{const r=require(path.join(D,m)).buscar({termos,raizes:files,maxHits:Infinity,projectRoot:repo});return new Set(r.hits.map(h=>`${h.termo}|${h.arquivo}|${h.linha}`));};
const a=run("v1.js"),b=run("v2.js");
console.log("V1",a.size,"V2",b.size,"V1-V2",[...a].filter(x=>!b.has(x)).length,"V2-V1",[...b].filter(x=>!a.has(x)).length);
```

`perdas.js` (Achado 1): percorre o mesmo universo; por linha, `new Set(v1.normalizar(l).split(" "))`
menos `new Set(v2.normalizar(l).split(" "))`; acumula por token a contagem e dois exemplos
`arquivo:linha`; imprime arquivos, nao UTF-8, linhas, linhas afetadas, tokens distintos.
Saida: `632 0 124685 528 203`.
