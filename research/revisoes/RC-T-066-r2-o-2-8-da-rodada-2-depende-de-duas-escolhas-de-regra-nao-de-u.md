---
id: RC-T-066-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-066
ator: agente-7
severidade: maior
estado: resolvida
origem: revisao critica da rodada 2 de T-066 (eventos 000015, 000029)
criado_em: 2026-10-09T10:21:26-03:00
atualizado_em: 2026-12-10T17:06:11-03:00
---

# RC-T-066-r2 — o 2/8 da rodada 2 depende de duas escolhas de regra, nao de uma: consumo raso nao esta no pre-registro e decide C-040 e C-043; o nao-disparo sobrevive na leitura realizada (maximo 5), a inversao interpretativa nao

Objeto julgado: a entrega da **rodada 2** (`agente-1`, evento 000015), §§0–12 de
`research/tarefas/T-066/outbox/resultado.md`, reentregue sem recontagem pelas rodadas 3
(`agente-4`, §13) e 4 (`agente-6`, §14, evento 000029). `agente-7` não tocou esta tarefa antes do
evento 000030. Postura: tentei derrubar; o que segue é o que sobreviveu.

## Contrato e execução

**Prometido (reescopo do evento 000010, menor conserto de `RC-T-066`):** escolher UMA regra de
nível para as exclusões (a) e (c), declará-la antes da recontagem, aplicá-la às oito, recontar,
reescrever §§0/5/6/10, listar as linhas contestáveis com o passo de cada uma, separar consumo
realizado de planejado.

**Entregue e conferido:** a regra está declarada na §0.1 (passagem) antes da §5; a tabela da §5
soma `C_r 2 | C_p 1` — reproduzi o `awk` da §12.1 sobre `outbox/resultado.md` hoje e a saída é
`linhas na tabela da §5: 8 | C_r: 2 | C_p: 1 | total contado: 3`; a §0.2 lista cinco linhas
contestáveis; `C_r` e `C_p` estão separadas. O veredito: o critério de morte (≥6/8) não dispara,
e a §10 conclui que *"o defeito predominante das oito não é de redação"* e que a conclusão de
2026-08-20 se **inverte**.

**A lacuna:** o número `2` não é produto de uma escolha de regra, e sim de **duas**. A segunda —
"consumo raso" — não está no pré-registro e não está declarada na §0.1 como escolha. O
não-disparo sobrevive a ela; a inversão interpretativa da §10, não.

## Achados

### Achado 1 — `maior` — "consumo raso" decide `C-040` (rota 4) e `C-043` e não está no pré-registro nem na regra declarada

**Medido.** A §1 (linhas 77–133, o teste operacional fixado antes da leitura) não contém a
palavra: `awk 'NR>=77 && NR<=133 && /raso/' outbox/resultado.md | wc -l` → `0`; controle positivo
pela mesma via, `/exclusão declarada/` → `1` (GNU grep/awk do Git Bash, `grep (GNU grep) 3.0`;
corpus = 1 arquivo, decodificado). O termo aparece só nas linhas 68, 203, 299, 320 e 330
(`grep -n raso outbox/resultado.md`), todas dentro da recontagem. As exclusões pré-registradas
são (a), (b) e (c); a §0.1 escolhe o nível **delas** e de nada mais.

**Por que importa.** Sob a §0.1, o que derruba a rota 4 de `C-040`
(`analise_claims_fronteiras.md:93`, parcela do agregado `C-045`) é **só** o consumo raso (§5.4,
último parágrafo). Para `C-043`, das três razões da §5.5: a razão 1 não derruba — K1 aceita
*"termo/valor técnico exato"* (linha 87–88) e `R_crivo GUE` é termo; a razão 3 não fala da
passagem candidata (errata em `17_fatos.md:377` não é o consumidor oferecido, é outro documento);
sobra a razão 2, consumo raso. As duas linhas caem, portanto, por um critério introduzido
depois de os resultados serem conhecidos — o que o papel §10 chama de reinterpretar critério
depois de ver o resultado. Aplicá-lo **simetricamente**, como a rodada 2 fez, conserta a
assimetria que `RC-T-066` mediu, mas não o torna pré-registrado.

**Efeito na contagem, recomposto só a partir de passos que a própria entrega e `RC-T-066`
nomeiam** (nenhuma passagem nova do corpus aberta):

| (a)/(c) no nível de | consumo raso | realizado | + planejado (`C-050`) |
|---|---|:-:|:-:|
| passagem (§0.1) | aplicado | **2** (`C-013`, `C-021`) — o entregue | 3 |
| passagem | não aplicado | 4 (+`C-040`, `C-043` via `:93`) | 5 |
| documento | não aplicado | 5 (+`C-078`: `REGISTRY.md` não é documento de errata) | **6** |

Duas consequências:

1. **o não-disparo sobrevive** na leitura realizada — a que o título da tarefa pede
   (*"consumidor existente"*): o máximo em qualquer combinação acima é 5, abaixo do limiar 6.
   Com o achado 4 de `RC-T-066` (`C-013`), cada célula cai 1;
2. **a §0.2 erra ao dizer** que *"O `6` só é alcançável pela combinação exata que a versão de
   2026-08-20 usou … essa mistura de níveis"*. A combinação **coerente** "documento + sem consumo
   raso + planejado conta" também chega a 6, sem mistura. E a **inversão** da §10 (*"o defeito
   predominante das oito não é de redação"*) só vale na primeira linha da tabela: nas outras,
   metade ou mais das oito tem consumidor realizado.

