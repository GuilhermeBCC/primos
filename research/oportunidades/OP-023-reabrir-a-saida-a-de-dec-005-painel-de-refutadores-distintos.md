---
id: OP-023
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: EXT-ZETA23 apendice C, registrado em research/evidencias/externas/ZETA23-anthropic-dois-tercos-linha-critica.md
criado_em: 2026-08-12
atualizado_em: 2026-08-12
---

# OP-023 — reabrir a saida A de DEC-005: painel de refutadores distintos com modo de falha atribuido

## Oportunidade

DEC-005 fechou a condicao 3 de AGENTS.md 2.5 em UM refutador mais um auditor de rito, e deixou a saida A — construir o segundo refutador — declarada como disponivel e nao construida. O apendice C do resultado externo descreve o desenho oposto e com resultado: revisores adversariais CEGOS entre si e cegos ao agente que reivindicou, cada um com um MODO DE FALHA ATRIBUIDO (localizacao, lado dos primos, algebra linear, aproximacoes tecnicas) em vez de "confira a prova", mais um agente que reprova o passo-chave a partir do enunciado apenas. E o registro externo diz que uma sessao anterior produziu 106 candidatas e que TODAS cairam nessa revisao. A pergunta falseavel: neste projeto, um segundo revisor com modo de falha distinto acha o que o primeiro nao achou?

## Por que vale

DEC-005 baixou a barra escrita e declarou o que ficou desprotegido: erro de merito que um unico critico nao enxerga atravessa. A decisao foi tomada com o argumento de que a redundancia nao existia e cria-la e decisao separada — nao com medida de quanto ela renderia. Esta oportunidade produz a medida. Se render pouco, DEC-005 fica confirmada por evidencia em vez de por conveniencia; se render muito, a barra volta a subir com numero na mao.

## Custo estimado

Medio, e o dado ja existe: as 8 tarefas concluidas (T-008..T-015) tem parecer critico registrado em research/revisoes/ e entrega em research/entregas/. Da para rodar revisores com modo de falha atribuido sobre entregas JA julgadas e comparar o que aparece. Nao exige pesquisa nova nem execucao numerica.

## Critério de morte

Rodar N >= 3 revisores com modos de falha distintos e atribuidos sobre as 8 entregas concluidas, cegos ao parecer critico original. Se NENHUM achado novo de severidade bloqueante ou maior aparecer alem do que o critico unico ja registrou, a saida A nao se justifica nesta escala: a tarefa falha pelo proprio criterio e DEC-005 fica confirmada empiricamente. Achado novo so conta se nomear a linha da entrega e o modo de falha — "eu teria olhado diferente" nao conta.

## Busca de duplicata

