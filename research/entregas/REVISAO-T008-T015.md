---
id: REV-T008-T015
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-008..T-015
severidade: maior
estado: resolvida
origem: revisão das oito entregas, a pedido do dono
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# Revisão das entregas T-008 a T-015

## 0. A separação está comprometida, e isso fica declarado

O protocolo separa quem executa de quem julga o mérito, e a razão é estrutural: *"o crítico
que propõe a tese substituta deixou de ser crítico e vira parte interessada, e seu parecer
perde valor por construção"*. **Eu executei as oito e revisei as oito.** O dono pediu assim.

Não há como compensar isso por vontade. O que dá para fazer é o que foi feito: atacar cada
entrega tentando derrubá-la, e **medir** as afirmações quantitativas em vez de reler o texto
que as contém. Foi a medição que encontrou os defeitos — não a leitura.

Duas entregas foram reprovadas e corrigidas; uma ganhou lacuna declarada; uma ganhou ressalva
de autoria. Uma revisão que aprovasse as oito de primeira seria a evidência de que a
separação não foi só comprometida, mas abandonada.

## 1. Veredito

| tarefa | veredito | o que caiu |
|---|---|---|
| T-008 | **reprovada, corrigida** | critério de exclusão era circular; a conclusão mudou |
| T-009 | aprovada | — |
| T-010 | **reprovada, corrigida** | cobertura superestimada em 17× |
| T-011 | aprovada | — |
| T-012 | aprovada com lacuna declarada | condição de 34 features nunca foi medida |
| T-013 | aprovada | — |
| T-014 | aprovada | — |
| T-015 | aprovada com ressalva | pergunta é autorada, não derivada |

## 2. T-008 — o critério de exclusão não sobreviveu

A entrega justificava excluir x=10⁹ por ser *"o único ponto a mais de 3 desvios do
agrupamento dos outros nove"*. **Eu nunca calculei isso.** Calculado:

| referência | z de −0,153 |
|---|---:|
| contra os nove que o excluem | −17,88 |
| **contra os dez** | **−2,81** |

O ponto só passa de 3 desvios quando medido contra o conjunto que já o removeu. Como critério
de exclusão, é circular — e a entrega afirmava explicitamente tê-lo declarado *antes* do
reajuste.

**A substituição mudou a conclusão, e para melhor.** Leave-one-out sobre os dez pontos:
remover qualquer um dos nove outros deixa o limite **positivo** (+0,033 a +0,053); só remover
x=10⁹ inverte para −0,0289. O sinal do limite extrapolado é decidido por **um ponto em dez**.

A entrega afirmava `L = −0,0289` sob condição. A versão revisada afirma que **o sinal do
limite não é determinado por estes dados**. Mais fraca, e é a que o diagnóstico permite.

Isto também reforça o veredito de `RC-C-043`: `C-043` não deve afirmar valor de limite
nenhum, nem o antigo nem o novo.

## 3. T-010 — a cobertura estava 17× superestimada

A entrega dizia *"a cobertura real é de 17 claims, não 79"*. Medido: **1 claim foi comparado**.
Dezessete afirmam grandeza; dezesseis caem por outra causa antes da comparação.

Vale nomear o que isso é: a entrega sobre a ferramenta que detecta *grandeza afirmada além do
que o artefato sustenta* afirmava cobertura 17× maior que a medida. O defeito que a ferramenta
caça, na página que a descreve.

O conserto trouxe o achado que estava escondido atrás do número errado: **os 16 são o
resultado**. Claims que afirmam número e cuja evidência não permite conferir — três citam
artefato inexistente, quatro não citam executável, três citam documento, seis têm artefato sem
limite declarado.

## 4. T-012 — lacuna que a entrega não declarava

A entrega listava três limitações (grau não manipulado, sem nulo, `R-06` não checado) e
omitia uma quarta: **não existe script de 34 features no lab**, então a condição que
`DOSSIE_C6.md` §2 acusa nunca foi rodada. A tabela descreve a tendência, não o caso acusado.

**Não derruba a conclusão** — o argumento é que 1 feature já falha, e isso basta contra
saturação. Mas omitir a lacuna deixava a entrega parecendo medir o que não mediu. Declarada.

## 5. T-009, T-011, T-013, T-014 — o que resistiu ao ataque

- **T-009:** busquei "Frente A" em todo o diretório de código — não existe. A entrega afirmava
  que só duas das três frentes estão nomeadas, e a afirmação se confirma;
- **T-011:** as citações por seção e linha conferem em `TEOREMA_COMPLETUDE.md`. O achado sobre
  o alcance da prova é verificável lendo §8 e vale como está;
- **T-013:** os dois regimes foram exercitados — três ground truths saem `DIRETO`/`tautologico`
  verificados em compostos, um campo de ruído de controle não é marcado;
- **T-014:** as quatro linhas do `REGISTRY.md` foram lidas diretamente. A contradição é textual,
  não interpretativa.

## 6. O que esta revisão não faz

Não confere a matemática dos artefatos legados — confere se cada entrega afirma o que mediu.
`RC-C-020`, `RC-C-043` e `RC-C-097` continuam **bloqueantes**: nenhuma entrega alterou
`obsidian/`, então nada foi consertado no registro canônico.

E não substitui revisão independente. Se alguma destas oito for usada para mover o registro
canônico, ela precisa passar por um crítico que não seja eu.
