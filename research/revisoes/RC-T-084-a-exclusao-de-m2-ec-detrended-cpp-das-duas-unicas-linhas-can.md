---
id: RC-T-084
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-084
severidade: maior
estado: aberta
origem: T-084 (revisor-critico agente-3)
ator: agente-3
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# RC-T-084 — a exclusao de m2_ec_detrended.cpp das duas unicas linhas candidatas repousa na escala do fonte congelado, a inferencia que a propria entrega invalida tres vezes; a conclusao sobrevive por evidencia que ela filtra para fora do escopo

## Contrato e execução

**O que a entrega promete.** `T-084` pre-registra tres clausulas: morre se toda linha das tabelas
de `resultados_m2_ec_2026-05-16.md:8-12` e `:45-48` casar com `m2_ec_fast.cpp` ou `m2_ec_psiE.cpp`
e nenhuma sobrar para `m2_ec_detrended.cpp`; morre se `pi(10^7) = 664579` aparecer em alguma linha;
morre se os tres `.cpp` sumirem. A entrega declara clausula 1 DISPARA, 2 e 3 nao, `falhou por
criterio de morte`, rigor R2, e conclui em §0 que `m2_ec_detrended.cpp` e **vizinho e nao produtor**.

**O que o artefato de fato mede.** Reconferido por este parecer, fora do instrumento da entrega:

| conferencia | metodo do revisor | resultado |
|---|---|---|
| reproducao | `node codigo/medicao.js` re-executado | saida **byte-identica** a `tabelas/saida_medicao.txt`, `exit 0` |
| `R2` como discriminador | `grep -c` por 5 grafias (`R²`, `R^2`, `R2`, `r_squared`/`rsq`, `correl`/`determin`) nos tres `.cpp` | `psiE` = 3 (`L265-267`), `fast` = 0, `detrended` = 0 em **todas** as grafias |
| escala congelada x sobrescritivel | `int main` e `argv` de cada fonte | `fast` `int main()` `MAX_P=10^9` fixo; `detrended` `int main()` `MAX_P=10^7` fixo; `psiE` `main(argc,argv)` `L135`; `grh` `main(argc,argv)` `L90` |
| `psiE` nao detrenda | `grep -ic "detrend / drift / mu"` | **0** |
| clausula 2, literal | `grep -rn "664579"` no bundle inteiro | ver Achado 2 |
| doc base tem `664K/10M/0.96` | `grep -n` nas 68 linhas | **zero linhas**, como a entrega declara |

**A lacuna.** A cadeia de exclusao de `m2_ec_detrended.cpp` — o unico objeto da tarefa — nao e a que
a entrega apresenta. Achado 1.

## Achados

### Achado 1 — `maior`. A exclusao de `m2_ec_detrended.cpp` das duas unicas linhas que ele poderia ter e feita pela escala do fonte congelado, e a propria entrega mede tres vezes que essa inferencia nao vale

**O que foi medido.** Das 5 linhas, `m2_ec_detrended.cpp` so poderia ter `:12` e `:47`, porque
acumula uma soma so (`Sigma a_p/sqrt p`, `L119-121`) e as outras tres sao `Sigma a_p` e
`Sigma a_p log p`. Isso a entrega estabelece bem. A exclusao dessas duas, porem:

- **`:12`** — §4.4 exclui por escala ("fora da escala dele por uma decada"). Ha exclusao livre de
  escala disponivel e usada: a regra 3 de §4 (linha com `R²` so casa com programa que imprime `R²`),
  medida em §4.3 e reconferida aqui contra 5 grafias. `:12` esta seguro.
- **`:47`** — §4.4 exclui por escala ("duas decadas"), e §6 declara isso como **o** discriminador,
  textualmente: *"quem detrenda linearmente nao separa os dois — a escala separa, e e por isso que
  `:47`, que declara 50.8M, e de `m2_ec_fast.cpp` e nao do outro."* `:47` nao tem `R²`. Nao ha
  segunda perna.

