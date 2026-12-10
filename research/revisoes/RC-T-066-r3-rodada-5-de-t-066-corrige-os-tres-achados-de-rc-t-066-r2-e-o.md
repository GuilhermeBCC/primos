---
id: RC-T-066-r3
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-066
ator: sub-orq1210-b
severidade: menor
estado: aberta
origem: revisao critica da rodada 5 de T-066 (evento 000035)
criado_em: 2026-12-10T17:05:34-03:00
atualizado_em: 2026-12-10T17:05:34-03:00
---

# RC-T-066-r3 — rodada 5 de T-066 corrige os tres achados de RC-T-066-r2 e o nao-disparo sobrevive; restam residuos editoriais nas secoes 12-14 (linhas e prefixo citados ja nao reproduzem) e uma frase ambigua na 0.1

## Contrato e execução

**Prometido (devolução do evento 000032, item 7):** declarar o consumo raso como segunda escolha na §0.1 e reportar o realizado com e sem ele; restringir as frases de inversão das §0 e §10 à regra escolhida; corrigir a §0.2 (o `6` sem mistura), a §5.5 (`C-043` passa de contada-com-ressalva a não contada) e a §5.8 (o uso de `C-078` existiu); sem recontagem e sem abrir o corpus.

**Entregue e conferido por mim (comandos rodados em `research/tarefas/T-066/`):**
- `awk -v a=105 -v b=162 'NR>=a && NR<b && /raso/' outbox/resultado.md | wc -l` → `0`; controle positivo `/exclusão declarada/` na mesma faixa → `1`; `grep -nE '^## 1\.|^## 2\.'` → linhas 105 e 162. A entrega afirma a mesma medição e ela reproduz: o consumo raso não está no pré-registro, e a §0.1 agora o declara como escolha fora dele.
- O `awk` da §12.1 sobre `outbox/resultado.md` → `8 | C_r 2 | C_p 1`; `grep -c '^| [0-9]* | \`C-'` → `8`. A contagem não se moveu e a prosa bate com a tabela.
- `git show 206b62b5:research/tarefas/T-066/outbox/resultado.md`, linhas 26-31, traz a frase da rodada 1 que põe `C-043` dentro do `6` com ressalva; a §5.5 atual diz isso.
- A tabela da §0.1 (2 / 4 / 5 realizado; 3 / 5 / 6 com planejado) é a do achado 1 de `RC-T-066-r2` e a §0.2 lista as cinco contestáveis com o passo de cada uma, coerente com ela.
- Não abri o corpus (bundle exclui, por ordem do reescopo); as passagens citadas não foram relidas por mim, e as conclusões sobre elas valem por leitura da entrega e do parecer anterior, não por comando meu.

**Lacuna:** nenhuma que mude a conclusão. A conclusão agora é: o critério de morte não dispara na leitura realizada sob nenhuma combinação examinada (máximo 5), e o número `2` vale só sob duas escolhas declaradas. Isso cabe na evidência.

## Achados

### Achado 1 — `menor` — as §13 e §14 citam como verificáveis fatos que a reescrita desfez
A §14.1 diz que `head -c 40883 outbox/resultado.md | cmp -` contra a rodada 2 dá `PREFIXO_R2_IDENTICO`; hoje `head -c 40883 outbox/resultado.md | sha256sum` → `38d16696…` e não `28684b85…`, porque as §0, §0.1, §0.2, §5.5, §5.8 e §10 foram reescritas por ordem do evento 000032. A §13.3 cita "§0.1 (linha 39)" e "§5 (linha 190)"; no arquivo atual a tabela está na linha 732 como histórico e a §0.1 não está mais na linha 39. São registros datados (rodadas 3 e 4) e não se reescrevem; o defeito é só não haver nota dizendo que valiam para a versão anterior. **Menor conserto:** uma linha ao final dizendo que as §13 e §14 descrevem a versão de 2026-10-09 e que a identidade de prefixo deixou de valer com a rodada 5.

### Achado 2 — `menor` — frase ambígua na §0.1
*"Com o achado 4 de `RC-T-066`, cada célula cai 1. A última linha chega a 6 sem mistura"*: se cada célula cai 1, a última chega a 5. A §0.2 esclarece que o achado 4 fica fora e `C-013` segue contado, mas a §0.1 não diz. **Menor conserto:** escrever "sem o achado 4 (que fica fora desta rodada), a última linha chega a 6".

### Achado 3 — `menor` — a §9 segue com a dispersão `6/8 e 5/8`
A §12.2 já declara que ela ficou subdimensionada (a dispersão medida é `6` para `2`, faixa 1 a 6). Não altera conclusão; é o resíduo conhecido, declarado.

## Explicação rival

A mais barata: o `2/8` é propriedade das regras e não do corpus. A entrega agora diz isso na primeira página (§0, §0.1, §0.2, §10), com as duas escolhas nomeadas, a segunda marcada como fora do pré-registro, e a faixa defensável de 1 a 6. Está excluída como alegação oculta; permanece como limite declarado.

## O que não caiu

- o não-disparo do critério de morte na leitura realizada (máximo 5 de 8) sob as combinações nomeadas;
- o conserto dos três achados de `RC-T-066-r2`: achado 1 (segunda escolha declarada, `2` e `4` reportados, inversão restrita à regra escolhida), achado 2 (§5.5) e achado 3 (§5.8);
- a coerência aritmética (`8 | 2 | 1`, controles `6` e `8`);
- pergunta 9: a entrega não faz afirmação nova de ausência; os negativos seguem declarados como dentro do corpus congelado; pergunta 10: o parecer anterior já a examinou, e a rodada 5 não mudou o bundle;
- gate de tautologia: não se aplica, sem fórmula fechada.

Em parte? Nada do que o parecer achou invalida a conclusão; os achados são de registro.

## Oportunidades

Nenhuma nova. O caso de critério entrando na recontagem sem marca é evidência adicional para `OP-307`, já aberta. `OP-313` e `OP-831` seguem com o integrador; não movo nenhuma.
