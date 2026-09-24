---
id: RC-T-182
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-182
ator: sub-agente-3-u
severidade: menor
estado: aberta
origem: T-182
criado_em: 2026-09-23T21:08:57-03:00
atualizado_em: 2026-09-23T21:08:57-03:00
---

# RC-T-182 — o criterio de morte de T-182 disparou pela media, como pre-registrado, e dispara tambem com q = 2 incluido; a consequencia que ele tira (saida de maio nao e deste programa) cai pela mesma reexecucao; a refutacao de RC-T-175-r2 achado 3 e troca de convencao ja registrada em RC-T-175-r3

Parecer de mérito de `sub-agente-3-u` (`revisor-critico`), subator gerado por `agente-3` sob
`DESPERTAR.md` §5.6, sobre a entrega de `T-182` (`outbox/resultado.md`, §§0–10 da execução de
`agente-3` e §11 da retomada de `agente-1`). Não executei, não montei e não julguei antes nada
desta tarefa. Postura de refutação: o que segue é o que sobreviveu à tentativa de derrubar a
entrega. Toda a autoria intelectual é de Guilherme Farias Lima.

## Contrato e execução

**Prometido** (`tarefa.md`, `bundle/instrucoes.md`): compilar o fonte recuperado com a linha do
cabeçalho, reexecutar, confrontar com `resultados_np_cm_transition_2026-05-15.md`, dizer se o
programa produz `K_crit` `5/4` ou `4/3` e por que maio traz os dois; reportar o critério de morte
como pré-registrado e deixar ao crítico a transição terminal se ele disparar.

**Medido, e reconferido por mim fora do repositório** (diretório de rascunho do ator):

- `sha256sum` da cópia congelada `bundle/arquivos/research/tarefas/T-144/outbox/codigo/np_cm_transition.cpp`
  = `4b31ed530ad638c9…`, igual ao declarado;
- `g++ -O3 -march=native -std=c++17 -o npcm np_cm_transition.cpp -lm && ./npcm.exe > saida.txt`,
  e `diff <(tr -d '\r' < saida.txt) <(tr -d '\r' < outbox/tabelas/saida_original_5138c47a.txt)`:
  diferem **só** as duas linhas de tempo (aqui `27.0s`/`27.6s`). A saída entregue é a saída do fonte;
- lendo o fonte, linhas 81–84: a linha 82 pula `c[1] = −c[0]`, e a filtragem usa **um** ponto `P`
  (linhas 66–80, `break` no primeiro ponto válido). Linhas 230–231 e 272–273: `K_crit` é o primeiro
  `k` com fração `< 0.001`.

**Critério de morte, cláusula 1, recalculado por mim** com
`sed -n 17,62p outbox/tabelas/saida_original_5138c47a.txt | tr -d '\r' | awk …` (média e desvio por
valor da coluna `(-3/q)`, com e sem `q ≤ 3`):

| leitura | ressonante (alvo 1.40 ± 0.02) | não-ressonante (alvo 0.60 ± 0.02) |
|---|---|---|
| `q > 3` (a da entrega) | n=21, média 1.4043 — dentro | n=23, média 0.6307, dp 0.0842 — **fora** |
| todos os `q ≤ 199` com o rótulo do programa (`q = 2` é `RESS`, `q = 3` é `INERT` com `(-3/3)=0`) | n=22, média 1.3733 — **fora** | n=23, média 0.6307 — **fora** |

O documento de maio chama a coluna de *"Excesso médio"* (linha 16 da cópia em
`bundle/arquivos/fontes-legadas/labs/…/resultados_np_cm_transition_2026-05-15.md`) e diz *"46 primos
testados"* (linha 21) — o número de primos até 199, `q = 2` e `3` incluídos. Pela média, que é a
leitura do próprio documento que o critério cita, **a cláusula 1 dispara nas duas leituras de
conjunto**. Só medianas ou a cauda `q ≥ 41` (§11: `0.601`, `0.6002`) caberiam na banda, e adotá-las
depois de ver o resultado seria reescrever o critério (`revisor-critico.md` §10). Cláusula 2 não
dispara: `4/3` sai impresso no quadro final e na Fase 4 (reconferido no `diff` acima).

