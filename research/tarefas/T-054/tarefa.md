---
id: T-054
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-054
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: pesquisa
prioridade: 1
criterio_de_morte: A tarefa derivada **falha** se qualquer uma destas se verificar:  1. a medição não regenerar: `omega-central-binomial.c` compilado e rodado der `Ω/π(n)` fora    da faixa 1,29–1,32 em `n = 10⁸`, ou os dois caminhos (Legendre × carries de Kummer)    divergirem; 2. a fração medida `#{p ∈ (√2n, n] : n mod p ≥ p/2}/π(n)` subir na direção de 0,5 ao estender    a escada — o inverso do que a medição atual mostra (0,392 e caindo); 3. aparecer uma leitura da Rota 22 em que o `1/2` da §3.2 região 2 não seja usado — nesse    caso o `3/2` teria outra origem e este documento erra o átomo; 4. a busca de precedência mostrar que o item 7 nunca afirmou `2·ln2` — isto é, que a linha 208    do `REGISTRY` e a `P-012` é que estão erradas, e a Rota 22 é a fonte fiel. (Improvável: a    medição contradiz `3/2` de qualquer modo, mas mudaria quem retrata o quê.)
criado_em: 2026-08-16T19:32:14.013Z
atualizado_em: 2026-08-18T01:33:20.958Z
---

# T-054 — Rota 22 prova lim Omega(C(2n,n))/pi(n) = 3/2 mas o item 7 do proprio C-093 diz 2 ln 2, e a medicao confirma 2 ln 2: a me

## Objetivo

> **Reclassificada em 2026-08-16 (`registro` -> `defeito` / `divergencia-nao-comparada`).** > Nasceu tipada `registro` por analogia a `OP-105`. Errado: `registro` e, no papel do > planejador (secao 4, classe 5), *"anotar o que se sabe"*. Aqui ha dois valores > incompativeis para uma quantidade so, em documentos que nunca foram comparados — que e a > definicao literal de `divergencia-nao-comparada`

## Instrucoes

Oportunidade de origem: research/oportunidades/OP-119-rota-22-prova-lim-omega-c-2n-n-pi-n-3-2-mas-o-item-7-do-prop.md (OP-119). Por que vale: **A contradição é interna, não importada.** O adendo externo (Discovery Harness, 2026-08-16) Custo estimado pela oportunidade: Baixo, e o caro não é a matemática. NAO promover claim, nao classificar e nao escrever em obsidian/: a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. CRITERIO DE MORTE: A tarefa derivada **falha** se qualquer uma destas se verificar:  1. a medição não regenerar: `omega-central-binomial.c` compilado e rodado der `Ω/π(n)` fora    da faixa 1,29–1,32 em `n = 10⁸`, ou os dois caminhos (Legendre × carries de Kummer)    divergirem; 2. a fração medida `#{p ∈ (√2n, n] : n mod p ≥ p/2}/π(n)` subir na direção de 0,5 ao estender    a escada — o inverso do que a medição atual mostra (0,392 e caindo); 3. aparecer uma leitura da Rota 22 em que o `1/2` da §3.2 região 2 não seja usado — nesse    caso o `3/2` teria outra origem e este documento erra o átomo; 4. a busca de precedência mostrar que o item 7 nunca afirmou `2·ln2` — isto é, que a linha 208    do `REGISTRY` e a `P-012` é que estão erradas, e a Rota 22 é a fonte fiel. (Improvável: a    medição contradiz `3/2` de qualquer modo, mas mudaria quem retrata o quê.) Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

## Contrato do planejador

**Proveniencia desta tarefa.** Nao entrou pela ordem automatica da fila. Em 2026-08-16 a
fila tinha 11 vivas para teto 12 e 1 vaga, e a candidata da vez era `OP-100`. Esta tarefa foi
criada por **ordem direta do dono**, que e a excecao escrita em
`research/governanca/papeis/planejador.md` secao 4: *"Tarefa criada pelo dono entra na frente
de tudo, sem passar pelas cinco perguntas. Ele e fonte, nao candidato."* Junto com a irma, a
fila passou a **13 vivas para teto 12** — excedente declarado, nao acidente.

**NAO faca, nesta tarefa:**

- **nao edite `obsidian/brain/REGISTRY.md` nem a Rota 22.** A correcao da linha 208 e da
  secao 3.2 e promocao/retratacao em superficie canonica, e quem atravessa a barra e o
  `revisor-integrador` (`AGENTS.md` secao 2.5). Esta tarefa **instrui** a correcao; nao a aplica;
- **nao reabra a medicao.** `research/evidencias/externas/MED-C093-omega-central-2ln2.md` ja
  esta feita e e regeneravel em 2,2 s. Rode-a para conferir, nao para refazer;
- **nao estenda para as Rotas 16 a 21 sem antes fechar a 22.** A checagem de se elas herdam a
  hipotese de uniformidade de residuos e o **terceiro** item, e so depois dos dois primeiros.

**Ordem do trabalho, e ela importa:**

1. **regenerar** a medicao (`gcc -O2 -o omega_central research/evidencias/omega-central-binomial.c -lm && ./omega_central 100000000`)
   e confirmar que os dois caminhos batem e que `frac_meia` fica em ~0,392;
2. **precedencia**: `Omega(C(2n,n))` e grandeza classica e o valor `2 ln 2` pode ser
   literatura publicada. Se for, o item 7 de `C-093` vira `[Teorema conhecido]` e **deixa de
   ser candidato a originalidade** — a mesma virada que `OP-106` aplicou a `C-081`. Esta e a
   parte cara e e a que muda a conclusao; nao a pule por ja ter o numero certo;
3. **redigir** o texto exato da correcao da linha 208 do `REGISTRY` e da anotacao da Rota 22,
   para o `revisor-integrador` aplicar. Registro historico datado se anota com nota, nao se
   reescreve (`AGENTS.md` secao 2.4);
4. so entao, o terceiro item (Rotas 16 a 21).

**Criterio de aceitacao adicional:** a entrega diz explicitamente se o item 7 sobreviveu como
candidato a originalidade ou virou teorema conhecido. Entrega que corrige o numero e nao
responde isso esta incompleta.
