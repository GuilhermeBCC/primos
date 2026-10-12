---
id: RES-T-232
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-232
ator: cientifico-T232-s1
bundle_id: bundle:84a0b8b3-ff75-4234-8dc7-9f56052b5fd5
criado_em: 2026-10-11
atualizado_em: 2026-10-11
---

# RES-T-232 — notas datadas para OP-883, OP-886 e OP-888

**Estado de execução: `passou`.** Rigor alcançado: **R1** (registro com trechos conferidos verbatim por
script, mais razões calculadas sobre uma tabela do próprio draft). `passou` quer dizer só que o critério de
morte pré-registrado **não disparou** para nenhuma das três OPs: nenhum dos três textos-alvo já trazia a
correção. Não quer dizer que algum claim foi confirmado ou retratado: nada aqui promove nem retrata.

**Esta entrega não aplica nada.** As notas saem prontas em `nota-datada.md`, com o lugar exato e a entrada
de histórico de cada uma. Quem aplica é o `revisor-integrador`, depois da barra de `AGENTS.md` §2.5.

As hipóteses de fundo (a escala quadrática de `K_crit`, a ponte com Jacobsthal, a Frente C) são de Guilherme
Farias Lima. Esta tarefa só registra o que fontes lidas dizem sobre elas.

**Predição, declarada como não cega.** A montagem (etapa 0) foi feita pelo mesmo ator e leu as linhas-alvo
antes de congelar o bundle; a expectativa "os três alvos ainda não trazem a correção" foi formada depois de
ver as linhas. Não serve de teste. O que protege o resultado é que ele é medida por script sobre cópias
congeladas (§6), e que a tentativa de refutação de cada zero está registrada.

## 1. Bundle e aceite

- Bundle em `bundle/` (`totalBytes` 903164 contra o teto 1000000, `bundle/prova-contexto.md`, "Contabilidade do teto").
- Aceite: `node research/tarefas/T-232/outbox/codigo/verifica-t232.js` sai com `FALHAS: 0`
  (`tabelas/verifica-t232.txt`): ground truth `π(10⁶) = 78498` e `π(10⁷) = 664579` conferem; 61 de 61 trechos
  verbatim batem na linha indicada; as 33 citações em itálico com aspas de `nota-datada.md` e `resultado.md` existem no corpo do bundle.

## 2. Profundidade de leitura (AGENTS.md §2.11)

Esta tarefa não abriu fonte externa. Tudo vem de extratos e excertos já congelados.

| fonte | o que há no bundle | marcador |
|---|---|---|
| openai/math 021a | excerto mecânico de `fontes-t225/openai-math/excertos/021a.excerto.txt` (786 linhas, `grep -c ""` equivalente no script); `lean-docs/021.md` | `[LIDO — excerto]` |
| Costello–Watts, arXiv:1208.5342v2 (2012) | extrato de T-226 (blocos "NNN|" do integral): introdução e referências. O publicado (Math. Comp. 84, 2015) **não foi lido** | `[LIDO — extrato do arXiv 2012]` |
| Hajdu–Saradha, pré-print | extrato de T-226. O publicado (Math. Comp. 81, 2012) **não foi lido** | `[LIDO — extrato do pré-print]` |
| Ziller 2019, arXiv:1903.11973v2 | extrato de T-226: Tabela 2 e definições | `[LIDO — extrato]` |
| Ziller–Morack 2017, arXiv:1611.03310v2 | extrato de T-226: Tabela 1 e definições | `[LIDO — extrato]` |
| Iwaniec 1978 (Demonstratio Math. 11) e Iwaniec 1971 (Acta Arith. 19) | **nenhum texto** | não lido por ninguém neste projeto |
| Hagedorn 2009 (Math. Comp. 78) | **nenhum texto** (HTTP 403 em T-226) | vão, `OP-887` |

## 3. OP-883 — veredito do critério de morte

**Critério** (`OP-883`): *"Morre se o corpo de Iwaniec 1978 (Demonstratio Math. 11, 225-231), lido por quem executar, provar"* `h(k) ≪ k^2`.
**Não testável com este bundle**: o corpo de Iwaniec não está em nenhum arquivo. O que o bundle permite
testar é a versão da tarefa (`tarefa.md`): *"o texto-alvo ja trouxer a correcao"*.

- Draft ainda traz `decreasing` na l.76 e `was proved by Iwaniec` na l.178; zero comentários `%` de errata
  (`verifica-t232.js` seção C). **Critério da tarefa não disparou.**
