---
id: RETRO-2026-08-20
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-08-20
---

# Retrospectiva do fluxo — 2026-08-20

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-19** (pulso anterior) até **2026-08-20**
- **hipóteses testadas: 4** — T-047 (`concluida`), T-057 (`concluida`), T-069 (`concluida`), T-070 (`concluida`) — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- tarefas terminais no período, por classe: `pesquisa` 5 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **0** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **0** de 18 — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **12** (idade mediana 5 dia(s)), aceitas/em tarefa 1 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=4 periodo=2026-08-19..2026-08-20 -->

## Tarefas

- total: **73**
- `bloqueada`: 3
- `cancelada`: 21
- `concluida`: 31
- `contexto_pendente`: 13
- `em_conformidade`: 1
- `falhou`: 1
- `montando_contexto`: 2
- `reivindicada`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 1 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **2**
- oportunidades: 231, abertas 148, marcadas para lab 3
- pareceres bloqueantes: **9**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 15

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 73 |
| `residuo-de-conserto` | 27 |
| `passivo-cientifico` | 16 |
| `conclusao-alem-da-amostra` | 14 |
| `regressao` | 3 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **53**, mediana de **25.5h** e **9** transições da criação ao fim
- gargalo: **`criada`** com 1360.3h somadas em 73 passagens
- viva parada há mais tempo: **T-059** em `contexto_pendente` há 42.1h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 1360.3h | 73 | 18.6h |
| `contexto_pendente` | 544.3h | 86 | 6.3h |
| `bloqueada` | 418.6h | 36 | 11.6h |
| `contexto_pronto` | 136.3h | 45 | 3h |
| `resultado_entregue` | 72h | 51 | 1.4h |
| `em_revisao` | 63.7h | 50 | 1.3h |
| `em_conformidade` | 49.7h | 31 | 1.6h |
| `montando_contexto` | 37h | 73 | 0.5h |
| `reivindicada` | 13.6h | 45 | 0.3h |
| `executando` | 2h | 44 | 0h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

9 entidade(s) com parecer bloqueante aberto: T-033, C-020, C-043, C-097, T-038, T-049, T-052, T-055, T-067. Trabalho a jusante segue se apoiando no que esta contestado.

### baixa — dono: quem cria a tarefa: planejador ou diretor

O estado que mais acumula espera e 'criada': 1360.3h somadas em 73 passagens, media cumulativa de 18.6h por passagem. A soma e vitalicia e cobre toda tarefa que ja passou pelo estado, viva ou terminal, e nao so as que estao paradas agora; a media e amortecida por construcao e nao e taxa recente. Este achado e registro, nao veredito: o limiar que decidiria se 'criada' e defeito ainda nao existe.

### baixa — dono: curador

3 oportunidade(s) marcada(s) para virar lab e ainda sem lab.
