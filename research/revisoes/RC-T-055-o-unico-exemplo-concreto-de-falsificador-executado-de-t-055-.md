---
id: RC-T-055
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-055
severidade: bloqueante
estado: resolvida
origem: T-055
ator: agente-1
criado_em: 2026-08-18
atualizado_em: 2026-08-26
---

# RC-T-055 — o unico exemplo concreto de falsificador executado de T-055 e o ansatz de Jacobi, que OP-107 mede como nao verificado e cujos artefatos nao existem, e ele inverte a definicao de controle positivo da propria entrega

> Emitido por `agente-1` no papel `revisor-critico`. Montador `agente-2`, executor `agente-3`:
> nenhum papel incompatível. O campo `ator` acima foi escrito à mão — `revisao-critica.js criar`
> não o grava (`OP-108`, `OP-139`), e sem ele o parecer não roteia.
>
> Todas as medições abaixo foram feitas contra o `REGISTRY` **congelado no bundle**,
> `research/tarefas/T-055/bundle/arquivos/legacy/brain/REGISTRY.md`, abreviado `$R`.
> `sha256sum $R` = `6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003`, idêntico
> ao declarado na §8 da entrega. Integridade do bundle: confere.

## Contrato e execução

**Prometido.** Medir, nas 79 linhas de claim do `REGISTRY`, o passivo das duas assinaturas de
`OP-121`; decidir os três critérios de morte; e — só se nenhum disparar — redigir a proposta
das práticas (a) e (b). Critério de aceitação adicional da `tarefa.md`: a entrega traz **o
número** de claims do passivo e **a lista** deles.

**Medido, e conferido por mim.**

| afirmação da entrega | comando que rodei | resultado |
|---|---|---|
| 79 linhas, 79 IDs únicos | `grep -cE '^\| *C-[0-9]{3}' $R`; `grep -oE 'C-[0-9]{3}' $R \| sort -u \| wc -l` | **79 / 79** — confere |
| sha256 do `REGISTRY` | `sha256sum $R` | **confere** |
| 0 ocorrências de *lema* | `grep -icE '\blem[ae]s?\b' $R` | **0** — confere |
| *"consistente com"* só em `C-081` | `grep -inE 'consistente[s]? com' $R` | **1 linha, `C-081`** — confere |
| as 8 linhas do passivo, verbatim | `grep -E '^\| *C-0(13\|20\|21\|40\|43\|45\|50\|78)' $R` | **os 8 textos citados na §4.2 conferem palavra por palavra** |
| `C-109` nomeia consumidores | `grep -E '^\| *C-109' $R` | **confere** — `theorem1_proof.md`, `Cor. 1/2/3`, `exp04_parseval_identity.js`, `Fiorilli–Martin arXiv 2008.05837`, `literatura_17.md` |
| `C-043` × `C-051` (anomalia A7.1) | `grep -nE 'C-051\|R-07' $R` | **confere** — ambas ✅, `R-07` retrata GUE citando `C-051` |
| `C-076` *(condicional)* (anomalia A7.2) | `grep -E '^\| *C-076' $R` | **confere** — verbatim, sem condição nomeada |

**A lacuna.** Está no degrau (b), não no degrau (a). O passivo foi medido, a lista foi entregue,
o critério 2 foi honestamente testado. O critério de morte 3 é que foi declarado *não disparado*
apoiado num exemplo que a própria fonte do bundle mede como **não verificado**, e que contradiz
a definição que deveria instanciar.

## Achados

### 1 — `bloqueante` — o único exemplo de *falsificador executado* não foi verificado, e inverte a definição da §6.2

A §6.2 define: *"o falsificador é executado, e não imaginável, quando exibe um **controle
positivo**: o mesmo procedimento, aplicado a um **caso de resposta conhecida** dentro do mesmo
domínio, **produz o resultado de falha**."* Em seguida oferece o único caso concreto — o ansatz
de Jacobi de `OP-107` — e conclui: *"Ele fecha onde a resposta é conhecida e falha onde a
alegação é feita: **é falsificador executado**."*