DEC-005 e a origem e esta registrada; ela declara a saida A aberta e nao criou oportunidade para ela — este e o item que faltava. Busquei quorum, refutador e adversarial em research/oportunidades/*.md: nenhuma ocorrencia.

## Decisão

**Executada em 2026-08-15. O painel rodou, e a saída A se justifica — mas o formato do
ganho não é o que a oportunidade supunha.**

## O desenho

Três revisores independentes sobre as 8 entregas `T-008`..`T-015`, **cegos** ao parecer
único (`REVISAO-T008-T015.md`) e a `research/revisoes/`, cada um com **um** modo de falha
atribuído — o desenho do apêndice C do resultado externo, adaptado ao corpus deste projeto:

| revisor | modo de falha atribuído |
|---|---|
| 1 | **asserção de ausência** — *"não existe"* tirado de busca limitada |
| 2 | **escala e amostra** — conclusão fora do medido; números que não fecham |
| 3 | **procedência** — o artefato citado existe, diz aquilo, é o mesmo objeto? |

Regra dura da oportunidade aplicada: achado só conta se nomear **linha da entrega** e modo
de falha. *"Eu teria olhado diferente"* não contou.

## O resultado

**1 bloqueante, 4 maior, 2 menor.** O critério de morte exigia *nenhum* achado novo de
`bloqueante` ou `maior` — **não foi atingido**, e a oportunidade se sustenta.

| # | entrega | achado novo | sev. |
|---|---|---|---|
| 1 | `T-010:60` | *"artefato citado não existe no **repositório**"* — mas `auditar-escala.js:31` declara `BUSCA = ["obsidian"]` e a entrega não qualifica. Há `lib/`, `bin/`, `brain.js` e **61 `.cpp`** em `primesieve_src/` fora do índice | maior |
| 2 | `T-012:60` | dentro da seção que aplica o critério e declara *"causa (a) refutada"*, afirma *"1 feature e 34 features falham igualmente"* — e 10 linhas abaixo a entrega diz que 34 **nunca foi medida** | bloqueante |
| 3 | `T-012:24` | a linha `cross_validate_W3` é rotulada *"7 (outro conjunto)"*, mas `selected_fnames` é **item por item idêntico** ao de `cross_validate_7feat`. O que muda é o split: 7/3 contra 14/5 — e a tabela apresenta as linhas como comparáveis | maior |
| 4 | `T-012:43-45` | *"falha em todo o intervalo — de 1 a 34 features"*: 19 das 34 unidades nunca foram medidas | maior |
| 5 | `T-012:15` | *"critério declarado pelos próprios scripts: resíduo < 10,0"* — dois imprimem 10,0 e **decidem por 15,0**; um imprime 5,0 e decide por 10,0; dois não declaram critério | menor |

Conferi por leitura direta os dois fatos que sustentam os achados 1 e 3: `BUSCA = ["obsidian"]`
está na linha 31, e os dois arrays `selected_fnames` são idênticos item por item.

## O que a medição de fato mostra, e contraria a expectativa

**Zero achados novos nas entregas que o crítico único aprovou de saída** — `T-009`, `T-011`,
`T-013`. As aprovações dele **resistiram** aos três modos de falha. O revisor 3 chegou a
reexecutar `auditar-escala.js` e `detector-tautologia-v2.js` e reproduziu as tabelas
publicadas; conferiu `TEOREMA_COMPLETUDE.md` §6 e §8 linha a linha; recalculou o fit de
`T-008`. Tudo bateu.

**Todos os achados novos caíram em entregas que o crítico já tinha engajado** — `T-010`
(reprovada por ele) e `T-012` (aprovada com lacuna declarada por ele). E o mais caro,
`T-012:60`, é **resíduo do conserto dele**: ele exigiu que a lacuna fosse declarada, ela foi
declarada na linha 70, e a **afirmação contrária na linha 60 ficou de pé**. A entrega hoje
afirma e nega a mesma coisa em dez linhas.

**Portanto a resposta à pergunta falseável da oportunidade** — *"um segundo revisor com modo
de falha distinto acha o que o primeiro não achou?"* — é **sim, mas achando mais no mesmo
lugar, não em lugares novos**.

## O que isso recomenda, com número

A saída A **não** se justifica como rede larga sobre tudo: 3 revisores, 8 entregas, ~320 mil
tokens de subagente, e nenhuma aprovação derrubada. Justifica-se como **segunda passada sobre
entrega corrigida** — que é onde 4 dos 5 achados apareceram, e onde vive a classe
`residuo-de-conserto` que este projeto já nomeia.

Isso é mais barato que a saída A original e ataca o que a `DEC-005` deixou desprotegido:
*"erro de mérito que um único crítico não enxerga atravessa"*. Medido: o que atravessa não é
o erro que ele não viu — é o **pedaço do erro que ele viu e mandou consertar pela metade**.

## Um achado sobre mim, que o painel pegou

O revisor 3 encontrou `T-014:46` citando a linha 100 do `REGISTRY` como `✅` quando ela hoje
é `❌ R-09` — porque **eu a editei ontem**, no commit `9c0c376`. A citação era exata quando
escrita. Não é defeito da entrega; é entrega correta desatualizada por ação minha, e nenhum
processo estava olhando para isso. Fica registrado.

## Consequências

- `auditar-escala.js` passou a nomear o escopo: a mensagem diz *"não encontrado sob
  obsidian/ (escopo da varredura, não o repositório inteiro)"*. Mesma classe do defeito da
  negativa em `preparar-linhagem.js`, consertado hoje — **duas ferramentas afirmavam sobre o
  mundo o que só sabiam da varredura**;
- os quatro achados sobre `T-012` viraram oportunidade própria, porque a entrega tem dono e
  não sou eu;
- **`DEC-005` não é revertida.** O painel não derrubou aprovação nenhuma. O que ele mostra é
  onde uma segunda passada rende, e isso é decisão de desenho do dono, agora com número.
