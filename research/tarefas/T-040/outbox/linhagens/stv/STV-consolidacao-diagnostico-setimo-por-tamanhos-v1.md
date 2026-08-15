---
id: STV-consolidacao-diagnostico-setimo-por-tamanhos-v1
tipo_documento: sintese.nota_tecnica
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/consolidacao_diagnostico_setimo_por_tamanhos_v1.md`
> - **digest da origem:** `69c8e416f874cf73…`
> - **o original declara:** *"Status: Resultado experimental local"* · *"Nivel de Rigor: R2 computacional local"* · *"Status: `PASSOU`."*

---
# Consolidacao do diagnostico setimo por tamanhos

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R2 computacional local

## Resumo

Esta nota consolida os diagnosticos das orbitas de grau `7` por tamanhos
`48/24/12/8`. O objetivo e decidir se ja ha informacao suficiente para tentar
um subtotal setimo ou se primeiro e necessario explicar as orbitas
`SEM_AJUSTE_BASELINE` e os residuos modulo `p-5`.

## Resultado da Auditoria

A consolidacao passou:

- `total_orbitas=108`;
- tamanhos conferidos: `48:48`, `24:36`, `12:18`, `8:6`;
- `73/108` orbitas com baseline conservador;
- `35/108` orbitas `SEM_AJUSTE_BASELINE`;
- `78/108` orbitas falham divisibilidade por `p-5` em todos os seis primos;
- `5` vetores `SEM_AJUSTE_BASELINE` recorrentes.

Vetor recorrente dominante:

```txt
(-48, 312, -912, 2112, -600)
```

Ele aparece em `11` classes sem baseline distribuídas por todos os tamanhos:
`48`, `24`, `12` e `8`. Isso sugere uma familia faltante comum ou um
cancelamento transversal que deve ser auditado antes de qualquer subtotal de
grau `7`.

## Hipotese

Se as orbitas sem baseline dos diferentes tamanhos compartilham vetores de
treino recorrentes, entao existe uma familia faltante comum a ser investigada
antes de qualquer subtotal setimo.

## Predicao

A consolidacao deve mostrar:

- total de orbitas por tamanho;
- total com baseline e sem baseline;
- falhas de divisibilidade por `p-5`;
- vetores de treino recorrentes entre classes `SEM_AJUSTE_BASELINE`;
- recomendacao operacional para a proxima tarefa.

## Criterio de Sucesso

O teste passa se agregar exatamente `108` orbitas setimas e se os subtotais por
tamanho coincidirem com a classificacao S1-287:

```txt
48:48, 24:36, 12:18, 8:6
```

## Criterio de Fracasso

Falhar se algum CSV estiver ausente, se o total nao for `108`, ou se os
tamanhos nao coincidirem com o histograma orbital.

## Validacao Computacional

- Arquivo: `validacoes/consolidacao_diagnostico_setimo_por_tamanhos.py`
- Entrada: `resultados/diagnostico_setimas_tamanho{48,24,12,8}_c4_gamma.csv`
- Saida: `resultados/auditoria_consolidacao_diagnostico_setimo_por_tamanhos.txt`
  e `resultados/consolidacao_diagnostico_setimo_por_tamanhos.csv`
- Status: `PASSOU`.
- Resultado: vetores recorrentes sem baseline detectados; subtotal setimo deve
  aguardar auditoria desses vetores.

## Red Team

- Contraexemplo simples: vetores recorrentes podem representar apenas valores
  iguais na amostra, nao familia estrutural.
- Risco de artefato: baseline conservador pode inflar `SEM_AJUSTE_BASELINE`.
- Risco semantico: subtotal setimo nao deve ser chamado de modular ou
  hipergeometrico sem novo gate.
- Conclusao: manter `X_k` e `W_3` bloqueados.

## Proximo Passo

Auditar os vetores recorrentes `SEM_AJUSTE_BASELINE`, começando pelo vetor
dominante `(-48,312,-912,2112,-600)`, e medir residuos modulo `p-5` por vetor.
