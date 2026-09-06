---
id: RC-T-086
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-086
ator: codex-root
severidade: menor
estado: resolvida
origem: T-086, reproducao adversarial de 2026-08-25
criado_em: 2026-08-25
atualizado_em: 2026-08-25
---

# RC-T-086 — a etapa 6 se declara remedida e nao remedida na mesma saida

## Contrato e execução

`T-086` promete instalar no comparador real de `T-064` o mutante de uma edição
`carry = val // (p - 1)` e medir, em `p=7` e `p=11`, uma taxa estritamente entre zero e
`0,01`, com as contagens herdadas de `RC-T-083`: `13.320` e `3.690` em `1.982.700` pares.

Reproduzi o artefato com `python verificacao-kummer-estendida.py`, a partir de
`research/tarefas/T-086/outbox/codigo/`. A execução terminou com exit 0 em `260,83 s` nesta
máquina e devolveu exatamente `13.320/1.982.700 = 0,006718` para `p=7` e
`3.690/1.982.700 = 0,001861` para `p=11`. O mesmo comando preservou o baseline em
`9.913.500` pares e zero divergências, e as 14 âncoras terminaram `TODAS OK`.

O `rg -n "13320|3690|1982700|9913500|ESTADO T-086" outbox/tabelas/saida-verificacao.txt`
localiza as contagens e o veredito persistidos. O `sha256` do comparador congelado de
`T-064`, recomputado com `Get-FileHash`, é
`e326f0f99bf7d15b1dc9a79b2d7518f84305ead8dcfc52ae261087fb81dec847`, igual ao declarado
pela entrega. A lacuna encontrada não está nessas medições: está somente no rótulo da etapa
`[6]`.

## Achados

### Achado 1 — `menor` — a etapa `[6]` se intitula “remedida” e registra que não foi remedida

O stdout abre a seção com `[6] NAO COMPARADO -- remedido neste programa, nao herdado de
T-062`. Nas seis linhas seguintes, cada fonte aparece como `FONTE AUSENTE DO BUNDLE DE
T-086 -- nao remedido nesta rodada`; o resumo fecha com `6 de 6 fontes ausentes` e `a etapa
[6] NAO foi remedida nesta rodada`.

O comando `rg -n "\[6\]|remedido|nao remedido|fontes ausentes" outbox/tabelas/saida-verificacao.txt`
produz os dois enunciados incompatíveis no mesmo bloco. A própria seção 6 do resultado
descreve corretamente a ausência, portanto o defeito é de rótulo no stdout e não de
conclusão. Não invalida nenhuma quantidade de `[0b]` a `[5b]`.

## Explicação rival

A rival mais barata para a reprodução exata seria o programa apenas imprimir as contagens
esperadas herdadas de `RC-T-083`. Ela não sobrevive à leitura do código nem à execução: o
`rg -n "div_pm1|pares_pm1|ESPERADO_PM1|mut_carry_pm1"` separa acumuladores medidos dos
valores esperados usados no confronto, e o stdout traz distribuição completa, menor par
divergente e sentido de cada divergência. Esses dados adicionais não são determinados pelas
duas constantes herdadas.

Outra rival seria a edição do mutante ter deslocado o laço original. Ela cai no mesmo run:
o lado original continua com zero divergências em `9.913.500` pares e reproduz as 14
âncoras. O `rg -n "def val_p|def mut_carry_pm1|carry = val //"` mostra o mutante em função
nova, sem substituir `val_p`.

## O que não caiu

- As três cláusulas do critério de morte não disparam; contagem, denominador e taxa foram
  reproduzidos integralmente.
- O controle é não degenerado: quatro saídas distintas nos dois primos e primeiro par
  divergente nomeado.
- A divergência unilateral não é inflada a teorema; o resultado a registra como medição e
  limita a interpretação ao comparador de valores, nesses dois primos e nessa faixa.
- O rigor R2 cabe na evidência: enumeração determinística, duas configurações, ground truth
  e reprodução contra programa diferente; nenhuma promoção de claim é feita.
- O gate de tautologia não dispara: não há fórmula candidata para quantidade aritmética,
  mas comparação exaustiva de duas implementações e de um mutante explícito.
- A pergunta 9 do papel não dispara. Não há conclusão de ausência sobre artigo externo; a
  ausência do `labs_archive` é sobre o bundle local e vem com comandos e caminhos.
- O tempo desta reprodução (`260,83 s`) difere dos `157,54 s` entregues, mas a entrega
  proíbe comparação de desempenho entre máquinas e não extrai conclusão do tempo.

## Menor conserto

Trocar o cabeçalho da etapa `[6]`, no programa e na saída persistida, por algo sem a
contradição, por exemplo: `ETAPA TENTADA; 6 FONTES AUSENTES; NAO REMEDIDA NESTA RODADA`.
Não exige reexecutar a enumeração e não impede a passagem a conformidade, pois o parecer é
`menor`.

## Oportunidades

Nenhuma nova. As duas propostas de pesquisa criadas automaticamente como `T-108` e `T-109`
foram congeladas por `OP-378`. O defeito de caminho/fonte ausente fica absorvido pela família
`OP-174`/`OP-179`, e a reconciliação com `T-064` deve ser absorvida por `OP-284`.