- **(b) `decreasing`.** A tabela das l.59-68 dá `K_crit/n²` = 0.5833, 0.5102, 0.5156, 0.4815, 0.4500, 0.4711,
  0.4541, 0.4400, 0.4325, 0.4112 para n = 6, 7, 8, 9, 10, 11, 14, 15, 20, 25. Duas subidas entre linhas
  consecutivas: n = 7 → 8 (+0.0054) e n = 10 → 11 (+0.0211). Os extremos citados no texto (0.583 e 0.411) estão
  certos. As 10 linhas (B, K_crit, j) casam 10 de 10 com a série publicada que T-226 extraiu (`razao-k2.txt`:
  `B = p_k`, `j = h(k)`, `K_crit = h(k) − 1`); nessa série, k = 6..54, a razão sobe em 13 de 48 passos, com
  máximo 0.5833 (k = 6) e mínimo 0.2939 (k = 54). Leitura: a tendência é de queda, o passo a passo não é. A
  frase da l.76 é falsa lida como "monótona" e verdadeira lida como tendência; o texto não diz qual.
- **(a) Atribuição a Iwaniec.** As três fontes lidas atribuem a ele cota **com fator logarítmico** e
  discordam no expoente do log (detalhe em `nota-datada.md` §1). Nenhuma das linhas lidas atribui a ele
  `O(n²)` sem log. É afirmação sobre três extratos (denominador: 786, 217 e 270 linhas; `Iwaniec` aparece em
  6, 3 e 2 linhas; controle positivo: a mesma RegExp as reencontra), não sobre a literatura nem sobre o
  corpo de Iwaniec. **A linha 178 do draft, tal como escrita, não tem apoio nas três fontes lidas;** isso não
  prova que esteja errada (portador: `propostas.md` 1).
- Efeito lateral que sustenta o draft: o `bibitem` Iwaniec78 do draft (Demonstratio Math., 11:225–231, 1978)
  é o mesmo trabalho que 021a chama de [15] e Costello–Watts de [4]. Hajdu–Saradha citam **outro** (1971).

## 4. OP-886 — veredito do critério de morte

**Critério** (`OP-886`): *"Morre se Bacias §14, primos_gaps/RESUMO.md e complexidade_np_bacias_crt/RESUMO.md ja citarem Ziller ou Hagedorn junto de K_crit(97)"*.

**Não disparou.** `Ziller|Hagedorn|Morack|Costello|Hajdu|Saradha`: 0 linhas nos três textos legados
congelados (RegExp do Node; denominador 3 arquivos, 936 linhas; controle positivo: a mesma RegExp
reencontra `Hajdu` no draft). Tentativa de refutar o zero em prosa sem o nome: 4 linhas devolvidas
(Bacias l.669; `primos_gaps/RESUMO.md` l.53 e l.59; `complexidade/RESUMO.md` l.48), todas pedidos de
comparação **futura**, nenhuma cita o valor. A varredura é sobre as cópias de `fontes-legadas/` no bundle;
o lado `research/` (PSQ) não foi varrido porque não está no bundle (guarda de dual-write).

- Valor: Ziller Tab. 2 l.544 `25 97 113 258 258`; Ziller–Morack Tab. 1 l.1323 `25 97 258 128 4` e
  2·128 + 2 = 258; `p_25 = 97`. Logo `K_crit(97) = 257`, igual ao 257 da l.68 do draft.
- A ponte `K_crit(B) = j(P_π(B)) − 1` e as ressalvas (pré-print, CP-SAT não auditado, ponte vale para a
  definição escrita de Bacias §2) são as de `RES-T-226` §3 e `RC-T-226` A1–A3, herdadas na nota.
- Itens de Bacias além de §14 que a nota cobre: l.653 (já não reivindica valores exatos; não é tocada), l.669
  (limitação "comparação com literatura") e l.687 (solver SAT/ILP para K = 260). A l.687 pede o que a
  tabela dá: com `K_crit(97) = 257`, nenhuma cobertura de comprimento 258 ou 260 existe (restrição de uma cobertura de
  K posições a K−1 continua cobertura). Isto é consequência lógica condicional à tabela, não medida do lab.
- O que a nota **não** diz: que o lab tenha provado UNSAT, que `K_crit(97) ≥ 257` seja falso, ou que o código
  do CP-SAT reproduza a tabela.

## 5. OP-888 — veredito do critério de morte

