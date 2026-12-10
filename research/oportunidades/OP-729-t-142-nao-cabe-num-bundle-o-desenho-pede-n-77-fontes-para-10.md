---
id: OP-729
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: conclusao-alem-da-amostra
estado: encerrada
origem: T-142
papel_alvo: diretor
criado_em: 2026-09-11
atualizado_em: 2026-12-10
---

# OP-729 — T-142 nao cabe num bundle: o desenho pede n=77 fontes para +-10 pontos a 95% e o teto de 1.000.000 bytes comporta 68; e o split 52/44 que ela quer estreitar tem denominador errado (RC-T-133 achado 4)

## Oportunidade

`T-142` não pode ser montada como um bundle só: a menor amostra que atinge o próprio critério
de morte (±10 pontos a 95 %) são **77** fontes, e o `plan` de `montar-contexto.js` mede
**1.062.699** bytes para elas contra o teto de **1.000.000**; o maior prefixo da mesma ordem
que cabe tem **68** fontes, e 68 dá ±10,76 pontos no pior caso.

## Por que vale

**A conta do tamanho, antes de olhar qualquer documento.** Proporção sobre `N = 374` (as
linhagens em fase `validada` de `research/migracao/propriedade.md`, sha256
`00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6`), aproximação normal com
correção de população finita, pior caso `p = 0,5`:
`n0 = 1,96² × 0,25 / 0,10² = 96,04` e `n = n0 / (1 + (n0 − 1)/N) = 76,58`, logo **77**.
Conferido nos vizinhos: `n = 76` dá meia-largura 10,05 pontos; `n = 77` dá 9,97; `n = 68` dá
10,76. O tamanho não foi escolhido pelo orçamento — foi derivado do critério e só depois
comparado ao teto.

**O sorteio, cego e regenerável.** Ordenar as 374 entidades por
`sha256("T-142|" + entidade)` ascendente e tomar o prefixo. Não lê conteúdo, só as colunas
`Entidade` e `Fase`. Primeiras cinco: `SHD-FITA-BINARIA-OBJETO-FUNDAMENTAL-V1`,
`CCL-KFOLD-INTERNO-BOLHA200-CUBICA-W8-2026-05-08`, `PSQ-COMPLEXIDADE-NP-BACIAS-CRT-RESUMO`,
`IPR-H5D-DEFICIT-LIMITE-PONTUAL-BETA`, `CCL-C36-GENERALIZACAO-TEMPORAL-200M-2026-05-13`. A lista
das 77 unida por vírgula tem sha256
`abf54552b7ba66d2dfcaf6298e74d2c21d4772ad6c6288877fd11a10a61aa0c2`. Comando:

```
node -e "const fs=require('fs'),c=require('crypto');const k=i=>c.createHash('sha256').update('T-142|'+i,'utf8').digest('hex');const p=fs.readFileSync('research/migracao/propriedade.md','utf8').split(/\r?\n/).map(l=>l.split('|').map(s=>s.trim())).filter(c=>c.length>7&&c[4]==='validada').map(c=>c[1]).sort((a,b)=>k(a)<k(b)?-1:1);console.log(p.slice(0,77).join(','))"
```

**O orçamento, medido pela ferramenta e não pela soma de bytes.** `montar-contexto.js plan
--task-dir research/tarefas/T-142 --project-root . --outbox resultado.md,propostas.md
--entities <prefixo>`, em `main` no commit `79ff6167`, campo `orcamento.total_bytes`:

| prefixo `n` | `total_bytes` | % do teto | meia-largura a 95 %, `p = 0,5` |
|--:|--:|--:|--:|
| 62 | 923.642 | 92,4 | — |
| 64 | 936.253 | 93,6 | — |
| 65 | 947.742 | 94,8 | — |
| 66 | 954.547 | 95,5 | — |
| 67 | 958.709 | 95,9 | — |
| **68** | **965.354** | **96,5** | **10,76** |
| 70 | 1.020.431 | 102,0 | — |
| **77** | **1.062.699** | **106,3** | **9,97** |

Em `n = 77`, as 77 fontes somam 550.144 bytes (média 7.145, maior 51.348); o resto é fixo:
núcleo legado, normas e papel (`orcamento.nao_escolhido_bytes = 469.408`, dos quais 202.031
entram por Wikilink de `agente-cientifico.md`, quase todo `propriedade.md`). E a tabela é
**otimista**: o `plan` só tinha as fontes sorteadas. O bundle real de `T-142` precisa ainda de
`RC-T-133` e de `RES-T-133`, porque é deles o número a estreitar — ver abaixo.

Também não cabe "ler os 374", que o critério de morte de `T-142` nomeia como a alternativa:
as 374 origens somam 3.128.817 bytes.

**O alvo a estreitar já não existe na forma escrita.** O objetivo de `T-142` parte de *"52 %
com prosa e 44 % sem nada sobre uma amostra de 25"*. `RC-T-133` achado 4 (`resolvida`, mas o
achado não foi desmentido) reconstruiu a amostra e achou **9** sinais mecânicos em 25, não 1:
o split 52/44 foi calculado sobre 24 documentos "sem sinal" que eram 16. O próprio parecer
ressalva, sobre `T-142`: *"o alvo a estreitar tem de ser recomputado antes, não depois"*.
Montar a medição sem decidir qual proporção, sobre qual população, é escolher o alvo na
etapa 0 — e o papel proíbe.

