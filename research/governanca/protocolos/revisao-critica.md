---
id: research.protocolo.revisao-critica.v1
tipo_documento: governanca.protocolo
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

# Protocolo de revisão crítica

**Escopo:** toda entrega que afirme resultado, antes de qualquer integração.
Executado pelo [[research/governanca/papeis/revisor-critico.md]].

## 1. Quando é obrigatória

| entrega | revisão crítica |
|---|:--:|
| afirma resultado, mede quantidade ou sustenta enunciado | **obrigatória** |
| reproduz resultado conhecido sem reivindicar novidade | obrigatória, escopo reduzido |
| falha operacional ou devolução formal | dispensada |
| tarefa puramente documental sem enunciado | dispensada |

Dispensa é registrada com motivo. Não existe dispensa por pressa.

## 2. Entrada

O crítico recebe o mesmo bundle do executor, mais a entrega fechada. Não recebe — e não
pede — o histórico de discussão da tarefa: ele julga o que está escrito, não a intenção.

## 3. Sequência

1. **Contrato:** o que a tarefa prometeu medir, e com qual critério de morte;
2. **Execução:** o que foi de fato medido, e em que domínio;
3. **Lacuna:** a distância entre 1 e 2, declarada antes de qualquer julgamento de mérito;
4. **Nulo:** existe? foi medido no mesmo conjunto de pontos? o efeito sobrevive a ele?
5. **Controles:** confundidor, vazamento, seleção pós-hoc, ajuste sem poder discriminante;
6. **Linguagem:** a conclusão cabe no rigor declarado, ou excede o medido?
7. **Tentativa de refutação:** o crítico constrói ativamente a explicação rival mais barata
   que produziria o mesmo resultado. Se ela existir e não tiver sido excluída, é achado
   `bloqueante`;
8. **Sobrevivência:** o que resistiu, declarado explicitamente.

## 4. Saída

Um `avaliacao.revisao_critica` com, no mínimo:

- `## Contrato e execução` — passos 1 a 3;
- `## Achados` — um item por achado, com severidade e **menor conserto**;
- `## Explicação rival` — a alternativa mais barata, e por que foi ou não excluída;
- `## O que não caiu` — o que sobreviveu à tentativa de refutação;
- `## Oportunidades` — o que virou item de fila em vez de bloqueio.

## 5. Limites

O parecer não decide destino da entrega — decide **se ela pode ser integrada como escrita**.
Reescrever escopo é do autor; aceitar, devolver ou escalar é do integrador; mudar norma é
do dono. O crítico que propõe a tese substituta deixou de ser crítico e vira parte
interessada, e seu parecer perde valor por construção.