**Por que isso e defeito, e nao gosto.** A mesma entrega mede, em tres lugares, que ler a constante
no fonte **nao** da a escala da corrida: §7.1 (tres programas do diretorio declaram `10^7`),
§7.4 (`m2_elliptic_grh.cpp` declara default `10^7`, corrida registrada 148K = pi(2x10^6)) e §7.5
(`m2_schoof.cpp` declara `MAX_P=100000`, log da propria corrida conta 664579). §7.4 chega a escrever
a regra: *"ler `MAX_P` no fonte nao da a escala da corrida"*. §4.3 aplica a regra ao `psiE` e
abandona a escala em favor do `R²`; §4.4 e §6 nao a aplicam ao `detrended`, e o argumento de `:47`
fica sustentado exatamente pela inferencia que a entrega invalidou.

**E a conclusao cai?** Nao — e este parecer tentou derruba-la. Ela sobrevive por evidencia que a
entrega tem em maos e **filtra para fora do escopo**, em §8.1, sob o rotulo "o que esta entrega nao
decide":

- `resultados_m2_ec_2026-05-14.md:54` registra a corrida do proprio programa: **"`m2_ec_detrended.cpp`
  (26s, 664K primos)"** — a escala da corrida, atestada por documento, nao inferida da constante;
- `resultados_m2_ec_2026-05-14.md:10` publica o resultado dela: `theta_EC(detrended, 664K) | 0.96 |
  0.78 | Run anterior (10M)`. Nem `0.96` nem `0.78` aparecem em qualquer das duas tabelas de `:45-48`
  ou `:8-12`;
- `:47` se autonomeia: a celula e `| m2_ec_fast (Sigma a_p/sqrt p, 50.8M) | 1.10 | **0.894** |`.
  A entrega cita essa linha em §4.2 como *origem da escala* e nao a usa como exclusao.

Essas tres sao livres da constante congelada e fecham `:47` sem ela. A conclusao e mais forte do que
o argumento que a entrega escreveu para ela.

**Escopo que precisa encolher.** §0 afirma `m2_ec_detrended.cpp` "e vizinho e nao produtor" — claim
sobre o **programa**. §8.2 restringe toda a entrega a "escala declarada no fonte congelado com aquele
hash" e diz que os bytes congelados (mtime `2026-08-12`) nao sao provadamente os que rodaram o
documento de `16/mai/2026`. Como escrita, §0 excede §8.2. Com a atestacao de `05-14:54` movida para
dentro do argumento, §0 passa a ser sustentavel como esta.

**Menor conserto.** Reescrever §4.4 e §6 para que a exclusao de `:47` cite (a) o rotulo da propria
linha `:47` e (b) `resultados_m2_ec_2026-05-14.md:54` e `:10`, com a escala de corrida atestada e o
`theta = 0.96` ausente das duas tabelas; rebaixar o controle de escala de §4.4 a corroboracao,
com uma frase ligando-o a regra do proprio §7.4. Nao exige medicao nova: os dois numeros ja estao no
bundle e ja estao citados em §8.1. Nao mexe no veredito de nenhuma clausula.

---

### Achado 2 — `menor`. A leitura B da clausula 2 declara "qualquer documento congelado" e itera uma lista de 5 arquivos escrita a mao; o literal `664579` esta em 9 arquivos do bundle

**O que foi medido.** `codigo/medicao.js` BLOCO 5 imprime *"em **qualquer** documento congelado"* e
resume *"ocorrencias da quantidade no **corpus congelado** ......... 9"* / *"ocorrencias do literal
`664579` ...... 3, dono: m2_schoof (3x)"*. O corpus efetivamente varrido e a constante `DOCS`, com
cinco entradas: `DOC16`, `DOC14`, `LOGBR`, `PREPR`, `SCHU8`. O bundle tem **54 fontes**.
`grep -rn "664579" bundle/arquivos/` devolve ocorrencias em **9** arquivos, entre eles
`research/governanca/papeis/agente-cientifico.md:47` (a tabela de pi que a propria entrega usa como
ground truth em §3), `research/tarefas/T-056/outbox/contador-primos.md:95,127`,
`research/tarefas/T-049/outbox/resultado.md:248`, `OP-200`, `OP-293`, `OP-294`.

A frase *"as 3 ocorrencias do literal 664579 sao todas do m2_schoof"* (§5.2) e verdadeira da lista de
cinco e falsa do escopo que a linha ao lado dela nomeia. E o leitor futuro carrega a frase.