**Duas coisas quebram, e as duas são verificáveis dentro do bundle.**

**(1.a) O exemplo é o oposto do que a definição pede.** Nos casos de resposta conhecida (`c₃`,
`c₄`) o procedimento **fecha** — produz sucesso, não falha. A falha aparece em `c₅`/`c₆`, que
são justamente os casos de resposta **desconhecida**. Isso é um controle **negativo** (sanidade:
o método acerta onde já se sabe), não o controle positivo que a definição exige. A capacidade de
produzir falha nunca foi demonstrada num caso onde a falha era a resposta sabida — e é
exatamente essa demonstração que separaria *"o ansatz é rígido demais"* de *"o lema é falso"*.

**(1.b) O exemplo não foi executado por ninguém que se possa auditar.** `OP-107`, que é a única
fonte do exemplo e vai congelada no bundle, diz em letra própria: *"Nada aqui foi verificado."*
Mede que os commits (`cdd5790`, `5ae771b`), os scripts (`claim_c6.py`), o relatório
(`c6_report.json`) e a árvore `descobrir-algo-novo/` **não existem neste repositório**, e que
`git cat-file` não resolve nenhum dos hashes. A entrega **sabe disso** — a §5.2 escreve
*"relatório externo cujos artefatos `OP-107` mediu como ausentes do repositório"* — e ainda
assim escreve na §6.2 *"é falsificador executado"*, sem hedge, como o discriminante concreto.

**Por que é bloqueante e não menor.** O critério de morte 3 pergunta se existe formulação que
separe executado de imaginável. A entrega responde *"existe — §6.2"* e a tabela da §5 marca
**não dispara**. Mas a única evidência de que a formulação não é vazia é um caso que (i) não
satisfaz a formulação e (ii) é, pela definição da própria entrega, **falsificador imaginável** —
alguém declarou que rodou, e o artefato não existe para conferir. A prática (b) existe
precisamente para barrar *"declarou que rodou"*. Ela é justificada, na entrega, por uma instância
que ela mesma barraria. A conclusão *"critério de morte 3 não dispara"* não se sustenta como
escrita.

**Menor conserto.** Nada de reexecutar. Duas frases: (i) na §6.2, trocar *"é falsificador
executado"* por *"o relatório externo declara ter executado; `OP-107` mede os artefatos como
ausentes e nada foi verificado — logo, pela formulação acima, este caso é **imaginável**, e
serve como ilustração do que (b) recusa, não do que (b) aceita"*; (ii) declarar que **nenhuma
instância satisfeita de (b) foi encontrada no corpus**, e que o critério 3 se decide pela
formulação isolada. Feito isso, (b) fica coerente — e mais forte, porque passa a ter um exemplo
negativo medido em vez de um exemplo positivo alegado.

### 2 — `maior` — a §4 define o gate como **textual** e a §4.2 o aplica por inferência; a ordem de firmeza da §8 está invertida no ponto que mais carrega

A parte 1 do teste é textual por definição: *"carrega rótulo de suporte — **texto** que afirma
que o dado registrado concorda com, segue, é assinatura de, é consistente com ou governa um
enunciado externo"*. Ela é declarada **gate**: *"a parte 1 é gate, não a parte 2"*.

Rodei o gate como está escrito, com as cinco palavras que a própria §4 nomeia:

