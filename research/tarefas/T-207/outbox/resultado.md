---
id: RES-T-207
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-207
ator: agente-3
criado_em: 2026-09-25
atualizado_em: 2026-09-25
---

# RES-T-207 — ressalva na seção `Evidências` do dossiê de `C-074`: o cabeçalho de `c5_frobenius_verify.js` declara `c₅` (`OP-769`)

**Estado de execução: `passou`.** Só no sentido do §8 do papel: a execução satisfez os critérios
de aceitação do bundle. Não promove `C-074`, não reclassifica nada; aplicar a versão proposta no
dossiê canônico é ato do `revisor-integrador`.

**Rigor alcançado:** conserto de redação, verificado mecanicamente contra a cópia congelada do
dossiê, com 5 mutações reprovadas pelo verificador. Não há medição científica nova.

Todos os números abaixo saem de `node outbox/codigo/aplicar-ressalva.js` (rodado a partir de
`research/tarefas/T-207`), cuja saída integral está em `outbox/tabelas/saida-aplicar-ressalva.txt`,
salvo onde outro comando é nomeado.

## 1. A premissa das instruções que não se sustentou, e o que a substitui

As instruções pediam ler o cabeçalho *"na sua origem declarada em fontes-legadas/"*. Na
montagem (etapa 0, registrada no bloco `PREMISSA` de `manifesto-montagem.md`):
`find fontes-legadas -name "c5_frobenius*"` devolveu **zero** linhas. Existem cópias
congeladas nos bundles de `T-075` e `T-095` (mesmo `sha256` bruto `511ce91881b6...`, igual ao
blob `git show 329f324e^:legacy/labs_archive/ramsey_paley_clique/src/c5_frobenius_verify.js`),
mas o `build` recusou a cópia de `T-075` como referência não resolvida (o portão aceita outbox de
tarefa concluída, não bundle). **O script não está neste bundle.**

A única leitura do cabeçalho disponível é a datada em `OP-675`, e a entrega a usa **como tal**,
extraída do arquivo congelado por expressão regular (não digitada):

```
OP-675: lido em 2026-09-08 12:58:36 UTC; cabecalho citado = "c₅: VERIFY T₅ = Σ_{x ∈ F_p\\{0,1}} χ(x) × a_x² + (p-3)"
cabecalho declara c5? true (prefixo "c₅:")
```

(O `\\` é a serialização JSON de uma única barra invertida.)