**Efeito sobre o veredito: nenhum, e conferi uma a uma.** Nenhuma das ocorrencias extras atribui
`664579` a `m2_ec_detrended.cpp`: quatro sao linhas de valor tabelado de pi (ground truth de tarefa
anterior e do proprio papel), tres sao entradas de fila citando o enunciado da clausula, uma
(`OP-200`) lista `664579` entre os valores que `m2_ec_logdetrend.cpp` **nao** confere. Clausula 2
continua nao disparando nas duas leituras.

**Por que registro assim mesmo.** E a mesma familia que a propria entrega declara em §7.6 —
*negativo que e artefato da lista* — com a lista sendo de **documentos** em vez de **grafias**. §7.6
pegou a versao por grafia dentro do mesmo bloco e nao viu esta.

**Menor conserto.** Uma de duas, e a primeira basta: (a) trocar as duas frases de BLOCO 5 de
"qualquer documento congelado" / "corpus congelado" para "os cinco documentos de `DOCS`", e o
`3`/`9` passa a ser verdadeiro do que mede; ou (b) iterar as 54 fontes do manifesto em vez da lista
escrita a mao. Uma linha de texto, ou um loop.

---

### Achado 3 — `menor`. O criterio de sucesso do pre-registro de §2 esta invertido em relacao a hipotese e a predicao do mesmo bloco

**O que foi medido.** §2, verbatim: *Hipotese:* "... entao **nenhuma linha sobra** para
`m2_ec_detrended.cpp`"; *Predicao:* "`m2_ec_detrended.cpp` casa com **0**"; *Criterio de sucesso:*
"apoiada se **ao menos uma linha casar so com** `m2_ec_detrended.cpp`". O criterio de sucesso declara
apoiada exatamente a situacao que a hipotese e a predicao negam. Aplicado como escrito, o resultado
medido (0 linhas) tornaria a hipotese **nao apoiada**, e §5/§9 a tratam como confirmada.

**Efeito sobre o veredito: nenhum.** O veredito vem da clausula 1 do criterio pre-registrado em
`bundle/tarefa.md`, que a entrega declara nao ter reescrito — e nao reescreveu, conferido contra o
front matter de `tarefa.md`. O `Criterio de sucesso` de §2 nao entra na decisao de nenhuma clausula.

**Menor conserto.** Trocar a linha por "apoiada se nenhuma linha casar so com `m2_ec_detrended.cpp`",
ou renomea-la para `Criterio de falseamento`, que e o que o texto descreve.

## Explicação rival

**A rival mais barata que produziria "zero linhas para o detrended" sem que o fato fosse verdadeiro:
o conjunto de regras de cruzamento foi escolhido de modo que `m2_ec_detrended.cpp` nunca pudesse
casar.** As tres regras de §4 sao (1) escala = `pi(MAX_P)` do fonte, (2) a quantidade tem de ser uma
que o programa acumula, (3) linha com `R²` so casa com quem imprime `R²`. A regra 1 usa a constante
congelada do `detrended`, que por construcao difere das duas escalas das tabelas; a regra 3 usa uma
ausencia no fonte dele. Se as duas fossem descartadas e so a regra 2 valesse, `:12` e `:47` ficariam
ambiguas entre `fast`, `psiE` e `detrended`, e a clausula 1 nao dispararia.

**Foi excluida, e nao pela entrega.** A rival exige que `m2_ec_detrended.cpp` tenha rodado em alguma
escala das tabelas. Contra isso ha atestacao documental independente das regras: o proprio corpus
registra a corrida dele — `resultados_m2_ec_2026-05-14.md:54`, "26s, 664K primos" — e o resultado
dela — `:10`, `theta = 0.96`, `CV = 0.78`, rotulado "Run anterior (10M)". A escala de corrida
atestada coincide com a constante congelada (`pi(10^7) = 664579 ~ 664K`), o que e a unica coisa que
autoriza a regra 1 para **este** programa em particular; e `0.96`/`0.78` nao aparecem em nenhuma das
duas tabelas. Some-se que `m2_ec_detrended.cpp` e `int main()` sem `argv` — diferente de `psiE`
(`L135`) e de `grh` (`L90`) —, logo a constante nao e sobrescritivel em tempo de corrida.

A rival cai. Mas repare **por que** ela cai: por `05-14:54`, `05-14:10` e pela ausencia de `argv` —
nenhuma das tres e o argumento que §4.4 e §6 apresentam. E o Achado 1.

## O que não caiu

Tentei derrubar, e sobreviveu:

1. **A reproducao.** `node codigo/medicao.js` re-executado por este revisor devolve saida
   **byte-identica** a `outbox/tabelas/saida_medicao.txt`, `exit 0`, com os 12 `sha256` conferidos
   pelo proprio script antes de emitir numero.
2. **O discriminador `R²`, contra o ataque mais promissor que tinha.** A entrega declara em §7.6 que
   produziu um falso negativo por lista de grafias no marcador `c1`; testei se o `R²` — criterio
   **novo** desta tarefa e perna de sustentacao da tabela 1 — tinha o mesmo defeito. Rodei 5 grafias
   (`R²`, `R^2`, `R2`, `r_squared`/`rsq`/`rsquared`/`r_sq`, `correl`/`determin`) nos tres fontes:
   `psiE` = 3 ocorrencias (`L265-267`, exatamente tres pares theta/`R²`, com os tres rotulos batendo
   com os tres nomes de linha de `:10-12`); `fast` = 0 e `detrended` = 0 em **todas as cinco**.
   O negativo nao e artefato de grafia.
3. **A separacao escala-congelada x escala-sobrescritivel.** `fast` e `detrended` sao `int main()`
   sem `argv`; `psiE` (`L133-135`) e `grh` (`L88-90`) leem `argv`. A entrega acertou os quatro, e
   acertou a consequencia: nao fechou a tabela 1 pela constante do `psiE`.
4. **`m2_ec_psiE.cpp` nao detrenda.** `grep -ic` por `detrend`/`drift`/`mu` = **0**. Sustenta §7.2 e
   a oportunidade que dela nasceu.
5. **A entrega das duas leituras da clausula 2.** O bundle mandava entregar as duas; foram entregues
   as duas, com a leitura literal e o controle no documento inteiro (que confirmei: zero linhas), e
   sem escolha posterior. O Achado 2 e sobre o **escopo declarado** da leitura B, nao sobre a decisao.
6. **A honestidade do relato.** §7.6 declara dois defeitos do proprio instrumento em vez de
   silencia-los; §8.3 marca `pi(10^9)` como lido e nao rodado, e mostra que a atribuicao de `:47`
   sobrevive sem ele; §8.5 confere o gate de tautologia e diz que nao tem objeto, em vez de calar;
   §8.6 declara a busca de duplicata por rodar em vez de fingir varredura. Os numeros de pi que
   conferi (`pi(10^6)=78498`, `pi(10^7)=664579`, `pi(10^8)=5761455`, `pi(10^9)=50847534`,
   `pi(2x10^6)=148933`) estao todos corretos.
7. **Pergunta 9 do papel (afirmacao de ausencia sobre fonte externa).** Nao engatada: toda afirmacao
   de ausencia da entrega e sobre arquivos integralmente presentes no bundle e integralmente
   varridos. Nenhuma afirmacao sobre artigo publicado. Nao ha achado bloqueante por esta via.
8. **A classificacao `falhou por criterio de morte` e o rigor R2.** Sao os corretos: a clausula 1
   estava pre-registrada em `bundle/tarefa.md` antes da execucao (conferido no front matter), e a
   entrega nao sobe alem de R2 justamente porque mede texto de fonte congelado sem compilar nada.

**Nenhum achado bloqueante.** A conclusao de `T-084` — nenhuma linha das duas tabelas pertence a
`m2_ec_detrended.cpp` — se sustenta. O que nao se sustenta como escrito e uma das duas pernas do
argumento para ela.

## Menor conserto

O parecer **nao e bloqueante**; nao ha o que levantar para permitir integracao. Para fechar os tres
achados, na ordem de custo:

1. **Achado 1** (`maior`, unico que exige reescrita): em §4.4 e §6, trocar a exclusao de `:47` por
   (a) o rotulo da propria linha `:47` e (b) `resultados_m2_ec_2026-05-14.md:54` (corrida atestada:
   26s, 664K primos) e `:10` (`theta = 0.96`, `CV = 0.78`, ausentes das duas tabelas), movendo-os de
   §8.1 para dentro do argumento; rebaixar o controle de escala a corroboracao, citando a regra do
   proprio §7.4. Sem medicao nova.
2. **Achado 2** (`menor`): em `codigo/medicao.js` BLOCO 5, trocar "qualquer documento congelado" e
   "corpus congelado" por "os cinco documentos de `DOCS`". Uma linha de texto.
