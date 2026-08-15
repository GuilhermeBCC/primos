---
id: auditoria.migracao.stv-s5-preparada
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-1
tarefa_id: T-041
lote: sato-s5
prefixo: STV
criado_em: 2026-08-15
atualizado_em: 2026-08-15
destino_canonico_pretendido: research/migracao/auditorias/stv-s5-preparada-2026-08-15.md
---

# Auditoria de fidelidade — lote `sato-s5`, prefixo `STV` (ato 1)

> **Integrado no destino canonico.** Escrito pelo executor `agente-1` na `outbox/` de `T-041`;
> movido para ca por `agente-3`, papel `revisor-integrador`, no segundo ato, junto de
> `preparar-linhagem.js aplicar` (45 de 45 entidades, proveniencia reverificada contra o legado
> vivo antes de qualquer movimento). **Corpo entregue sem alteracao**; so esta nota de
> localizacao foi reescrita.
>
> **Qualificacao do integrador, para nao carimbar numero sabido divergente.** O parecer
> `RC-T-041` (`agente-2`, papel `revisor-critico`, severidade `menor`, **aberta**) mediu que a
> contagem de **`7 citam`** da secao 5 e **8**: `auditoria_tautologia_c6_resultado.md` escreve os
> simbolos de `R-13` em LaTeX (`O_{256}`, `c_5(Gamma)`, `T[0]`) e nao contem a string `R-13`,
> escapando tambem da lista estendida. O **veredito `0 dependem` sobrevive** a varredura
> ampliada: o oitavo arquivo cita e usa como ground truth do auto-teste, nao deriva. Achado
> `menor` correlato: 3 de 45 IDs truncados em 54 chars, um perdendo o digito da data
> (`2026-07-23` vira `2026-07-2`), nao declarado na secao 2, criterio 1.
>
> Nenhum dos dois achados e bloqueante e nenhum exige reexecucao — por isso a integracao seguiu.
> Os consertos sao de texto e seguem **pendentes**, com `RC-T-041` aberta como registro; as
> causas estao em `OP-093` (notacao LaTeX escapa a varredura) e `OP-094` (truncamento de ID).
> **Nao corrigi nem reclassifiquei a medicao do executor**: julgar merito de novo nao e do meu
> papel, e rebaixar achado critico e o que a separacao existe para impedir.

## 1. Insumo conferido

| item | esperado (bundle) | medido | resultado |
|---|---|---|---|
| `sato-s5.jsonl` sha256 | `5a4581fdfa861edd337308b6815a002b055cf02ca969be08f4eb16c760e08588` | identico | confere |
| tamanho / linhas | 36.713 B / 57 linhas | 36.713 B / 57 linhas | confere |
| `migrar=sim` | 45 | 45 | confere |
| `migrar=talvez` | 12 (11 cientifico, 1 operacional) | 12 (11 cientifico, 1 operacional) | confere |

Comando do ato 1, rodado da raiz do repositorio:

    node research/ferramentas/preparar-linhagem.js \
      --prefixo STV \
      --lista research/migracao/inventario-bruto/sato-s5.jsonl \
      --destino research/tarefas/T-041/outbox/linhagens \
      --ator agente-1

## 2. Criterios de aceitacao — medicao

| # | criterio | medido | veredito |
|---|---|---|---|
| 1 | 45 preparados, IDs exatamente os da allowlist, sem renumeracao | 45 preparados; **0** IDs fora da allowlist; `STV-B-001` preservou o ID historico local | **cumprido** |
| 2 | corpo verbatim (`dest.endsWith(orig)`) contra as copias congeladas | **45 de 45** | **cumprido** |
| 3 | digest SHA-256 da origem registrado e conferido | **45 de 45**, com quadrupla coincidencia: tabela do manifesto = copia congelada = arquivo vivo = digest impresso no preparado | **cumprido** |
| 4 | 47 declaracoes, com os 10 zeros "declarados como verdade conferida" | **47** declaracoes e **10** zeros — contagens conferem. A **qualificacao** nao: ver §3 | **cumprido nas contagens, REFUTADO na qualificacao** |
| 5 | nenhum campo epistemologico atribuido | **0** campos (`rigor`, `nivel_rigor`, `status_epistemico`, `claim`, `confianca`, `validade`, `promocao`) em qualquer dos 45 front matters | **cumprido** |
| 6 | nada fora de `outbox/`, nada em `obsidian/`; 12 `talvez` intocados | `git status obsidian/` = **0**; **0** dos 12 `talvez` preparados; ver §4 sobre o `.log.md` | **cumprido** |
| 7 | auditoria de fidelidade com destino canonico declarado | este arquivo | **cumprido** |
| 8 | `resultado.md` declara o medido, o nao medido e o limite | `outbox/resultado.md` | **cumprido** |

