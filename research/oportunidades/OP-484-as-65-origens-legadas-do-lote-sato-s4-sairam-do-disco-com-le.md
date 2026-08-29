---
id: OP-484
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-040 (rito de revisor-integrador por sub-agente-3-c, 2026-08-26)
papel_alvo: diretor
criado_em: 2026-08-26
atualizado_em: 2026-08-29
---

# OP-484 — as 65 origens legadas do lote sato-s4 sairam do disco com legacy/ em 329f324 porque a auditoria da exclusao so cobriu as origens ja DECLARADAS no manifesto canonico e nada comparou as pedidas em outbox aberta: 0 de 65 existem hoje em fontes-legadas, por caminho e por hash, contra 65 de 65 nas 11 tarefas ja fechadas

## Oportunidade

As 65 origens legadas que a unica integracao de linhagem ainda pendente (`T-040`, lote
`sato-s4`) declara em `research/tarefas/T-040/outbox/propriedade-pendente.md` **nao existem
mais no disco**: 0 de 65 por caminho, 0 de 65 por hash de conteudo em qualquer lugar de
`fontes-legadas/`. Elas sairam com a exclusao de `legacy/` no commit `329f324`
(2026-08-26 15:26, alvo de `OP-414`), porque o ato preservou em `fontes-legadas/` as **547
origens ja DECLARADAS** nas 630 linhas do manifesto canonico `research/migracao/propriedade.md`
— e nada comparou esse conjunto contra as origens **pedidas e ainda nao aplicadas** nas
`outbox/` de tarefas abertas.

Como `preparar-linhagem.js aplicar` reverifica a procedencia lendo a origem **de novo, do
disco**, antes de mover qualquer coisa (`revisor-integrador.md` secao 1-bis), o ato de
integracao de `T-040` e hoje impossivel de executar: ou a ferramenta recusa, ou integrar
registraria procedencia falsa.

## Por que vale

**A divergencia e exata e tem um so lado.** Varridas as 12 tarefas do repositorio cujo
`outbox/` contem `propriedade-pendente.md`, contando quantas origens declaradas ainda tem
hash presente em `fontes-legadas/`:

| tarefa | estado | entidades | origem no legado |
|---|---|--:|--:|
| T-021 | concluida | 13 | 13 |
| T-022 | concluida | 8 | 8 |
| T-023 | concluida | 3 | 3 |
| T-024 | concluida | 2 | 2 |
| T-035 | concluida | 1 | 1 |
| T-036 | concluida | 1 | 1 |
| T-037 | concluida | 4 | 4 |
| T-038 | cancelada | 22 | 22 |
| T-039 | concluida | 70 | 70 |
| **T-040** | **em_conformidade** | **65** | **0** |
| T-041 | concluida | 45 | 45 |
| T-051 | concluida | 22 | 22 |

**11 de 11 tarefas ja fechadas conservam 100% das origens; a unica ainda aberta conserva 0%.**
A causa e mecanica e explica os dois lados de uma vez: quando uma tarefa fecha, suas entidades
entram no manifesto canonico, e foi o manifesto que definiu o que seria copiado. `T-040` era a
unica cujo pedido de integracao ainda estava na `outbox/`, entao suas 65 origens nunca entraram
no manifesto e nunca foram copiadas.

**O que se perde ao nao fazer.** Ficam encalhados na `outbox/` de `T-040` 130 documentos
preparados (65 entidades x documento + `.log.md`), byte-fieis e conferidos 65/65 por `RC-T-040`,
que nao podem mais ser integrados por nenhum caminho previsto; e
`research/migracao/auditorias/stv-s4-preparada-2026-08-15.md` — o `destino_canonico` declarado na
linha 11 de `outbox/auditoria-fidelidade-stv-s4.md` — continua **inexistente**, sendo `s4` o unico
lote STV ausente de `research/migracao/auditorias/`, onde `s1`, `s3` e `s5` ja estao.

**Nada esta perdido para sempre, e isso muda o custo do conserto.** O conteudo sobrevive nos
blobs do git. Verificado num caso:
`git show 329f324^:legacy/labs/sato_tate_vertical_cliques/teorias/bloco_quadratico_total_c4_gamma_v1.md`
tem sha256 `70b5f67985a1bde159808fc9aa178ed72ad80ffc4d423e27c9e6814761d9224e`, **identico** ao hash
que `propriedade-pendente.md` declara para `STV-BLOCO-QUADRATICO-TOTAL-C4-GAMMA-V1`.

