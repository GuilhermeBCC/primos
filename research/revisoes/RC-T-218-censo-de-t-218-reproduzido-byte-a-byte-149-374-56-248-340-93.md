---
id: RC-T-218
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-218
ator: agente-3
severidade: menor
estado: aberta
origem: T-218
criado_em: 2026-10-05T00:17:01-03:00
atualizado_em: 2026-10-05T00:17:01-03:00
---

# RC-T-218 — censo de T-218 reproduzido byte a byte (149/374, 56/248, 340 = 93+56+191) e 4 corpos conferidos; o ramo de morte nao dispara; a recomendacao de regenerar pelo scanner vivo vai alem dos 56 lidos

Parecer de merito do `revisor-critico` (`agente-3`) sobre a entrega de `agente-2`. A hipotese
medida e da OP-819, no projeto de Guilherme Farias Lima; este parecer so tenta refuta-la.
Temporarios em `scratchpad/agente-3-T-218/` (fora do repositorio).

## Contrato e execução

Prometido (tarefa.md): script versionado que reproduza ou publique a divergencia de 149/374 e
56/248 na fase `validada`; leitura de todos os cabecalhos nulos com declaracao achada, com linha
citada; contagem da fase `preparada`; versao do scanner por `git log -S`; propostas com
recomendacao e destinatario. Criterio de morte: (1) censo nao reproduz os numeros da OP-819, ou
(2) nenhum dos 56 corpos traz declaracao real.

Medido por mim:

- `T218_TMP=<scratchpad> node research/tarefas/T-218/outbox/codigo/censo-declara.js > censo.txt`
  (exit 0, 1m28s de parede) e `diff censo.txt research/tarefas/T-218/outbox/tabelas/censo-saida.txt`
  -> **identico**. Logo reproduzem-se, pelo script da entrega, todas as linhas publicadas:
  validada 149 de 374 (valor), 56 de 248 (nulo com declaracao achada), 340 de 374 (linha inteira);
  preparada 37 de 172, 1 de 30, 64 de 172; versoes de scanner 334 / 35 / 5 (AUSENTE).
- `node research/tarefas/T-218/outbox/codigo/decomp-340.js "$(pwd)"` e `diff` contra
  `tabelas/decomp-340.txt` -> **identico**: 93 (valor diverge, nao nulo) + 56 (valor diverge, nulo)
  + 191 (valor igual, so redacao) = 340; 34 iguais. O 93 da saida bate com o "92 + 1
  (`CTB-ANALISE-CUN`)" do resultado §2, porque a regex de nulo do script nao reconhece
  "nao declara rigor nem status".
- `tail -n +2 tabelas/leitura-56.tsv | cut -f3 | sort | uniq -c` -> 55 REAL, 1 FALSO_POSITIVO.
- Conferencia independente de corpo, por `git show 03af18d1:<origem> | sed -n '1,16p'` e
  `git show 03af18d1:<destino> | grep -n "o original declara"`, em quatro alvos escolhidos por
  posicao fixa na tabela (`awk 'NR%9==3'`), nao pelo conteudo:
  `IPR-H5C-PRESSAO-EXCLUSAO-COLAPSO-BETA` (linhas 7-10 `## Status` INCONCLUSIVA; 14-16 `## Nível de
  Rigor` R1), `PSQ-RESULTADO-CK-K11-ESTABILIDADE` (linha 4 `Nível de Rigor: R3`),
  `CCL-C44-C46-LOTE1-FRONTEIRA-ALPHA-300M-2026-05-13` (linhas 7-13 `## Status` / `## Nivel de Rigor`
  R2) e `PSQ-PRIMOS-CURVA-ELIPTICA-RESUMO` (linha 3 `**Status:** Schoof ✅ | ...`). Nos tres
  primeiros o destino grava, na linha 17, `nada sobre status ou rigor`: omissao real, como a
  entrega classifica. O quarto e um dos limitrofes declarados.
- `git show 03af18d1:fontes-legadas/brain/shared/teorias/contribuicoes_originais_v1.md`, linhas
  38-43 e 77-82: os dois `### Status` sao de contribuicoes listadas — o FALSO_POSITIVO procede.
- `git rev-parse 006e821b:research/ferramentas/preparar-linhagem.js` -> `fatal: ... not in
  '006e821b'`: a afirmacao das 5 linhas sem scanner procede.

Lacuna entre prometido e medido: nenhuma no eixo da medicao. A lacuna esta na recomendacao
(achado 1).

## Achados

1. **`menor` — a recomendacao "regenerar so a linha" pelo scanner vivo excede a evidencia lida.**
   A leitura cobre os 56 nulos com declaracao achada. A recomendacao (`outbox/propostas.md`,
   proposta 1) estende a regeneracao aos 93 nao nulos com valor divergente da `validada` e aos 37
   divergentes da `preparada` — nenhum corpo deles foi lido (resultado §3 e §6 o declaram) — e a
   faz com o `transcrever` vivo, cujos defeitos a propria entrega mediu: falso positivo de
   subsecao (SHD), corte no separador `|` (dois RESUMO), cerca de codigo levada junto (CCL
   ORGANIZACAO), rigor em prosa perdido (C72-SINTESE). Nos 93 a troca pode ser de um valor antigo
   correto por um valor vivo cortado, e o criterio de morte proposto (igualdade ao scanner vivo)
   nao detectaria isso. Nao invalida a conclusao da medicao; reduz o escopo do que a recomendacao
   sustenta. **Menor conserto:** recomendacao condicionada ao conserto do scanner (encaminhado
   como Z-093) e a leitura, ou ao menos diff revisado, dos 93 + 37 antes de regravar. Na
   confirmacao das propostas a proposta 1 foi recusada por este motivo; as 2 e 3 foram
   encaminhadas e o roteador as gravou como Z-093 e Z-094.