## 3. Criterio de aceitacao 4 — a qualificacao "verdade conferida" nao se sustenta

O criterio 4 exige declarar os 10 zeros **"como verdade conferida"**. As **contagens** conferem
(47 declaracoes, 10 zeros, e a lista dos 10 e exatamente a pre-registrada). A **qualificacao
nao foi assinada**, e a razao e medicao, nao opiniao.

`OP-082` — roteada a esta ordem, `papel_alvo: montador-contexto` — descreve exatamente este
encadeamento: a montagem confere o **cabecalho das primeiras 80 linhas**, conclui "verdade
conferida" sobre o **arquivo inteiro**, e grava a conclusao num criterio **vinculante**, de modo
que o executor que o cumpre ao pe da letra assina uma afirmacao falsa. `OP-082` foi medida em
`T-039` com **1** ocorrencia, e seu criterio de morte pede a **magnitude**. Aqui esta.

Varridos os 10 zeros na **mesma janela de 80 linhas** que `transcrever()` le, por termo de rigor
e status (`rigor real`, `nivel de rigor`, `R1`..`R5`, `beta`, `PASSOU`, `FALHOU`, `refutad`,
`promovid`, `sobreajuste`, `BLOQUEAD`, `status`): **9 dos 10** trazem ocorrencia dentro da
janela. Classificacao conservadora, arquivo a arquivo — so conta como declaracao o que o
documento afirma **sobre si**:

### 3.1 Zeros em que a negativa e FALSA (4 de 10)

| origem | onde | o que a origem declara |
|---|--:|---|
| `auditoria_tautologia_c6_resultado.md` | **linha 1** (o proprio H1) e linha 52 | `status_global: PASSOU` |
| `DOSSIE_C6.md` | linhas 18-19 | `c6 NAO e R3 ... Rigor real: R1-R2, e a camada esta BLOQUEADA atras de gates` |
| `c6_paley_modular_report.md` | linhas 4-5 | a formula `e sobreajuste`; `Ja foi declarada "R3 confirmada" por cinco agentes de IA` |
| `B-001-normalizacao-v2-precedente-c075.md` | linhas 39 e 77 | `este briefing NAO pode pedir "promover a R3"`; `classificacao recomendada: NAO "R3 local inedito"` |

Nos quatro, o preparado imprime `> - **o original declara:** nada sobre status ou rigor`.

**Os tres primeiros sao o nucleo do lote.** `c6_paley_modular_report.md` e o documento
`morto x sim`, a evidencia primaria do claim refutado; `DOSSIE_C6.md` e o que o refutou; e
`auditoria_tautologia_c6_resultado.md` e a auditoria que absolveu o dataset `W3` de tautologia
dentro do mesmo arco. Os tres pilares do episodio `c6` entram na fase `preparada` com um
cabecalho que **nega** o que cada um declara.

### 3.2 Zeros em que a negativa nao e refutada (6 de 10)

- **verdadeiro conferido, 1:** `TEMPLATE-briefing.md` — zero ocorrencias na janela e no arquivo
  inteiro (36 linhas). E de fato ausencia de declaracao;
- **nao decidido, 5:** `fila.md`, `avancos.md`, `diario.md`, `direcoes.md`,
  `estado-historico.md`. Trazem termos de rigor na janela, mas em **narrativa sobre outros
  objetos** (o arco do lab, a fila, o historico), nao como declaracao sobre si. **Nao afirmo
  que a negativa seja falsa nestes cinco, nem que seja verdadeira** — a leitura conservadora e
  a que nao decide sem medida melhor.

### 3.3 Causa, e ela e nova

O caso mais limpo — `status_global: PASSOU` no **titulo** de `auditoria_tautologia_c6_resultado.md`
— nao e explicado por `OP-080` (prosa fora do vocabulario de rotulos): aqui **ha rotulo, ha
dois-pontos e ha valor na mesma linha fisica**. Duas rotas de `transcrever()` falham por motivos
independentes, e foi registrado como **`OP-092`** nesta rodada, com busca de duplicata contra
`OP-039`, `OP-075`, `OP-079`, `OP-080` e `OP-082`.

## 4. Reproducoes de defeitos ja abertos (nenhuma e falta do executor)