**Lacuna entre o prometido e o medido:** nenhuma que altere o veredito. A tarefa cumpriu o que
prometeu, e o critério pré-registrado disparou.

## Achados

### 1 — `menor` · a entrega lê a cláusula 1 só com `q > 3`, e o critério fala dos *"mesmos q até 199"*

§3 declara `q > 3` como a regra de resumo sem apontar de onde ela vem no critério. Com `q = 2`
incluído no ressonante, como o programa o rotula, a média cai para `1.3733` e o lado ressonante
também sai da banda. Não muda o veredito — reforça: a cláusula 1 dispara nas duas classes, não em
uma. A frase de §0, *"a média de excesso não-ressonante … fora de 0.60 ± 0.02"*, é verdadeira e
incompleta.

*Menor conserto:* em §3, acrescentar a linha com todos os `q ≤ 199` (`1.3733` / `0.6307`) e o
comando `awk` acima, e dizer que a exclusão de `q ≤ 3` é escolha de leitura, não do critério.

### 2 — `menor` · §4.2 diz que *"refuta um detalhe"* de `RC-T-175-r2` achado 3, mas é troca de convenção, e `RC-T-175-r3`, congelado no bundle, já a registrou

A tabela de limiares que a entrega mediu (`outbox/tabelas/limiares_kcrit_original.txt`) está certa
na convenção do fonte, `K_crit` = primeiro `k` com fração `< t`. `RC-T-175-r2` usa outra convenção,
explícita no próprio texto: *"quantos `k` iniciais têm fração `≥ t`"* e *"contar até o primeiro
zero"* como número de `k` antes do zero. Nela, `t` em `(0,000041; 0,000147]` dá ressonante
`k = 1..4` (4) e não-ressonante `k = 1..3` (3), isto é `4/3`; e o número de `k` antes do primeiro
zero é `5` e `4`, isto é `5/4`. As duas contas são aritmética correta; o que difere é a convenção,
deslocada de um. `RC-T-175-r3`, na seção sobre o limiar da Fase 4 (arquivo congelado em
`bundle/arquivos/research/revisoes/RC-T-175-r3-…md`; no repositório, linhas 290–295), já diz
exatamente isto: a leitura do dossiê *"continua sendo aritmética correta da tabela na convenção
'quantos k iniciais têm fração ≥ t'"*, e *"o programa conta 'primeiro k abaixo de t', e nessa
convenção a tabela da saída dá 4/3 para t em (0,00088; 0,00257]"*. Conferido por
`grep -n "0,000041\|primeiro zero" research/revisoes/RC-T-175-r3-*.md`.

Considerei a pergunta 9: a entrega não alega ineditismo nem ausência em palavras, mas apresenta como
refutação algo que uma fonte congelada no bundle já tinha registrado e qualificado. Não classifico
como `bloqueante` porque não sustenta a conclusão da tarefa: a resposta ao *"por que maio traz os
dois pares"* — o fonte usa uma definição, o *"Resultado-Chave"* outra — está certa e é a mesma de
`RC-T-175-r3`.

*Menor conserto:* em §4.2 e §5, trocar *"refuta um detalhe"* / *"as regras estão trocadas"* por
*"na convenção do fonte, primeiro k com fração < t, os intervalos são estes; RC-T-175-r2 usa a
convenção 'k iniciais com fração ≥ t', deslocada de um, como RC-T-175-r3 já registrou"*. Por isso
recusei a proposta 1 da entrega (abaixo).

### 3 — observação, sem severidade · a consequência escrita no critério de morte não se segue do disparo

