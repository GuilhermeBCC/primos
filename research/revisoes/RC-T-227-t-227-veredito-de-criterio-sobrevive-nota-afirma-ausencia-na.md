---
id: RC-T-227
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-227
ator: critico-T227-s1
severidade: bloqueante
estado: resolvida
origem: T-227
criado_em: 2026-10-09T20:07:56-03:00
atualizado_em: 2026-10-10T10:56:25-03:00
---

# RC-T-227 — T-227: veredito de criterio sobrevive; nota afirma ausencia na literatura e origem do 0,43 alem do que leu

## Contrato e execução

**Prometido** (`tarefa.md`): nota datada que rebaixa `K_crit ≈ 0.43·π(B)²` "validado analiticamente
(Iwaniec 1978)" a ajuste em faixa finita, nos textos da OP-877. Morte: os textos já declaravam a escala
como ajuste em faixa finita (B ≤ 97), sem pretensão assintótica.

**Entregue** (`RES-T-227`, `nota-datada.md`): critério não disparou; nota pronta para dois PSQ e o
dossiê C-020; R1.

**Lacuna.** O veredito do critério sobrevive. A nota, que é o que vai para a superfície canônica,
afirma duas coisas além do que foi lido (A1, A2).

## Achados

**A1 — bloqueante (pergunta 9).** `nota-datada.md` §1, último item: *"antes de 021 não havia cota
quadrática publicada"*. É afirmação de ausência sobre a literatura inteira, em voz própria, sem
marcador de profundidade ao lado (AGENTS.md §2.11). A única base é 021a §1 l.85-88 (excerto), e a
mesma linha da fonte congelada que a nota cita para outros dois trechos, `lean-docs/021.md` l.9, diz
*"The earlier quadratic bound is also retained as a separate statement"* — conferido por
`sed -n '5,12p'` sobre o bundle. A nota não confronta essa frase (pode ser versão anterior do próprio
021, pode não ser). Na mesma família: as três notas dizem que a validação "nunca teve a fonte que cita"
e não declaram, ao lado, que o corpo de Iwaniec 1978 não foi lido (o `resultado.md` §5.3 declara; a nota
aplicada não). A conclusão de §1 ("Validado analiticamente não se sustenta: antes de 021 …") apoia-se
nessa frase como escrita.
*Menor conserto:* atribuir a 021a §1 com `[LIDO — excerto]` ou cortar a frase; acrescentar "corpo de
Iwaniec 1978 não lido; atribuição de 021a" nas três notas. Portador: `OP-885`.

**A2 — maior (pergunta 8).** A nota diz que o 0,43 *"é ajuste empírico sobre 10 pontos com
B ∈ [13, 97]"*, mas o próprio `resultado.md` §5.2 diz que o 0,43 não sai de nenhuma leitura natural dos
10 pontos e que sua origem (CSVs, LOG l.6) fica não reconstruída. Fonte e entrega se contradizem.
A faixa B ≤ 97 sobrevive por outro caminho (LOG l.5, *"limites até B=97"*, transcrito em
`instrucoes.md` l.84; RESUMO l.46 pede B = 500, 1000 como próximo passo). Do mesmo tipo, menor: *"Os
únicos pares publicados no dossiê desta frente"* é ausência sobre o dossiê, cujos CSVs não estão no
bundle; qualificar como "no bundle congelado".
*Menor conserto:* trocar por "ajuste em dados com B ≤ 97; origem exata do 0,43 não reconstruída".
Portador: `OP-885`.