3. **Achado 3** (`menor`): em §2, trocar `Criterio de sucesso` por "apoiada se nenhuma linha casar so
   com `m2_ec_detrended.cpp`", ou renomear para `Criterio de falseamento`.

## Oportunidades

**Decisao das 5 propostas de `outbox/propostas.md`** (papel §12). Rodei as quatro buscas de duplicata
que o executor declarou por rodar em §8.6 — ele nao podia, porque `research/oportunidades/` nao
entrou no bundle e o papel `agente-cientifico` proibe ler fora dele.

| # | proposta | decisao | encaminhamento |
|---|---|---|---|
| 1 | `m2_schoof.cpp` declara `MAX_P=100000`, log da corrida conta 664579 | **aceita** | **OP-296** criada |
| 2 | `:30` e `:61` pareiam `0.918` com `0.894` como uma medicao so | **aceita** | **OP-297** criada |
| 3 | dois dos quatro Arquivos Tecnicos de `:64-68` sem numero atribuivel | **recusada** | ver motivo abaixo |
| 4 | `m2_elliptic_grh.cpp:89` declara `10^7`, unica corrida e 148K | **aceita** | **OP-298** criada |
| 5 | *tarefa*: a lista de `:64-68` e proveniencia ou bibliografia? | **aceita** | **T-085** criada |

**Motivo da recusa da 3** (papel §12: recusar precisa de motivo escrito). Tem o mesmo objeto da
proposta 5, que foi aceita e carrega criterio de morte em tres clausulas falseaveis, alem de bundle
ja congelado. Admitir as duas poe a mesma pergunta na fila duas vezes — uma como defeito e outra como
trabalho —, e o teto de fila existe para conter isso. A medicao nao se perde: o `porque` de `T-085`
a carrega verbatim, e `resultado.md` §7.3 a registra. As duas outras perguntas de §12 ela passa: e
desta pesquisa, e nasce do resultado.

**Buscas de duplicata rodadas** (nenhuma proposta era duplicata; a analise item a item esta na secao
`## Busca de duplicata` de cada OP):

- proposta 1, por `m2_schoof` e os dois `sha256` → so `OP-293`, que mede outro objeto;
- proposta 2, por `0.918` / `0.894` / nome do documento → 12 arquivos, todos de outros tres objetos
  (coerencia do REGISTRY sobre `C-013`; defeitos de ferramenta; corpus EC por outro angulo);
- proposta 3, por `Arquivos Tecnicos` / `:64-68` / `hecke_ap` → `OP-151`, `OP-287`, `OP-289`,
  `OP-290`, `OP-293`, `OP-295`, nenhuma medindo o que a lista afirma;
- proposta 4, por `m2_elliptic_grh` / `148K` / `148933` → so `OP-295`, que cita o arquivo numa lista
  de congelamento e nao mede escala.

**Tres defeitos de fluxo que este parecer atravessou, ja registrados na fila — nao abro duplicata,
so confirmo que seguem vivos:**

- **`OP-150`** — `propor.js confirmar` grava `recusada` para toda proposta do tipo `oportunidade`,
  mesmo aceita. Confirmado no codigo (`propor.js`, ramo `else` de `confirmar`): as propostas 1, 2 e 4
  que **aceitei** ficam registradas em `propostas.md` como *"recusada N (...): encaminhar por
  'oportunidades.js criar'"*, ao lado da proposta 3, que recusei de fato. O registro permanente nao
  distingue as duas coisas. A tabela acima e a desambiguacao.
- **`OP-108` / `OP-139`** — `revisao-critica.js criar` nao grava `ator` no front matter. Confirmado:
  passei `--ator agente-3` e o campo nao foi escrito pela ferramenta; inseri `ator: agente-3` a mao
  neste parecer para que a rota exista.
- **`OP-125`** — `revisor-critico.md` §10 foi atualizada em `2026-08-20` e agora **autoriza**
  explicitamente montador = critico. Eu (`agente-3`) abri a montagem de `T-084` (eventos 2 e 3) e
  `agente-1` a fechou; emiti este parecer sob essa autorizacao, que e decisao declarada e nao lacuna.
  `OP-125` mede a divergencia entre §10 e `DESPERTAR` §1 — a divergencia esta resolvida no texto de
  §10, e quem fecha a oportunidade nao sou eu.