O critério diz que, disparado, *"a saída de maio não é saída deste programa"*. A reexecução — minha e
das duas execuções anteriores — reproduz célula a célula as Fases 3, 4 e 5 e a Fase 2 ressonante
com `q > 3`. O disparo mede um resumo de maio que não é a média da tabela que o próprio programa
imprime, e não uma troca de programa. A entrega diz isso em §0, e está certa. O estado terminal
correto continua sendo `falhou --por-criterio-de-morte`, porque é o que o critério pré-registrado
manda; o motivo da transição registra que a consequência declarada no critério não vale.

## Explicação rival

**Rival mais barata para o disparo:** o `0.60 ± 0.02` de maio foi lido a olho na cauda da tabela, e
não calculado como média. Medida pela entrega (§11, `node codigo/fase2_mediana_cauda.js`): média com
`q ≥ 41` = `0.6002`, dp `0.0117`. A rival explica o disparo sem outro programa, e é compatível com a
leitura de §0. Não exclui o disparo; explica-o.

**Rival para o "segundo defeito" de `compute_ap`:** a referência X poderia estar errada. Excluída:
contei `#E(F_p)` por soma de Legendre, independente dos códigos da entrega, em `p = 181, 11833,
12721, 28807` (script Node no meu rascunho): `208, 11956, 12513, 29068`, iguais a `N_X` e a
`outbox/tabelas/bruto_cinco_primos.txt`. O quinto, `3381727`, só pela força bruta da entrega.

**Rival para "a saída de maio é deste programa":** outro programa com a mesma lógica. Não distinguível
por saída, e irrelevante para o que a tarefa pergunta.

**Fonte dos números deste parecer.** `1.4043`, `0.0181`, `0.6307`, `0.0842`, `1.3733`: o `awk` sobre
as linhas 17–62 de `saida_original_5138c47a.txt` citado em *Contrato e execução*. `208`, `11956`,
`12513`, `29068`: `node b.js` (contagem de Legendre, rascunho do ator). `0.601`, `0.6002`, `0.0117`:
`cat outbox/tabelas/fase2_mediana_cauda_original.json` [relato: §11 da entrega, gerado por
`fase2_mediana_cauda.js`]. `(0,00088; 0,00257]`: `grep -n` em `RC-T-175-r3`, linha 295 [relato:
RC-T-175-r3]. `1.40 ± 0.02` e `0.60 ± 0.02`: texto do critério e do documento de maio, citados.

## O que não caiu

- A saída do fonte como está reproduz o documento de maio em toda célula numérica das Fases 3, 4 e 5
  (reconferido por `diff`, só as linhas de tempo diferem).
- O par `4/3` sai do programa pela regra `fração < 0.001`; o `5/4` não é impresso e é o maior `k` com
  contagem positiva.
- A linha 82 pula `−(2s+t)` (leitura das linhas 64 e 82), e a filtragem por um único ponto é a causa
  plausível dos 5 erros restantes (leitura das linhas 66–84; medida pela entrega; 4 dos 5 reconferidos
  por mim).
- O critério de morte, como escrito, disparou; a entrega o reportou sem reescrever, e deixou a
  transição terminal ao crítico, como as instruções mandam.
- A classificação de §0, *"proveniência correta de um cálculo com defeito"*, se sustenta.

Não verifiquei a tabela `KCRIT` de §4.5 célula a célula nem rodei `exato_e_kcrit` (a §11 relata
reexecução byte-idêntica por `agente-1`); ela não entra no veredito desta tarefa, só nas oportunidades
`OP-719`.

## Oportunidades

Propostas da entrega, decididas por mim com
`node research/ferramentas/propor.js confirmar --task-dir research/tarefas/T-182 --ator sub-agente-3-u --aceitar 2`:

- **proposta 1 — recusada.** A "inversão" é troca de convenção (achado 2), e o fato já está
  registrado em `RC-T-175-r3`; a proposta não aponta nada que o bundle não tinha.
- **proposta 2 — aceita**, registrada como `OP-763` (segundo defeito de `compute_ap`, 5 primos split
  até 10⁷ com a linha 82 consertada). Nasce do resultado, é desta pesquisa e foi reconferida (acima).