**Critério de morte, parte "se o cabeçalho lido não declarar c5":** a leitura disponível declara
`c₅`, então a premissa não cai. Limite: esta tarefa **não** leu o cabeçalho; afirma apenas o que
`OP-675` registra. A ressalva escrita no dossiê diz isso explicitamente ("não reconferida por
este dossiê"). O vão foi proposto como oportunidade em `propostas.md`.

A célula canônica, para contexto, no `REGISTRY` congelado:
`REGISTRY L123: | C-074 | Fórmula fechada c₄(P_p) via Somas de Jacobi: ... | ✅ | Evans+1981 reproduzido, \`c5_frobenius_verify.js\`, 147 primos | 23/mai |`.

## 2. Onde o dossiê cita o script

Dossiê congelado: `sha256` bruto `b5b864eb3e86...` (`= LF`; 0 bytes CR). Por
`grep -n "c5_frobenius\|script citado\|o script"` no congelado:

| linha | seção | o que é |
|--:|---|---|
| 64 | `Evidência registrada no legado` | transcrição da célula — intocada |
| 71–73 | `Evidências`, perna (1) | cita a célula e diz que "o script citado" não foi reexecutado — **objeto do conserto** |
| 163 | `Resultado esperado e obtido` | descreve a perna (1) como referência não reexecutada |
| 176 | `Limitações` | o script e os 147 primos não foram reexecutados |

Tentativa de refutar o conjunto: li integralmente `Evidências` (L66–L98 do congelado); fora de
L71–L73 a seção só trata da perna (2) (`T-095`) e não menciona o script, nem por nome nem por
perífrase. Os números batem com os do objetivo (64, 71, 163, 176), medidos em 2026-09-24.

L163 e L176 **não** foram editadas: ambas descrevem a perna (1) como referência não reexecutada,
o que continua verdadeiro, e não apresentam o script como verificação de `c₄`. Julgamento meu,
declarado: não precisam da mesma ressalva, e por isso não virou proposta.

## 3. O conserto

Inserção de um parágrafo (12 linhas, L75–L86 do proposto), logo depois do parágrafo da perna (1),
sem remover nenhuma linha (`diff: ... 0 linhas removidas ... 12 linhas inseridas`):

> **Ressalva sobre o script citado (`T-207`, 2026-09-25).** Na leitura registrada em `OP-675`
> (feita em `2026-09-08 12:58:36` UTC e **não reconferida por este dossiê**), o cabeçalho de
> `c5_frobenius_verify.js` declara
> `c₅: VERIFY T₅ = Σ_{x ∈ F_p\{0,1}} χ(x) × a_x² + (p-3)` — uma verificação de `c₅`, quantidade que
> `Escopo` deixa fora deste claim; o trecho lido não menciona `c₄`. A transcrição da célula legada, em `Evidência registrada no
> legado`, fica como está: o que esta ressalva registra é que a perna (1) é a declaração do legado
> de que EPS1981 foi reproduzido, apontada para um arquivo cujo cabeçalho nomeia outra quantidade.
> O que o script efetivamente computa não foi medido aqui; ele não é origem declarada em
> `fontes-legadas/` (montagem de `T-207`) e não foi lido nem reexecutado por este dossiê. A
> ressalva não muda `rigor`, `estado_epistemico`, `originalidade` nem a fase, e não toca a perna
> (2), que é independente da (1).

O que a ressalva **não** afirma: que o script não verifica `c₄` em nenhum trecho, que a célula
legada está errada, ou qualquer coisa sobre os 147 primos. "O trecho lido não menciona `c₄`" é
afirmação sobre a linha citada em `OP-675`, não sobre o arquivo.

## 4. Critério de morte e verificação mecânica

O verificador (`verificar()` no script) compara congelado × proposto e exige: front matter
idêntico; toda seção fora de `Evidências` idêntica (inclui `Evidência registrada no legado`,
`Resultado esperado e obtido`, `Limitações`); a perna (1) original intacta dentro de
`Evidências`; o cabeçalho de `OP-675` citado verbatim; a qualificação `c₄`/`c₅` presente;
e nenhuma mudança em `Evidências` além da ressalva.

```
verificacao do proposto: PASSOU
mutacao "troca 1 caractere da transcricao legada (147 -> 148 em L64)": ... reprovada=true
mutacao "remove a ressalva (Evidencias volta ao congelado)": ... reprovada=true
mutacao "ressalva sem o cabecalho verbatim": ... reprovada=true
mutacao "altera front matter (rigor)": ... reprovada=true
mutacao "altera Limitacoes": ... reprovada=true
mutacoes reprovadas = 5 de 5
```

As três partes do critério de morte, medidas: (a) `Evidências` qualifica a divergência —
verificação passou, e a mutação que remove a ressalva é reprovada; (b) transcrição legada
intacta — idêntica byte a byte, e a mutação de 1 caractere é reprovada; (c) o cabeçalho lido
declara `c₅` — sim, na leitura de `OP-675` (limite na §1).

`atualizado_em` do front matter **não** foi movido (front matter idêntico).

## 5. Para o integrador

- **Pré-condição de aplicação:** `sha256` bruto do dossiê vivo =
  `b5b864eb3e8602aba517ef98db09e44f757d5fdea77d19755b7e7d6f91e63b79`. Se divergir, o dossiê mudou
  depois da montagem e a aplicação por cópia não vale; o parágrafo é inserível por troca de
  bloco depois da linha âncora `reexecutado por este dossiê, e os 147 primos não foram reconferidos aqui.` (única no congelado: `ocorrencias da ancora = 1`).
- **Proposto:** `outbox/dossie/evidencia.md`, `sha256` bruto (= LF, sem CR)
  `4a3ee567591298424d4715895142aeeb85c51ec6bd82b89bf6dcd881b169ec58`.
- **Linha proposta para `evidencia.log.md`** (sem `digest_depois`, que é do integrador):
  `| 11 | <data> | revisor-integrador | T-207, integracao | correcao | a perna (1) de Evidencias citava c5_frobenius_verify.js sem registrar que o cabecalho do script, na leitura datada de OP-675 (2026-09-08), declara c5 e nao c4 (OP-769, proposta 1 de T-187); acrescentado paragrafo de ressalva depois da perna (1). Transcricao da celula legada, front matter e demais secoes identicos; rigor, estado e fase inalterados | <digest> |`

## 6. Execução depois da mudança

- `npm test`: `ℹ tests 378`, `ℹ pass 370`, `ℹ fail 0`, `ℹ skipped 8`, saída 0.
- `npm run research:preflight`: `[RESEARCH] PASSOU: 6766 documentos, 6766 IDs`, saída 0.

(São execução do projeto, não leitura fora do bundle.)

## 7. Separação

`agente-3` montou e executa esta tarefa: `grep -m1 '^estado_destino:'` e `grep -m1 '^ator:'` em
cada `eventos/*.md` de `T-207` devolvem `agente-3` em todos os eventos de transição (destinos
`contexto_pendente`, `montando_contexto`, `contexto_pronto`, `reivindicada`, `executando`), e
nenhum outro ator. Não julgou `T-187` nem `T-207`. O parecer de mérito tem de vir de outro ator.

## 8. Limitações

- O cabeçalho não foi lido por esta tarefa: a ressalva repousa numa única leitura, a de `OP-675`.
  Se o arquivo congelado vier a entrar num bundle, a primeira coisa a fazer é reconferi-la.
- O que o script computa não foi medido; a ressalva não diz que a célula legada está errada.
- Não é trabalho de novidade; portão de precedência não se aplica e não foi rodado.

**A estrutura abstrata deste resultado se aplica a outra frente?** Sim, em forma limitada: célula
do `REGISTRY` que cita artefato cujo nome ou cabeçalho mede outra quantidade. Frentes candidatas:
os demais claims cujas células citam scripts fora de `fontes-legadas/` [hipotese: quantos são
não foi medido; nenhum censo de citações está neste bundle]. Custo: um
cruzamento nome/cabeçalho por célula, mas limitado pelo mesmo vão do portão (§1). Risco de falsa
analogia: nome de arquivo não é conteúdo; a transferência gera hipótese de ponteiro errado, não
prova.
