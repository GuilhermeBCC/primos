---
id: Z-111
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: promovida
alvo: AGENTS.md
origem: arquiteto + dono (chat 2026-11-28)
ator_fechamento: sub-orq1210-d
op: OP-1091
criado_em: 2026-11-28
atualizado_em: 2026-12-10
---

# Z-111 — DEC-009 secao 4 nao chegou aos textos que mudou: DEC-006, protocolo de oportunidades e OP-670 dizem que norma e do dono e citam DEC-009 zero vezes; AGENTS.md nao diz de forma direta que toda regra muda pelo fluxo

## O que esta errado

`DEC-009` secao 4 (2026-09-08) tirou do dono a exclusividade de mudar norma, mas `research/governanca/DEC-006-oportunidade-sem-desfecho-ganha-estado-proprio.md` (linhas 128-130, "e norma"), `research/governanca/protocolos/oportunidades.md` (linha 182, "Enquanto nao houver decisao do dono") e OP-670 (Decisao de 2026-09-23) seguem lendo norma como do dono e citam DEC-009 zero vezes (`grep -c DEC-009` deu 0 nos tres). `AGENTS.md` cita DEC-009 uma vez (linha 105), so sobre a barra, e nao diz de forma direta que toda regra muda pelo fluxo. O arquiteto escalou a faixa falhou/cancelada ao dono em 2026-11-28 por ler esse texto velho; o dono cobrou: "nao existe e uma decisao que so voce pode tomar".

## O menor conserto

(1) Em `AGENTS.md`, perto do topo, uma frase direta: toda regra muda pelo fluxo (tarefa, critico, integrador, quorum por nivel de DEC-010); o dono so publica, aprova originalidade, responde intencao irreconstruivel e veta (escalada-ao-dono.md secao 1, itens 3 a 5). (2) Nos tres textos acima, nota datada apontando DEC-009 secao 4, sem reescrever o registro. AGENTS.md e protocolo sao norma: passa pelo rito com tarefa, nao por ato da zeladoria. A parte (2) de DEC-006 e oportunidades.md pode ser feita por T-311, que ja toca esses arquivos.
