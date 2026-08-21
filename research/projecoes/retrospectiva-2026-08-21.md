---
id: RETRO-2026-08-21
tipo_documento: avaliacao.retrospectiva
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-21
atualizado_em: 2026-08-21
---

# Retrospectiva do fluxo — 2026-08-21

> GERADO por `research/ferramentas/retrospectiva.js`. Mede o fluxo e, na seção
> `## Pulso da pesquisa`, o fim que o fluxo serve.

## Pulso da pesquisa

> Par da retrospectiva (`research/governanca/protocolos/pulso-da-pesquisa.md`): mede a
> **pesquisa**, não o fluxo. Resultado negativo conta como progresso; o que se acusa aqui
> é hipótese **não testada**, nunca hipótese que caiu.

- período: de **2026-08-20** (pulso anterior) até **2026-08-21**
- **hipóteses testadas: 2** — T-075 (`concluida`), T-079 (`concluida`) — fonte: eventos das tarefas de classe `pesquisa` terminais que responderam à própria pergunta (`falhou` só conta pelo critério de morte; parecer bloqueante aberto não conta)
- tarefas terminais no período, por classe: `pesquisa` 2 — fonte: campo `classe` de `tarefa.md`
- movimentos de fase/estado epistemológico: **2** lote(s) no período + **9** com data ilegível no log, contados à parte por não terem período — fonte: `research/migracao/propriedade.log.md`
- labs com atividade registrada: **0** de 18 — fonte: última entrada datada de cada `lab.log.md`
- oportunidades de pesquisa: abertas **14** (idade mediana 6 dia(s)), aceitas/em tarefa 1 — fonte: front matter em `research/oportunidades/`

<!-- pulso hipoteses_testadas=2 periodo=2026-08-20..2026-08-21 -->

## Tarefas

- total: **90**
- `bloqueada`: 2
- `cancelada`: 21
- `concluida`: 33
- `contexto_pendente`: 17
- `criada`: 2
- `devolvida`: 1
- `em_conformidade`: 9
- `em_revisao`: 1
- `falhou`: 1
- `montando_contexto`: 1
- `reivindicada`: 1
- `resultado_entregue`: 1

## Falhas — e a distinção que importa

| | |
|---|--:|
| falhas totais | 1 |
| **morreram pelo próprio critério** (resultado) | **0** |
| morreram sem chegar a testar (formulação) | 1 |
| não absorvidas pelo lab | 0 |

## Labs e fila

- labs: 18, abertos 13, sem objeto **2**
- oportunidades: 321, abertas 237, marcadas para lab 3
- pareceres bloqueantes: **8**
- transições históricas (válidas quando ocorreram, fora do `NEXT` atual): 15

## Defeitos vivos, por classe

> Agrega **causa**, não contagem. Nasceu de uma revisão adversarial que mediu os achados
> de uma sessão e mostrou que não eram N problemas — eram poucas formas repetidas.
> Defeito encerrado antes de o campo existir aparece como `nao_classificada`, e não como
> coberto: classificá-lo hoje seria atribuir causa que ninguém observou.

| classe | vivos |
|---|--:|
| `divergencia-nao-comparada` | 102 |
| `residuo-de-conserto` | 41 |
| `passivo-cientifico` | 33 |
| `conclusao-alem-da-amostra` | 23 |
| `regressao` | 8 |
| `nao-classificada` | 4 |

## Vazão — o fluxo está andando?

> Reconstruída da cadeia de eventos: cada transição carrega `at`, então o tempo em cada
> estado é a diferença entre transições consecutivas. Espera acumulada mede **gargalo**;
> parada agora mede **o que está preso**. São perguntas diferentes.

- concluídas: **55**, mediana de **24.3h** e **9** transições da criação ao fim
- gargalo: **`criada`** com 1378.7h somadas em 90 passagens
- viva parada há mais tempo: **T-068** em `contexto_pendente` há 47.7h

| estado | espera acumulada | passagens | média |
|---|--:|--:|--:|
| `criada` | 1378.7h | 90 | 15.3h |
| `contexto_pendente` | 823.8h | 107 | 7.7h |
| `bloqueada` | 532.6h | 41 | 13h |
| `em_conformidade` | 196.6h | 42 | 4.7h |
| `contexto_pronto` | 145.8h | 62 | 2.4h |
| `resultado_entregue` | 77.1h | 68 | 1.1h |
| `em_revisao` | 69.8h | 66 | 1.1h |
| `montando_contexto` | 64h | 90 | 0.7h |
| `reivindicada` | 37.4h | 62 | 0.6h |
| `executando` | 3.3h | 61 | 0.1h |
| `devolvida` | 3.3h | 1 | 3.3h |

## Achados

### alta — dono: quem formula a tarefa

1 de 1 falhas nao chegaram a testar o que prometiam. Isso e defeito de formulacao, nao de execucao, e cada uma consumiu um ciclo de montagem, execucao e revisao antes de aparecer.

### alta — dono: quem consegue produzir o artefato

8 entidade(s) com parecer bloqueante aberto: T-049, T-052, T-055, T-066, T-067, T-076, T-080, T-085. Trabalho a jusante segue se apoiando no que esta contestado.

### baixa — dono: quem cria a tarefa: planejador ou diretor

O estado que mais acumula espera e 'criada': 1378.7h somadas em 90 passagens, media cumulativa de 15.3h por passagem. A soma e vitalicia e cobre toda tarefa que ja passou pelo estado, viva ou terminal, e nao so as que estao paradas agora; a media e amortecida por construcao e nao e taxa recente. Este achado e registro, nao veredito: o limiar que decidiria se 'criada' e defeito ainda nao existe.

### baixa — dono: curador

3 oportunidade(s) marcada(s) para virar lab e ainda sem lab.