**Isto nao acusa `329f324` de ter apagado o que dizia preservar.** O ato fez o que declarou e a
auditoria dele fecha dentro do universo que escolheu: 630/630 hashes do manifesto, 631/631
caminhos, 3.694/3.694 blobs de HEAD. O defeito e o universo, nao a execucao: `bundles impossiveis
de reverificar: 0` mediu bundles, e o pedido de integracao pendente nao e bundle.

## Custo estimado

**Baixo para restaurar, e a decisao e que e do diretor.** Copiar 65 arquivos de `329f324^` para
`fontes-legadas/labs/sato_tate_vertical_cliques/teorias/` e conferir os 65 hashes contra
`propriedade-pendente.md` e trabalho de minutos e verificavel na hora. O que **nao** e barato nem
meu e decidir *se* o legado deve voltar a crescer depois de uma exclusao que passou por revisao
adversarial dupla — a alternativa e reescopar ou cancelar a integracao de `sato-s4`, assumindo por
escrito a perda dos 130 preparados. Por isso `papel_alvo: diretor`, e por isso nao restaurei nada
nesta rodada.

Ha um segundo item, separavel: `propriedade-pendente.md` de `T-040` ainda escreve as origens como
`obsidian/...`, grafia que `329f324` re-apontou para `fontes-legadas/...` nas 630 linhas do
manifesto mas nao nas `outbox/`. Mesmo com os arquivos restaurados, os caminhos declarados
precisariam ser re-apontados.

## Critério de morte

Rodar, contra o disco de hoje:

```
node -e 'const fs=require("fs"),path=require("path"),cr=require("crypto");
const H=new Set();(function w(d){for(const e of fs.readdirSync(d,{withFileTypes:true})){const p=path.join(d,e.name);
 e.isDirectory()?w(p):H.add(cr.createHash("sha256").update(fs.readFileSync(p)).digest("hex"));}})("fontes-legadas");
let n=0,hit=0;for(const l of fs.readFileSync("research/tarefas/T-040/outbox/propriedade-pendente.md","utf8").split(/?
/)){
 if(!l.startsWith("| STV-"))continue;const m=l.split("|")[3].split("¦").map(s=>s.trim());if(m.length<7)continue;
 n++;if(H.has(m[6]))hit++;}console.log({n,hit});'
```

Se sair `{n:65, hit:65}`, as origens estao de volta e esta oportunidade morre. Se sair `hit>0` e
`hit<65`, a restauracao foi parcial e o achado muda de forma. Hoje sai `{n:65, hit:0}`.

A afirmacao mais forte desta OP — *"o defeito e o universo da auditoria, nao a execucao"* — falha
se alguem mostrar que as 65 origens ja estavam ausentes de `legacy/` **antes** de `329f324`; a
medicao que a falsearia e `git show 329f324^:legacy/<origem>` retornar erro para qualquer das 65.
Verificado num caso e retornou o arquivo com o hash declarado.

## Busca de duplicata

Buscado em `research/oportunidades/` e `research/zeladoria/`: por `329f324` (so este achado e o
`Z-013` que o originou), por `propriedade-pendente` (`OP-017`, `OP-040` — ambas sobre a ferramenta
escrever fora da outbox e sobre o portao de prefixo, nenhuma sobre origem ausente), e por
`origem legada` / `origem_legada` (10 arquivos, todos sobre transcricao, carimbo de data,
truncamento de id ou preflight; nenhum sobre desaparecimento da origem).

`OP-414` (aberta) e a **causa**, nao a duplicata: ela e o alvo de excluir `legacy/` e sua propria
medicao registra o universo — *"as 630 origens legadas conferem 630 de 630 por hash"*. Este achado
mede o que ficou **fora** dessas 630. `OP-026` (*45 hashes do legado certificam bytes que o git
nunca armazenou*) e vizinha de assunto e disjunta de objeto: la o hash nao tem blob, aqui o blob
existe e o arquivo de trabalho e que sumiu.

Este achado nasceu como `Z-013` e foi roteado a zeladoria por o titulo original nomear
`preparar-linhagem.js`. Recriado com `--forcar-op true` porque o objeto e o **corpus cientifico**
— 65 documentos de teoria do lab `sato_tate_vertical_cliques` e a procedencia deles —, e a
ferramenta e so onde o defeito se manifesta. `Z-013` foi promovido a esta OP no mesmo ato.

## Decisão

**Aceita e executada em 2026-08-29.** Foram restaurados de `329f324^` os 65 blobs pedidos por
`T-040`, sob os caminhos duráveis equivalentes em `fontes-legadas/`, sem sobrescrever arquivo.
Antes da escrita, todos os blobs foram validados contra os SHA-256 de
`propriedade-pendente.md`; depois da escrita, os 65 foram relidos e conferidos novamente.
O comando do critério de morte passou de `{n:65,hit:0}` para `{n:65,hit:65}`.
