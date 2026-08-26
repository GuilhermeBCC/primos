---
id: RETRO-2026-08-26
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-26
atualizado_em: 2026-08-26
---

# Retrospectiva do fluxo — 2026-08-26

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-25** (pulso anterior) até **2026-08-26**
- **hipóteses testadas: 8** — T-045 (`concluida`), T-068 (`concluida`), T-081 (`concluida`), T-083 (`concluida`), T-084 (`concluida`), T-086 (`concluida`), T-093 (`concluida`), T-101 (`concluida`) — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- tarefas terminais no período, por classe: `pesquisa` 13, `plataforma` 1 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **2** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **0** de 18 — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **17** (idade mediana 10 dia(s)), aceitas/em tarefa 1 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=8 periodo=2026-08-25..2026-08-26 -->

## Tarefas

- total: **113**
- `bloqueada`: 14
- `cancelada`: 25
- `concluida`: 58
- `contexto_pendente`: 3
- `criada`: 1
- `em_conformidade`: 7
- `em_revisao`: 1
- `falhou`: 3
- `montando_contexto`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 3 |
| **morreram pelo próprio critério** (resultado) | **2** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **2**
- oportunidades: 446, abertas 240, marcadas para lab 5
- pareceres bloqueantes: **29**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 15

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 96 |
| `passivo-cientifico` | 37 |
| `conclusao-alem-da-amostra` | 32 |
| `residuo-de-conserto` | 26 |
| `nao-classificada` | 8 |
| `regressao` | 4 |
| `nao_classificada` | 2 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **86**, mediana de **32.2h** e **10** transições da criação ao fim
- gargalo: **`contexto_pendente`** com 2680.6h somadas em 157 passagens
- viva parada há mais tempo: **T-106** em `bloqueada` há 32.4h

> `média` é cumulativa e vitalícia — soma dividida por todas as passagens, amortecida por
> construção (OP-225). `recente` é a média das passagens que **fecharam** na janela de
> 2 dia(s), e é a única das duas que pode cair. `—` é nada fechou na janela, não zero.

| estado | espera acumulada | passagens | média | recente (2d) | fechamentos |
|---|--:|--:|--:|--:|--:|
| `contexto_pendente` | 2680.6h | 157 | 17.1h | 38.1h | 55 |
| `criada` | 1689.1h | 113 | 14.9h | 19.5h | 15 |
| `em_conformidade` | 1496.6h | 85 | 17.6h | 32h | 41 |
| `bloqueada` | 1309.3h | 83 | 15.8h | 20.5h | 29 |
| `contexto_pronto` | 310.2h | 103 | 3h | 4.5h | 32 |
| `reivindicada` | 231.6h | 119 | 1.9h | 4h | 49 |
| `montando_contexto` | 178.1h | 154 | 1.2h | 2.3h | 55 |
| `resultado_entregue` | 165.5h | 121 | 1.4h | 1.9h | 45 |
| `em_revisao` | 85.8h | 120 | 0.7h | 0.2h | 44 |
| `devolvida` | 7.6h | 19 | 0.4h | 0.2h | 17 |
| `executando` | 4.6h | 114 | 0h | 0h | 44 |

## Não aplicado

> Exigido por `melhoria-continua.md` §4, que chama este item de **"o sintoma mais grave:
> o loop de melhoria não fecha"**. Era o único dos cinco que esta ferramenta não media —
> a falha principal dela era invisível para ela mesma.

> Mede: oportunidade nascida de retrospectiva anterior (`origem: retrospectiva:<chave>`)
> que ainda não chegou a `encerrada` nem `recusada`. **Limite declarado:** só alcança o que
> carrega essa marca. Seção vazia significa *nada marcado está parado*, nunca *tudo foi
> aplicado*.

- **2** de 2 oportunidade(s) nascida(s) de retrospectiva seguem sem fechar

| OP | chave do achado | nascida em | idade | estado | situação |
|---|---|---|--:|---|---|
| OP-018 | `bloqueios-abertos` | 2026-08-12 | 14d | `em_tarefa` | **T-032 ja e `falhou` e a oportunidade nao fechou** — a fila aponta para o passado |
| OP-019 | `labs-sem-objeto` | 2026-08-12 | 14d | `em_tarefa` | **T-034 ja e `concluida` e a oportunidade nao fechou** — a fila aponta para o passado |

## Achados

### alta — dono: quem consegue produzir o artefato

29 entidade(s) com parecer bloqueante aberto: CCL-ONDE-ESTA-O-PADRAO, CCL-PROVA-P3-P7-2026-05-09, CTB-ANALISE-CUN, PSQ-ARTIGO-FINAL-PRIMORIAL-DILATION, PSQ-C-021-ISOMORFISMO-CRIVO-CLIQUE, PSQ-DESCOBERTA-PISO-PI2-2026-05-15, PSQ-PONTE-MAT-CS-CONEXAO-CRAMER-CRT, PSQ-PROVA-CK-OK, PSQ-RESULTADO-FASE3-BOUND, PSQ-RESULTADO-SOMAS-CARACTERES-CK, PSQ-RH-C-K-SERIE, PSQ-RH-CONSTANTE-DEBRUIJN-NEWMAN, PSQ-RH-ELEVACAO-FRACCIONAL-FASES, PSQ-RH-VALORES-SUPERIORES-ZETA, SHD-ALGORITMO-SEM-DIVISAO, SHD-COMPILACAO-TODOS-ACHADOS, SHD-CONTRIBUICOES-ORIGINAIS-V1, SHD-DOMINIOS-PRIMORIAIS-V2, SHD-ODOMETRO-SEGMENTADO, SHD-ORGANIZACAO-TEORIAS-V2, SHD-RESUMO, SHD-SPOKE-BIT-ORIGINAL, T-049, T-066, T-072, T-076, T-080, T-100, T-106. Trabalho a jusante segue se apoiando no que esta contestado.

### baixa — dono: quem cria a tarefa: planejador ou diretor

O estado que mais acumula espera e 'contexto_pendente': 2680.6h somadas em 157 passagens, media cumulativa de 17.1h por passagem. A soma e vitalicia e cobre toda tarefa que ja passou pelo estado, viva ou terminal, e nao so as que estao paradas agora; a media e amortecida por construcao e nao e taxa recente. Este achado e registro, nao veredito: o limiar que decidiria se 'contexto_pendente' e defeito ainda nao existe.

### media — dono: quem cria a tarefa: planejador ou diretor

A espera recente em 'contexto_pendente' esta 2.23x acima da propria media historica: 38.1h por passagem fechada nos ultimos 2 dia(s) (55 fechamentos) contra 17.1h de media cumulativa em 157 passagens. As duas grandezas correm sobre o MESMO estado, entao a razao nao depende de escala nem da idade do repositorio; o que ela mede e que quem passou por 'contexto_pendente' nesta janela esperou mais do que quem passou por ele na historia inteira. A soma `horas` nao serve de gatilho porque so cresce, e a media cumulativa nao serve porque amortece (OP-225): esta e a unica das tres que pode cair.

### baixa — dono: curador

5 oportunidade(s) marcada(s) para virar lab e ainda sem lab.