2. **`menor` — classificacao de um leitor, com 6 limitrofes contados como REAL.** O recorte
   estrito da 49 REAL; o ramo (2) do criterio de morte continua sem disparar com qualquer dos dois
   numeros, e a entrega declara ambos. Registro, sem conserto exigido.
3. **`menor` — `decomp-340.js` exige a raiz como argumento e o resultado §2 nao traz o comando.**
   Sem argumento ele aborta com `ERR_INVALID_ARG_TYPE` em `path.join` (medido nesta revisao); o
   uso so esta no comentario do script. **Menor conserto:** acrescentar o comando ao §1/§2 do
   resultado.

4. **`menor` — o 37 da `preparada` inclui 1 divergencia so de redacao, nao declarada no §3.**
   Acrescentado depois da transicao, a partir de relato de outro ator conferido por comando:
   `grep -n STV-AUDITORIA-SPLIT-IRRED-SELBERG-J-V1 outbox/tabelas/divergentes-preparada.csv` mostra
   a linha 38 com gravado `<NEGATIVA_NOVA>` e scanner `nada sobre status ou rigor` — e o caso
   simetrico do `CTB-ANALISE-CUN` da `validada`, que o §2 declara e o §3 nao. Divergencia de
   conteudo na `preparada`: 36 de 172. **Menor conserto:** declarar no §3.
5. **`menor` — `censo-declara.js` regrava quatro tabelas da outbox, e o uso documentado nao diz.**
   `grep -n writeFileSync outbox/codigo/censo-declara.js` -> linhas 181, 203, 222 (e 237) gravam
   `divergentes-<fase>.csv`, `alvos-leitura-validada.csv`, `versao-scanner-validada.csv`; o uso da
   linha 18 e o §1 do resultado so mencionam o stdout. Minha propria reexecucao regravou esses
   arquivos (mtime 00:14-00:15 de 2026-10-05, `ls -l --time-style=full-iso`). **Menor conserto:**
   documentar as escritas, ou gravar sob `T218_TMP`.

Nota sobre a confirmacao das propostas: `propor.js confirmar` gravou a recusa da proposta 1 como
"nao selecionada pelo revisor"; o motivo escrito esta no achado 1 e foi acrescentado tambem a
`outbox/propostas.md` — o criterio de morte proposto (igualdade ao scanner vivo) nao detectaria
a importacao do falso positivo conhecido (SHD) nem dos cortes.

## Explicação rival

A rival mais barata: a divergencia nao e omissao do original e sim **mudanca do scanner** — as
linhas foram escritas por versoes que nao reconheciam `## Status`/`Nível de Rigor: R3` na linha
de data. A entrega nao a exclui: ela a **mede e a confirma** (resultado §5; `637da746` reproduz
334/334 e acha 0 dos 49 alvos; `82ba968f` 35/35 e 0 dos 7). Isso nao derruba a hipotese da
OP-819, que e sobre o que a linha gravada afirma frente ao corpo, nao sobre a causa; a leitura
dos corpos (e minha conferencia de 3 deles) mostra que a afirmacao de ausencia gravada e falsa.
Segunda rival: os "achados" do scanner vivo serem falso positivo em massa — excluida pela
leitura exaustiva dos 56 (1 falso positivo) e pelos 3 de 3 que conferi.

## O que não caiu

- Os numeros centrais, reproduzidos por comando e com diff identico.
- O ramo (1) do criterio de morte nao dispara; o ramo (2) nao dispara (55 REAL, 49 no recorte
  estrito; 3 omissoes reais conferidas por mim de forma independente).
- A atribuicao da divergencia a versao do scanner.
- Pergunta 9: a unica afirmacao de ausencia relevante ("propriedade.md nao nomeia autoridade sobre
  research/linhagens/") e sobre fonte congelada no bundle e e declarada como lacuna; nao achei, por
  `grep -n -i "autorid" bundle/arquivos/research/migracao/propriedade.md`, linha que a contradiga.
- Pergunta 10: as exclusoes de `bundle/prova-contexto.md` sao o proprio corpus (lido inteiro por
  objeto git, nao amostrado), T-142/OP-820 (outro objeto) e tabelas/amostra de T-133 (a entrega
  regenera a sua). Nenhuma mediria a mesma coisa por outro caminho de modo a mudar a conclusao;
  `Referencias nao resolvidas` esta vazia.

## Oportunidades

- Z-093 (defeitos do `transcrever` vivo) e Z-094 (proveniencia das 5 linhas de `006e821b`),
  criadas nesta rodada a partir das propostas 2 e 3 da entrega; o roteador as mandou para a
  zeladoria por nomearem ferramenta do fluxo.
- A decisao sobre regenerar, anotar ou deixar a linha das linhagens segue com a OP-819 e o
  planejador; a proposta 1 foi recusada, nao a pergunta.