**Menor conserto, sem experimento e sem abrir o corpus:** (i) declarar na §0.1 o consumo raso
como **segunda** escolha de regra, com a razão, e reportar a contagem realizada com ele e sem ele
(`2` e `4`); (ii) corrigir a frase da §0.2 sobre o `6`; (iii) restringir as frases de
inversão da §0 e §10 à regra escolhida — o que fica de pé sem condição é *"o critério de morte não
dispara na leitura realizada sob nenhuma combinação de regra examinada"*, não *"o defeito
predominante não é de redação"*.

### Achado 2 — `menor` — a §5.5 diz que o veredito de `C-043` não mudou; na rodada 1 ela era contada no 6

`git show 206b62b5:research/tarefas/T-066/outbox/resultado.md`, linhas 28–29: *"Rejeitá-la faz a
contagem cair para **5**"* — `C-043` estava dentro do `6`, marcada ⚠️. A própria §5 da rodada 2
diz que a diferença `6 → 2` está nas linhas 4, **5**, 7 e 8 (linha 214–215). A frase da §5.5
(*"O que mudou nesta rodada não é o veredito de `C-043`"*, linha 329) contradiz as duas. Não move
total. **Conserto:** trocar por "`C-043` passa de contada-com-ressalva a não contada".

### Achado 3 — `menor` — a passagem que derruba `C-078` registra consumo realizado, ainda que errado

A frase de `REGISTRY.md:130` (conferi a linha em `fontes-legadas/brain/REGISTRY.md`:
`grep -n 'evidência de C-078'` → `130:`, e `grep -c 'NÚMERO NÃO REGENERA'` → `1`) mostra que
`C-081` **usou** a tabela P7 de `C-078` para produzir o 1.17; a errata desfaz o resultado, não o
fato do uso. A pergunta da tarefa é *redação × dado inerte*: dado que foi consumido, mesmo mal,
não é inerte. A exclusão (c) foi escrita para impedir que auditorias e a própria `T-055` contem
como consumidor (linha 98–100), e estendê-la ao bloco de errata dentro da linha de um claim é
leitura admissível, oferecida pelo próprio menu de `RC-T-066` — por isso `menor`, não `maior`.
**Conserto:** uma frase na §5.8 dizendo que o uso existiu e foi errado, e que (c) o exclui por
regra, não por ausência de uso.

## Explicação rival

**A mais barata:** o `2/8` é propriedade das regras escolhidas, não do corpus — e as regras foram
escolhidas depois de todas as passagens lidas e depois de `RC-T-066` oferecer o menu. **Foi
parcialmente excluída pela própria entrega:** a §10 declara que *"a faixa defensável da contagem
vai de 1 a 6"* e que o `2` *"é o que a regra da §0.1 produz"*. O que a entrega não exclui, e o
Achado 1 mostra, é que são duas regras e que a segunda é nova. A rival **não** alcança o
não-disparo na leitura realizada (máximo 5 na tabela do Achado 1); alcança a inversão. Por isso a
severidade é `maior` e não `bloqueante`: a conclusão pré-registrada sobrevive, com escopo menor
que o declarado.

## O que não caiu

- **o não-disparo do critério de morte na leitura realizada**, sob todas as combinações de regra
  que a entrega e `RC-T-066` nomeiam (máximo 5 de 8);
- **a correção dos achados 1, 2, 3 e 5 de `RC-T-066`** como menor conserto: regra de nível
  declarada antes da §5 (§0.1, linha 39; §5, linha 190), aplicada às oito, `C_r`/`C_p`
  separadas, lista de contestáveis no lugar de "uma única linha";
- **a coerência aritmética**: o `awk` da §12.1 reproduz `8 | 2 | 1 | 3` hoje, igual às §§12.1,
  13.2 e 14.2;
- **`C-013` e `C-021`** como consumidores realizados — `RC-T-066` já não derrubou nenhum dos dois, e
  a rodada 2 não lhes acrescentou passo novo;
- **os negativos medidos de `C-020` e `C-045`** e as medições mecânicas (93 `sha256`, 372 acertos,
  `798`, zero `cite`) — inalterados desde a rodada 1 e reproduzidos por `RC-T-066`; não os
  reexecutei;
- **a retratação da §6** (`4/4` → `2/4` e o contraste retirado) — é consequência honesta da
  recontagem, e sobrevive ao Achado 1 na direção de não afirmar contraste;
- **pergunta 9:** a rodada 2 não faz afirmação nova de ausência; os negativos seguem declarados
  como *dentro do corpus congelado* (§9);
- **pergunta 10:** o bundle exclui o corpus (`bundle/prova-contexto.md`, linhas 85 e 90) por
  ordem do reescopo. A conclusão é reaplicação de regra sobre passagens já citadas e conferidas
  por `RC-T-066`; incluir o corpus não mediria a mesma coisa por outro caminho. Não bloqueia;
- **gate de tautologia:** não se aplica — não há fórmula fechada;
- **a errata de atribuição da §13.4** (linha 34: `agente-1`, não `agente-3`) está correta pelos
  eventos 000017 e 000018.

**Invalida tudo, em parte, ou nada?** Em parte: o veredito formal fica; o número `2` vale só sob
duas escolhas declaradas, e a frase de inversão da §10 recua para a regra escolhida. Não afirmo
qual contagem é a certa.

## Oportunidades

O Achado 1 é a mesma anatomia que `OP-307` já carrega (pré-registro sem superfície para
carimbar K2/K3/T1/T2): sem ela, critério novo entra na recontagem sem marca. Não abro OP nova —
o caso é evidência adicional para `OP-307`, e o conserto da entrega o absorve.