**Uma armadilha que a próxima montagem precisa saber.** As **547** linhagens de
`research/linhagens/` carregam, desde `ffed4303`/`0867f6fa` (`OP-600`), o bloco
*"Classificação proposta — pendente de confirmação do revisor"* (`grep -rl "Classifica"
research/linhagens | wc -l` = 547; na origem conferida,
`fontes-legadas/labs/crivo_tensorial_bridge/analise_asintotica_cun.md`, zero). Esse bloco fala
de rigor e de estado, então ler a linhagem contamina o juízo "tem prosa?". O `plan` já resolve
cada entidade `validada` para a origem em `fontes-legadas/`, que é a autoritativa pelo §0.1 do
papel e não tem o bloco. Mas a linha `o original declara:`, que separa "sinal mecânico" de
"sem sinal", só existe na linhagem.

**O que se perde sem decisão.** A tarefa volta a `contexto_pendente` e o próximo montador
bate no mesmo teto; ou encolhe `n` para 68 e entrega uma medição que falha por orçamento, não
por resultado, a ±10,76 pontos.

## Custo estimado

Uma decisão de escopo do `diretor`, sem código. Duas saídas que vi, e não escolhi — escolher
seria formular o desenho da própria tarefa na etapa 0:

- **decompor por fatia da mesma ordem sorteada**: duas tarefas com as posições 1–39 e 40–77,
  e a agregação na segunda ou numa terceira. As fontes de cada fatia somam perto de 275.000
  bytes contra ~500.000 de fixo, então cada bundle fica perto de 0,8 MB. **Estimativa pela
  soma de bytes, não medida pelo `plan`.** Custo: duas etapas 0 e uma regra de agregação
  pré-registrada;
- **reescopar com estratos**: o censo de `RC-T-133` achado 1 (248 cabeçalhos "nada" em 374)
  permite sortear só no estrato sem sinal e converter para a escala da população. Meia-largura
  de ±10 pontos na população pede ±15,1 dentro do estrato, e isso dá cerca de 37 fontes, que
  cabem. Mas é mudança de população amostral e de critério; depende de a linha
  `o original declara:` da linhagem entrar como dado transcrito, apesar de a entidade estar
  `validada`; e o censo foi medido por `agente-2`, que escreve esta OP.

Também está aberta a pergunta anterior: com a classificação proposta já em `main` para as 547
(`OP-600`), a divisão entre prosa e nada ainda é a medição que o plano de migração precisa?
Isso é do dono ou do integrador, não do executor.

## Critério de morte

Esta OP não tem objeto se o mesmo `plan` com as 77 entidades do sorteio acima couber no teto
(`total_bytes ≤ 1.000.000`) — por exemplo, se o fixo normativo encolher — ou se a população
`validada` de `propriedade.md` deixar de ser 374 a ponto de `n` cair abaixo do prefixo que
cabe. Aí `T-142` é montável como está, e a resposta é `contexto_pendente` sem reescopo.

## Busca de duplicata

`rg -l --fixed-strings "T-142" research/oportunidades`: só `OP-548`, que cita `T-142` no corpo
por causa do `- classe:` ausente na proposta de `T-133`, não pelo tamanho nem pelo alvo.
`OP-541`, `OP-542`, `OP-543` e `OP-600` nasceram de `T-133` e tratam de artefato regenerável,
exclusões, merge e classificação proposta — nenhuma do tamanho da amostra de `T-142`. A
ressalva sobre o denominador de `T-142` existe só dentro de `RC-T-133` ("Oportunidades", último
item), sem OP própria; é esta.

**Exposição declarada.** `agente-2` escreveu `RC-T-133` e mediu o censo das 374. Esta rodada
não leu nenhum documento da amostra — só colunas de `propriedade.md`, tamanhos de arquivo e o
orçamento do `plan`. O `manifesto-montagem.md` gerado não ficou na pasta da tarefa: um plano
parcial deixado ali faria o próximo `plan` falhar ao gravar, porque a ferramenta grava sem
sobrescrever.

## Decisão

**Aceita pelo planejador em 2026-09-23 por `planejador-g1`**, sem tarefa criada nesta rodada. O dono pode reverter.

Sem tarefa nova: o conserto é a decisão de escopo do `diretor` sobre `T-142` (decompor por fatia ou reduzir n), que está `bloqueada` por esta OP. As duas saídas estão na §Custo, e a OP recusa escolher com razão (escolher seria desenhar a tarefa na etapa 0). `aceita` não trava `BLOQUEIO_AINDA_ABERTO`. **Não criar tarefa derivada enquanto `T-142` estiver viva.**

Seis perguntas: (1) vivo pela leitura: `plan` com 77 fontes mediu 1.062.699 B contra o teto de 1.000.000; não reexecutei; (2) morte observável; (3) —; (4) sem duplicata; (5) saídas nomeadas; (6) é uma decisão.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