**A3 — menor.** §1: *"em B = 97 ele prevê 268,75 contra o K_crit(97) ≥ 257 da linha 23"*. Uma cota
inferior não contradiz 268,75. O contraste certo é com `K_crit = 257` da tabela do draft (l.68),
que cita j(97#) = 258 da OEIS (legenda da tabela, l.72).

## Explicação rival

Para "o critério não disparou": o vizinho que já declarava faixa (draft l.76, `n = 6..25`, *"has not
stabilized to a constant"*) dispararia o critério se contasse como "o próprio texto". Não dispara como
escrito: (i) o critério e a OP-877 nomeiam os quatro textos (RESUMO ×2, célula 116, dossiê), não o draft;
(ii) o draft não carrega 0,43 (seção E do script: zero linhas no draft); (iii) a mesma l.76 afirma
*"consistent with Iwaniec's theorem"*, então não é "sem pretensão assintótica". Os LOG l.5-6 também
não: a faixa está na linha dos dados, e a linha do 0,43 traz "validando os limites teóricos". Excluída.

Para "não há faixa nos RESUMO": a janela de ±3 linhas poderia perder declaração em prosa distante.
Refeito pelo crítico com regex mais largo sobre os dois RESUMO inteiros
(`grep -n -i -E "97|faixa|range|ajust|finit|empiric|empíric|assint|limite|n ?= ?25|π\(B\)"`, GNU grep
3.0; denominador 2 arquivos, 60 + 75 linhas por `grep -c ""`; controle positivo: a l.22 de cada um casa
`π\(B\)`): os únicos hits de faixa são `K_crit(97) ≥ 257` e a prova UNSAT de K = 258 em B = 97 — não
qualificam a escala. "Empiricamente" em l.37 do RESUMO de complexidade fala de alinhamento com Iwaniec,
não de faixa. Excluída.

## O que não caiu

- **Critério de morte:** não disparou, aplicado como escrito.
- **Números:** `node research/tarefas/T-227/outbox/codigo/verifica-t227.js` reexecutado pelo crítico,
  saída idêntica à `tabelas/verifica-t227.txt` (`diff`, "IDENTICO"), 0 falhas: c = 0.4246; razões
  0.5102 → 0.5156 (n = 7 → 8) e 0.4500 → 0.4711 (n = 10 → 11), não monótona; 0.43·625 = 268.75;
  0.43·669² = 192451; ground truth π(10⁶), π(10⁷) confere.
- **Verbatim:** 33 trechos conferidos por linha pelo script (seção B, todos OK; `grep -c "^OK "` na
  saída dá 37 = 33 da seção B + 4 controles positivos da seção C); conferi à mão 021a
  l.10, 61, 77-88, 730 e lean-docs l.9 por `sed`.
- **Lugar de aplicação:** legítimo. `FONTES-E-ESCRITA.md` §2 (l.33): legado "sem reescrita; apenas
  overlay/relacao"; os PSQ são equivalentes em `research/linhagens/psq/` (fase `validada` por
  `research/migracao/propriedade.md` l.199, l.248) e o dossiê C-020 é overlay; nada vai a
  `fontes-legadas/`; quem aplica é o integrador.
- **As duas leituras de 021** (assintótica contradita, cota superior confirmada) e a dedução
  `K_crit = j(P_k)−1 ≤ h(k)−1 ⇒ K_crit/π(B)² → 0` estão corretas, condicionais ao manuscrito, como a nota
  diz.
- **A atribuição de 021a a Iwaniec 1978** (`h(k) ≪ k² log² k`) está bem marcada como excerto na
  maior parte das notas; o defeito é só o de A1.

## Oportunidades

- `OP-883` (proposta 1, aceita): draft l.178 e l.76.
- `OP-884` (proposta 2, aceita): LOG/ROADMAP só no git.
- `OP-885`: conserto de A1/A2, portador do bloqueio.

## Nota datada 2026-10-10 — conferência da reentrega

Reentrega conferida por `critico-T227-s1`. `node research/tarefas/T-227/outbox/codigo/verifica-t227.js`
reexecutado: 0 falhas, saída idêntica à `tabelas/verifica-t227.txt` (`diff`), 42 linhas `OK`.

- **A1 caiu.** `nota-datada.md` l.57-61 e l.71-78: a frase de ausência saiu; a nota diz que **não**
  afirma ausência de cota quadrática antes de 021, confronta `lean-docs/021.md` l.9 e declara nas três
  notas que o corpo de Iwaniec 1978 não foi lido (l.58, l.115, l.168; `grep -n -E` sobre a outbox).
- **A2 caiu.** l.46-50, l.71-72, l.111, l.151: "ajuste em dados com B ≤ 97 (LOG l.5)", "origem exata do
  0,43 não foi reconstruída", "no bundle congelado de T-227".
- **A3 caiu.** l.55-56: 268,75 contra `K_crit = 257` do draft l.68.
- **Correção deste parecer:** a legenda da tabela com `j(97#) = 258` está na **l.71** do draft, não
  l.72 como escrito em A3 (`sed -n '70,73p'` sobre o bundle). O executor tinha razão.