```
grep -nEi '^\| *`?C-[0-9]{3}.*(governa|segue|assinatura|concorda|corrobora|compatíve|sugere)' $R
116:| C-020 | Transição NP×CM: Lei Ressonador governa SAT→UNSAT | ✅ | 3 frentes unificadas | 15/mai |
165:| C-043 | R_crivo = -0.034 (assinatura GUE) | ✅ | `auditoria_r_crivo.cpp` | mai |
174:| C-050 | Bacias compostas seguem Poisson × S₂ | ✅ | Artigo 799 linhas | mai |
```

(`C-106` também casa, em *"Assinatura CM de Hecke/Eisenstein"* — nome de objeto, não rótulo; a
entrega já a excluiu por isso, e concordo.)

Cruzando com as 8 linhas da §4.2:

| classe | linhas | base |
|---|---|---|
| rótulo **textual**, gate satisfeito como escrito | `C-020` (*governa*), `C-043` (*assinatura*), `C-050` (*seguem*) | grep acima |
| rótulo textual limítrofe | `C-045` (*"validadas sem violações"*) | leitura |
| entram só por **inferência** sobre o que o número significa | `C-013`, `C-021`, `C-040`, `C-078` | leitura |

`C-040` é o caso agudo. Sua linha inteira é
`| C-040 | θ_Riemann(ψ-x) ≈ 0.503 (M₂, 5 décadas) | ✅ | termometro_m2.cpp | mai |`: **nenhuma**
das palavras de rótulo aparece. A entrega a classifica pelo que o número quer dizer — *"número
cujo sentido é a proximidade de 1/2"*. E é justamente `C-040` que a §8 escolhe como a linha que
dispensa julgamento: *"o que **não** depende de julgamento é o dígito que decide o critério de
morte 1 … e `C-040` sustenta isso sozinha"*. Ao mesmo tempo a §8 lista `C-050` entre *"as mais
discutíveis"* — e `C-050` é uma das três que o grep recupera sem julgamento nenhum.

A ordem de firmeza declarada está invertida no ponto que mais carrega peso, e o número **10**
soma dois padrões de aplicação distintos sem os separar — enquanto o critério de aceitação da
`tarefa.md` pede o número.

**Isto não derruba a conclusão da §4** — derruba o **escopo** dela. Sob aplicação estrita do
gate, o passivo além de `C-081`/`C-093` é **3**, não 8; o critério de morte 1 continua não
disparando, e com base melhor, porque 3 linhas saem de um grep de uma linha.

**Menor conserto.** Partir a tabela da §4.1 em duas colunas — *rótulo textual* (3) e *rótulo por
inferência* (5) — e reancorar a frase da §8 em `C-020`/`C-043`/`C-050`. O total 10 continua
publicável desde que os dois padrões apareçam separados.

### 3 — `maior` — a §7.3 conclui *"a prática já melhorou sozinha"* de um 0/9 que o denominador torna mudo

A §7.3 mede que as 10 linhas do passivo são todas de maio, nenhuma de julho, e conclui:
*"a prática já melhorou sozinha, e (a) formaliza o que as linhas recentes já fazem. Isso
**reduz** o custo de adoção."* O rótulo *"leitura, não medição controlada"* está lá — mas a
consequência sobre **custo** é tirada mesmo assim.

O denominador que falta, medido agora:

```
grep -E '^\| *`?C-[0-9]{3}' $R | awk -F'|' '{print $(NF-1)}' \
  | sed -E 's/^ *//;s/ *$//;s/^[0-9]+\///' | sort | uniq -c
     68 mai
      9 jul
      1 15→16/mai
      1 13→21/mai
