---
id: OP-168
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: auditoria externa por harness de descoberta (repositorio descobrir-algo-novo, experimento claim_deficit_denominador.py), 2026-08-18
destino: lab
criado_em: 2026-08-18
medido_em:
  - research/labs/inevitabilidade-estrutural-primos-ramsey/lab.md@e9b791a7ef11
atualizado_em: 2026-08-31
---

# OP-168 — o unico candidato a fechar o denominador do delta_k conta d-fatores, nao cliques

## Oportunidade

`arXiv:2508.18731` — que `lab.md` nomeia como *"o único candidato conhecido a cobrir o
denominador"* e cuja leitura é o item (i) do critério de encerramento — **conta outro
objeto**: é *Asymptotic enumeration of graph factors by cumulant expansion* (Isaev–McKay,
26/ago/2025), sobre **d-fatores e subgrafos com sequência de graus dada**. As palavras
`clique`, `triangle` e `subgraph count` não aparecem. O regime está certo (o abstract diz
*"the average degree can be any power of n and the variation in degrees can be very
large"*); o objeto contado, não.

E a afirmação *"`<N_k(nulo)>` não tem assintótica publicada conhecida"* sobrevive **pela
metade**: vale para **precisão de expansão**, e **não vale para ordem principal**.

## Por que vale

O item (i) do portão de encerramento pede ler `2508.18731`. Está lido: **não cobre**. Gastar
a última tentativa do Artigo 6.3 esperando que ele feche o denominador é gastar a tentativa
no lugar errado, e é a única que resta nesta linha.

**O que fica no lugar.** A distância medida até a meta é de **exatamente 1 átomo** no corpus
que inclui `2508.18731`: a probabilidade **conjunta** das `C(k,2)` arestas do clique,
uniforme sobre os `C(n,k)` conjuntos. A rota padrão é a razão de duas instâncias do Teorema
1.2 — hospedeiro `K_n` contra `K_n` menos as arestas do clique, com a sequência de graus
deslocada. Ela não está publicada, e é ela que decide se o vão fecha.

**O paper que faz o que a linha procura, e que `lab.md` não nomeia:**
Greenhill–Isaev–McKay, *Subgraph counts for dense random graphs with specified degrees*,
`arXiv:1801.09813`, CPC **30** (2021) 460-497 — conta cópias esperadas de um grafo dado num
grafo aleatório uniforme com sequência de graus. **Hipótese conferida na fonte:**
`d_j = λn + O(n^{1/2+ε})`, com `λ` afastado de 0 e 1 — quase-regular. **Exclui por enunciado**
o regime `Θ(n)`-heterogêneo da linha. Os dois papers existem: um tem o regime e não o objeto,
o outro tem o objeto e não o regime.

**Duas linhas resolvem mais que a última tentativa, e são baratas:** (a) **`TCG_n` é o grafo
de coprimalidade `C_n`?** Tóth 2002 conta k-uplas **coprimas**, e o crédito do numerador
depende disso; (b) **o nulo é duro ou mole?** Squartini et al. (2015) provam que os dois
**não** são equivalentes sob restrição de graus, e `lab.md` diz apenas *"graus preservados"*.

## Custo estimado

**Zero para o que já está feito**: os dois enunciados foram conferidos em fonte primária
(arXiv), e a medição está em `claim_deficit_denominador.py` — 9 metas, 3 corpora, 27
configurações, auditor independente por subprocesso com `rc=0` em 27/27.

**Baixo para (a) e (b)**: são duas frases a escrever no `lab.md`, sem computação.

**Alto e não estimado para a rota do átomo conjunto**: é matemática nova, não leitura.

## Critério de morte

Esta oportunidade morre se qualquer um destes for exibido:

1. um enunciado em `2508.18731` que entregue contagem de **cliques** (ou de cópias de um
   subgrafo fixo) — bastaria uma seção que eu não tenha lido; o teste é ler o PDF completo,
   custo de uma sessão;
2. um teorema publicado que dê `<N_k>` sob preservação de graus com heterogeneidade `Θ(n)`
   e **erro relativo controlado** — isso mataria também a metade da frase do lab que ainda
   sobrevive;
3. evidência de que a linha nunca precisou de precisão de expansão, e ordem principal basta
   para a leitura binária declarada viva — nesse caso Chatterjee–Diaconis–Sly 2011 já
   resolve, e o denominador deixa de ser portão.

## Busca de duplicata

Buscado em `research/oportunidades/` (rebusca no fechamento, conforme a lição registrada em
`OP-037`): `Isaev` → 0; `2508.18731` → 0; `denominador` → 0; `assintotica publicada` → 0;
`delta_k|deficit de clique` → **1**, a `OP-090`.

**`OP-090` foi ABSORVIDA por esta oportunidade em 2026-08-18** e removida do diretório;
o conteúdo íntegro dela está na seção *"OP-090 absorvida"* abaixo. Motivo da absorção: a
`OP-090` seria triada primeiro e decidiria, sozinha, se a linha `δ_k` está viva — sem o
achado de que o candidato do portão conta outro objeto. As duas decidem o mesmo destino.
**A dependência permanece: se a `OP-090` estiver certa, esta oportunidade perde o objeto.**

**Não foi buscado em `obsidian/`**, que é o projeto legado.

**Aviso de procedência, registrado porque uma rodada anterior errou exatamente aqui:** uma
primeira tentativa desta auditoria mediu a hipótese "H4", que vive no `README` **legado** em
`obsidian/`. O `lab.md` migrado declara que aquela exposição narrativa **não é** o objeto do
lab, e o resultado foi descartado sem virar oportunidade.

## OP-090 absorvida (2026-08-18)

**Esta seção é a `OP-090` inteira, movida para cá e depois removida do diretório.** A ordem
de triagem era o motivo: decidida sozinha, a `OP-090` pergunta apenas *"a linha está viva?"*
— e o curador responderia sem saber que o candidato do portão conta outro objeto. As duas
perguntas decidem o mesmo destino e agora chegam juntas.

**A dependência é real e está invertida em relação à ordem de leitura: se a `OP-090` estiver
certa e a linha `δ_k` estiver arquivada, o achado sobre o denominador não tem objeto.** Leia
esta seção antes do resto deste documento.

Metadados originais, preservados:

```yaml
id: OP-090
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: levantamento de estado dos labs, 2026-08-15
criado_em: 2026-08-15
atualizado_em: 2026-08-15
```

### OP-090 — lab.md da inevitabilidade trata delta_k como pergunta viva mas estado.md arquivou a linha em 2026-08-03 como ganho

#### Oportunidade (da OP-090)

`research/labs/inevitabilidade-estrutural-primos-ramsey/lab.md:20` (objeto formulado por
T-034 em 14/ago) apresenta `δ_k(n)` como pergunta viva, com fonte em `LOG_HISTORICO.md`;
mas `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/pesquisa/estado.md:13`
(2026-08-05) diz que **a linha H5/δ_k foi arquivada em 2026-08-03 como ganho** (negativo
limpo) e que a próxima ação é "formalizar H1/H2/H4 ou encerrar o lab — não há terceira
opção". Duas fontes divergem sobre o mesmo fato e nada as compara — e `LOG_HISTORICO.md`
é o arquivo de estados **superados** que o próprio lab manda não ler no ciclo normal.

#### Por que vale (da OP-090)

Se a divergência ficar, a esteira aceita tarefa sobre pergunta morta — o desperdício exato
que os 18 cancelamentos de OP-041 já custaram uma vez. E T-034 está em
`resultado_entregue`: o achado chega a tempo de o revisor da entrega usá-lo.

#### Custo estimado (da OP-090)

Pequeno: reformular o objeto do lab a partir de `estado.md` (H1/H2/H4, ou proposta de
encerramento), com histórico.

#### Critério de morte (da OP-090)

Comparadas as duas fontes, o objeto reformulado ainda citar `δ_k` como pergunta viva; ou
existir documento pós-2026-08-03 que reabra `δ_k` — nesse caso o defeito não existe e a OP
se recusa com esse motivo.

#### Busca de duplicata (da OP-090)

Buscado "delta", "inevitabilidade", "H5" na fila e em `research/oportunidades/`: nenhuma
OP trata da divergência. `δ_∞(3)≈0,9293` (Exp07) confere em
`obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp07_beta_model_core_resultado.md:25`
— o número é real; o que está em disputa é a linha estar viva ou arquivada.

#### Decisão (da OP-090)

Estava **vazia** quando a absorção ocorreu: a `OP-090` **nunca foi triada**. Nada foi
decidido por quem a absorveu — o autor de uma oportunidade não preenche `## Decisão`, e
quem escreveu esta linha é o autor da `OP-168`. A decisão sobre as duas continua inteira
com o planejador.

#### Histórico da OP-090, preservado

O arquivo de histórico da `OP-090` foi removido junto com ela; suas duas entradas ficam aqui,
porque procedência apagada é indistinguível de procedência que nunca existiu.

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-15 | sistema | levantamento de estado dos labs, 2026-08-15 | criacao | achado em levantamento de estado dos labs, 2026-08-15: lab.md da inevitabilidade trata delta_k como pergunta viva mas estado.md arquivou a linha em 2026-08-03 como ganho | 0c6467f2d2d1 |
| 2 | 2026-08-15 | arquiteto | dono mandou por ciencia na esteira, 2026-08-15 | extensao | o esqueleto gerado exige corpo preenchido antes da triagem; preenchidos pergunta falseavel, artefato com caminho, custo, criterio de morte e busca de duplicata a partir do levantamento de estado dos labs | e42a3906ec76 |

## Limitações declaradas

**O que NÃO foi conferido em fonte primária**, e esta lista vale mais que a tabela: se
`TCG_n` é `C_n` (o isolamento do experimento proíbe ler o lab, então a meta correspondente
**falha** com o átomo nomeado em vez de entrar como premissa silenciosa); a extensão do
argumento de graphon para `k` geral, lida só em resumo; e se `min/n` permanece afastado de
zero assintoticamente em `C_n` — a constante vale em todo `n` medido, e não é óbvia no
limite. `Liebenau–Wormald arXiv:1702.08373` foi lido e **descartado** (`α < 3/5`).

**Limitação do método, sem desconto:** o harness prova que a citação foi **declarada**,
nunca que ela é verdadeira. Num experimento cujo corpus inteiro é literatura, a honestidade
do corpus é do autor. Os dois enunciados que carregam esta oportunidade — `2508.18731` e
`1801.09813` — foram lidos no arXiv por duas pessoas independentes antes de serem escritos
aqui. O resto do corpus não teve essa conferência dupla.

**Isolamento:** o experimento leu apenas `research/labs/inevitabilidade-estrutural-primos-ramsey/lab.md`.
Não leu `pesquisa/`, `validacoes/`, `codigo/`, `LOG_PESQUISA.md` nem `LOG_HISTORICO.md` do
lab legado — logo **não sabe o que a linha já tentou**, e é possível que parte disto já
esteja registrada lá.

## Decisão

**Encerrada em 2026-08-31.** resolvida de verdade (absorve OP-090): confirmado em LOG_PESQUISA.md do lab legado (linha H5/delta_k arquivada por medida em 2026-08-03, N-008 desfecho C) que a divergencia era real -- lab.md tratava delta_k como viva. Encerrei LAB-INEVITABILIDADE-ESTRUTURAL-PRIMOS-RAMSEY por abandonada, satisfazendo o proprio criterio de encerramento pre-registrado (B-009: linha arquivada = abandonada). O achado de OP-168 sobre arXiv:2508.18731 nao cobrir o denominador fica sem objeto -- o denominador so importava com delta_k viva