| oportunidade | o que reproduziu neste lote | magnitude |
|---|---|---|
| **`OP-070`** | `preparar-linhagem.js --destino` emitiu **91** arquivos na `outbox/` (45 preparados + **45 `.log.md`** + `propriedade-pendente.md`) contra allowlist de **48** caminhos | **45** caminhos fora da allowlist — a maior ocorrencia ate agora (T-035 mediu 1) |
| **`OP-071`** | **45 de 45** origens legadas nao tem front matter; todos os 45 preparados saem com `criado_em: 2026-08-15`, a data da migracao | **45/45** — lote inteiro; a datacao original se perde em todo o lote |
| **`OP-079`** | `STV-estado.md` cita `*"status:"*` — rotulo sem valor | 1 de 45 |
| **`OP-075`** | `STV-auditoria-precedencia-final-k5-c3-t5-plano.md` transcreve `Plano de auditoria bibliografica. Nao e busca nova concluida. Nao prova` e descarta a linha seguinte do mesmo paragrafo: **`originalidade.`** — a elisao corta a frase no meio e inverte a leitura | 1 de 45 |
| **`OP-082`** | §3 deste documento | **4 de 10** refutados (T-039 media 1) |

Os 45 `.log.md` **nao** foram escritos por decisao do executor: a ferramenta autorizada os emite
por `fs` direto, sem consultar `validateOutboxWrite`. Sao residuo previsivel de `OP-070`, nao
escrita avulsa.

## 5. Portao de precedencia e R-13 — reconferido, com um numero corrigido

O bundle registrou *"R-13 conferida arquivo a arquivo: **3** citacoes classificadas ... zero
dependencias"*. Reconferido nesta execucao com a lista de termos do portao **estendida** pela
licao de `OP-074` (incluir os simbolos da conclusao retratada): `c5(Gamma)` nas duas notacoes,
`O256`, `O11`, `14712`, `43560`, `3p^5` e tambem **`315p^3`**, que o portao nao listava.

**Dependencias: zero — confirmado, e por sinal forte.** As constantes do polinomio retratado
(`14712`, `43560`, `315p^3`, `3p^5`, `O256`) tem **zero ocorrencias** nos 45 documentos. Nenhum
documento do lote usa a identidade retratada para derivar coisa alguma.

**Citacoes: 7 arquivos, nao 3.** O bundle classificou 3 (`DOSSIE_C6`, `diario.md`,
`SCHEDULER_PESQUISA`); a varredura por termo exato acha mais **4**, todos legitimos e nenhum
dependencia:

| origem | linha | natureza |
|---|--:|---|
| `DOSSIE_C6.md` | 208, 223 | objeto da refutacao (`RETRATADO em R-13`) — ja classificado |
| `diario.md` | 226-229 | narrativa datada do arco — ja classificado |
| `SCHEDULER_PESQUISA.md` | 227, 235, 248 (`O11` rotulo de orbita), 470 | colisao de notacao + nota narrativa — ja classificado |
| `B-001-normalizacao-v2-precedente-c075.md` | 10 | **nao classificado no bundle** — varredura negativa (`R-01..R-13 — nenhuma toca`) |
| `direcoes.md` | 144 | **nao classificado no bundle** — advertencia narrativa (`custou o R3 do c7`) |
| `estado-historico.md` | 15 | **nao classificado no bundle** — varredura negativa |
| `estado.md` | 44 | **nao classificado no bundle** — linha de tabela de status historico |

O **veredito do portao nao muda** (zero dependencias, todas as citacoes legitimas); o que muda e
a **contagem**, e ela e registrada aqui porque numero sem fonte vira suspeito. E a mesma forma
que `OP-074` descreve: resultado de varredura que e propriedade da lista de termos, nao do
objeto. Nao registrei oportunidade nova por isto — `OP-074` ja e exatamente esta, esta aberta, e
tem `papel_alvo: montador-contexto`.

## 6. O que esta auditoria NAO afirma

- **nao classifica** epistemologicamente nenhum dos 45, nem promove ou rebaixa claim;
- **nao decide** o destino dos 12 `talvez` — e do dono;
- **nao reabilita** o claim refutado do `c6`, e nao suaviza `c6_paley_modular_report.md`;
- **nao avanca** a fase para `validada` nem `migrada`;
- **nao afirma** que os 5 zeros de §3.2 sejam declaracoes; afirma que a montagem os declarou
  ausencia sem te-los medido fora do cabecalho.