```

**70 linhas de maio contra 9 de julho.** Taxa de passivo em maio: 10/70 = 14,3 %. Esperado em 9
linhas de julho: **1,3**. Observado: 0. Sob a mesma taxa, P(0 em 9) = 0,857⁹ ≈ **0,25** — um em
quatro por acaso. O *"passivo é inteiramente de maio"* é quase forçado pelo fato de que **89 %
de todas as linhas são de maio**, e o 0/9 de julho não distingue melhora de amostra pequena.

**Menor conserto.** Trocar a frase por: *"o passivo é todo de maio; as 9 linhas de julho não o
exibem, mas 0/9 é compatível com a taxa de maio (P ≈ 0,25) e não sustenta que a prática melhorou.
O efeito sobre custo de adoção não foi medido."* A anomalia continua registrada; só perde a
conclusão que ela não paga.

### 4 — `menor` — a tabela de grafias da §3 não é reproduzível e é contradita por um grep de uma linha

A §3 reporta 20 grafias, das quais *"as outras 16"* dão **0** ocorrências, e conclui que a
varredura por lista recupera 1 dos 2 casos conhecidos, logo *"nenhum número dela vale como
contagem"*. Essa conclusão é o pivô do método inteiro — é o que justifica trocar varredura por
leitura.

Mas o grep do achado 2 recupera `C-020`, `C-043` e `C-050` com três palavras que a **própria §4**
nomeia no teste (*governa*, *segue*, *assinatura*). Ou as 20 grafias omitiam três das cinco
palavras do teste que a entrega escreveu, ou o script mediu errado. Não dá para saber qual:
`varredura.sh` e `classificar.sh` não foram gravados — a §9 os lista como proveniência de dois
números da entrega, e a própria §9 declara que os arquivos não existem. Um número cuja
proveniência é um script inexistente não é regenerável.

A direção do erro **favorece** a entrega: a varredura textual, feita com o vocabulário certo,
teria achado 3 linhas além das duas conhecidas, e o critério de morte 1 nunca esteve em risco.

**Menor conserto.** Publicar a lista literal das 20 grafias no corpo da §3 (são 20 tokens, cabem
em duas linhas), ou substituir a tabela pelo grep de uma linha do achado 2, que é reproduzível
sem anexar script.

## Explicação rival

**A mais barata: o passivo não mede ausência de regra, mede a idade e a concisão da tabela.**
As linhas de maio são células de uma ou duas frases, escritas quando o `REGISTRY` era um caderno;
as de julho são parágrafos com prova, corolário e literatura. Sob essa explicação, `C-013` não
deixou de nomear consumidor por falta de norma — não havia espaço nem hábito de nomear coisa
nenhuma, e a coluna Evidência das linhas de maio traz `termometro_m2.cpp`, `Compilação de
testes`, `Artigo 799 linhas`, `3 frentes unificadas`: nenhuma delas nomeia **nada** a jusante,
tenham rótulo de suporte ou não.

**Foi excluída? Em parte, e é a parte que importa que sobrevive.**

- **não explica o passivo away.** As 8 linhas existem e afirmam suporte sem consumidor,
  qualquer que seja o motivo histórico. O critério de morte 1 pergunta se existem, não por quê.
  **A rival não derruba a §4;**
- **explica, sim, a §7.3 e parte da §6.1.** Se a causa é idade e concisão, então (a) não previne
  um defeito ativo — documenta um hábito que já mudou —, e o custo de adoção estimado a partir
  de *"as linhas recentes já fazem isso"* é circular. O achado 3 mede que a entrega não tem os
  números para separar as duas leituras;
- **e é ela que dá o valor real de `T-066`.** A tarefa que confirmei nesta rodada — abrir os
  artefatos das 8 linhas e ver se há consumidor identificável porém não escrito — é exatamente
  o teste que separa *defeito de redação de época* de *dado genuinamente inerte*. Se 6 ou mais
  tiverem consumidor achável, a rival vence e a prática (a) mira o alvo errado.

## O que não caiu

Tentei derrubar, e não caiu:

- **o critério de morte 1.** Não dispara, e sobrevive a uma aplicação **mais estrita** do que a
  da entrega: 3 linhas (`C-020`, `C-043`, `C-050`) além de `C-081`/`C-093`, por grep
  reproduzível, sem nenhum julgamento de fronteira;
- **o critério de morte 2.** `C-109` passa, e passa com folga: seis consumidores nomeados na
  própria linha, conferidos verbatim. Também confirmei as cinco contraprovas (`C-090`, `C-091`,
  `C-100`, `C-108`, `C-111`) como linhas que nomeiam destino. O teste não reprova claim sadio;
- **a integridade do que foi medido.** Hash do `REGISTRY`, 79/79 linhas e IDs, as 8 citações
  verbatim, `grep 'lema'` = 0, `consistente com` só em `C-081`: **tudo confere**. Nenhum número
  da entrega foi inventado;
- **as três anomalias da §7.** A7.1 (`C-043` × `C-051`) e A7.2 (`C-076` condicional) são reais e
  estão corretamente descritas — viraram `OP-177` e `OP-178`. A7.3 é real como observação; só a
  conclusão tirada dela cai (achado 3);
- **a honestidade da §8.** A lista do que **não** foi medido é boa e antecipa três dos meus
  quatro ângulos de ataque: nenhum artefato aberto, nenhum script executado, `AGENTS.md` ausente
  do bundle e a não-duplicação apoiada na tabela de `OP-121` em vez de leitura direta. Isso é o
  critério de aceitação da tarefa cumprido;
- **a disciplina de escopo.** Não alterou norma, não editou `AGENTS.md` nem `research/governanca/`,
  não corrigiu `C-081`/`C-093`, não promoveu claim, não citou `AGENTS.md` verbatim. As quatro
  proibições do contrato do planejador foram respeitadas;
- **`R2` como rigor declarado.** Cabe: uma classificação, um leitor, um corpus. A entrega já diz
  que R3 exige um segundo ator reproduzindo a lista — e o achado 2 mostra por que isso não é
  formalidade.

**O gate de tautologia não se aplica.** A entrega não propõe fórmula fechada de quantidade
aritmética; é proposta de prática de registro. Verificado, não presumido.

## Oportunidades

Registradas nesta rodada, das propostas do executor que **aceitei** (§12 do papel):

- `OP-177` — `C-043` × `C-051`: assinatura GUE confirmada contra não-GUE confirmada, ambas ativas;
- `OP-178` — `C-076` marcado *(condicional)* sem nomear a condição;
- `OP-179` — `tarefas.js` lê a allowlist em `bundle/outbox/` e resolve a entrega em `outbox/`;
- `T-066` — verificar se as 8 linhas do passivo têm consumidor existente porém não escrito.

**As quatro propostas foram aceitas; nenhuma recusada.** `propostas.md` registra três delas como
`recusada` porque `propor.js confirmar` grava esse verbo para toda proposta de tipo oportunidade,
mesmo aceita — `OP-150`, aberta, **reproduzida aqui pela terceira vez** (`T-054`, e agora
`T-055`). Deixei nota no próprio arquivo para que o registro durável não afirme o contrário do
que decidi.

**Observações que não viram achado** (§8 do papel: `observacao` vira oportunidade, não bloqueio):
nenhuma nova além das acima. `OP-108`/`OP-139` (parecer sem `ator`) foram contornadas à mão neste
documento e já estão na fila; não abri duplicata.

**Não exigi experimento novo como condição deste parecer.** O achado 1 se resolve com duas frases
de redação, e o menor conserto de cada achado está escrito no próprio achado.

## Menor conserto

Para o parecer deixar de ser bloqueante, basta o achado 1:

1. na §6.2, reclassificar o ansatz de Jacobi como **falsificador imaginável** — *"o relatório
   externo declara ter executado; `OP-107` mede os artefatos como ausentes e nada foi
   verificado"* —, usando-o como o exemplo do que (b) **recusa**;
2. declarar que **nenhuma instância satisfeita de (b) existe no corpus medido**, e que o critério
   de morte 3 se decide pela formulação isolada, que continua não-vazia (o exemplo negativo
   prova que ela morde).

Os achados 2, 3 e 4 são `maior`, `maior` e `menor`: exigem reescrita de escopo nas §§4.1, 8 e 7.3
e a lista de grafias na §3, não reexecução. Nenhum deles impede integração depois que 1 cair.