**Critério** (`OP-888`): *"Morre se a revisao de T-226 derrubar a leitura h(25) = 258 de Ziller Tab. 2"*. A revisão de T-226 (`RC-T-226`) não a derrubou (item (2) do parecer);
`verifica-t232.js` seção D relê a linha e a identidade de Ziller–Morack. **Não disparou.** Critério da
tarefa (T-225 já com errata da célula?): na cópia congelada, a célula `021 × O1-d` é `complementada`, e nenhuma linha com `O1-d`
em `RES-T-225`, `RC-T-225`, `tarefa.md` ou CSV declara errata (seção E).

- **Limite da classe, declarado.** `perde-precedencia` em T-225 é definida para afirmação que *"reivindica
  originalidade ou novidade"*; a célula trata o valor como hipótese aberta e Bacias l.653 diz que o trabalho não
  reivindica valores exatos. A classe pedida por `OP-888` é adotada, o rótulo rival `superada` (tratar como aberto o que
  está publicado) é nomeado, e a consequência de contagem é a mesma (`nota-datada.md` §3).
- **Contagens de T-225:** de 7 `complementada` para 6, de 0 `perde-precedencia` para 1; células em
  `superada|contradita|perde-precedencia` de 8 para 9; a célula é frente C/G "registrada, nao conta", então o
  conjunto que conta para o critério de T-225 (só `003×O6-a`) não muda.
- **Onde aplicar:** nenhum lugar em `T-225/outbox/` (concluída, imutável). Relação em `OP-888` e ponteiro no
  overlay de Bacias (`nota-datada.md` §3). Não há superfície própria da tabela de T-225; isso fica registrado,
  não resolvido aqui.

## 6. Controles

- **Ground truth:** `π(10⁶)`, `π(10⁷)`, `p_25 = 97`, `π(97) = 25` (seção A).
- **Verbatim:** 61 trechos registrados (seção B) mais 33 citações em itálico com aspas (seção B2); a saída tem
  uma linha por trecho.
- **Zeros com denominador e controle positivo:** OP-883 (6/3/2 linhas, controle `Iwaniec` nas três fontes), OP-886
  (936 linhas, controle `Hajdu`), OP-888 (6 linhas com `O1-d` no CSV de 138 células, 8 campos por linha).
- **Pontos de inserção do draft** (l.77 e l.179 em branco; l.76 e l.178 são os parágrafos citados): seção C.
- **O que o script não confere:** a estrutura dos três overlays PSQ (não estão no bundle; medida na montagem,
  instruções §2) nem a gramática das frases da nota.

## 7. Anomalias e limitações

- **Expoentes do log divergem** entre as três fontes (`nota-datada.md` §1). Não se resolve sem o corpo de Iwaniec.
- **1200 s contra 4 h:** a legenda do draft (l.71) e o texto de Bacias (l.605) dão tempos diferentes para o
  TIMEOUT de K = 258. Registrado em `propostas.md` 2, não corrigido.
- **Superíndices dos extratos:** `k2`, `r2`, `log2` são expoentes perdidos por `pdftotext`; a nota os trata
  como leitura.
- **Tabelas publicadas são pré-print e cálculo, não certificado.** O valor 257 é condicional à correção delas.
- **A razão de 13 em 48 passos** vale para a série k = 6..54 que T-226 extraiu; não diz nada fora dela.
- **Lado `research/` dos PSQ** não verificado por script (guarda de dual-write); o integrador confere o
  ponto de inserção antes de aplicar (há 3 entradas de histórico em cada `.log.md` na montagem; outras tarefas podem ter acrescentado).

## 8. Propostas

Em `outbox/propostas.md` (2, ambas oportunidades): 1. vão de literatura, corpo de Iwaniec 1978 e 1971;
2. divergência 1200 s contra 4 h no TIMEOUT de K = 258.

## 9. Transferência

**A estrutura abstrata deste resultado se aplica a outra frente? Sim, em um ponto.** Estrutura: texto interno
que atribui "validado/provado por Autor X" um resultado cuja forma publicada tem outra forma (aqui, fator log).
Frentes candidatas: qualquer atribuição de cota a um autor nos artigos de `artigos/` (a Frente C é o caso medido).
Custo: uma varredura de `proved by|theorem of|consistent with` nos `.tex`, seguida de leitura da fonte citada.
Risco de falsa analogia: aqui o corpo não foi lido; atribuição por terceiros pode divergir do original.
