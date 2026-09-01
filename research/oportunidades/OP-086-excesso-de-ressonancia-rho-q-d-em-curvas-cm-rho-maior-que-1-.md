---
id: OP-086
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: objeto do LAB-CURVAS-ELIPTICAS-SCHOOF formulado por T-034; dono mandou por ciencia na esteira, 2026-08-15
criado_em: 2026-08-15
medido_em:
  - research/labs/curvas-elipticas-schoof/lab.md@fdaaea490780
atualizado_em: 2026-08-31
---

# OP-086 — excesso de ressonancia rho(q,d) em curvas CM: rho maior que 1 sse (d/q)=+1, e so funcao de d, fora dos 16 discriminantes ajustados

## Oportunidade

`ρ(q,d) > 1 ⟺ (d/q) = +1`, e `ρ` é função só de `d` (não da curva) — isso continua
valendo **fora** dos 16 discriminantes já ajustados, e falha em curvas genéricas (sem CM),
como o objeto do lab prevê?

## Por que vale

É o objeto declarado do `LAB-CURVAS-ELIPTICAS-SCHOOF`
(`research/labs/curvas-elipticas-schoof/lab.md:20`, formulado por T-034), e a pergunta tem
artefato pronto: motor Schoof/CM validado (claims C-014/C-016/C-106/C-107 confirmados),
dezenas de scripts e CSVs em `obsidian/labs/curvas_elipticas_schoof/codigo/` — dado novo é
barato de produzir.

## Custo estimado

Pequeno-médio: rodar o motor existente em discriminantes frescos e ≥1 curva genérica de
controle; sem escrever em `obsidian/`.

## Critério de morte

Contraexemplo: um `d` com `(d/q)=+1` sem excesso de ressonância, ou curva genérica com
excesso — cai a lei como enunciada. Saída alternativa legítima: a fatoração de Hecke
`L(E,s)=L(ψ,s)L(ψ̄,s)` fecha a lei como consequência demonstrada, e a tarefa vira
formalização em vez de medição.

## Busca de duplicata

Buscado "ressonancia", "rho", "schoof", "CM" na fila e em `research/oportunidades/`:
nenhuma OP viva sobre `ρ(q,d)`. As 3 OPs de pesquisa abertas (OP-023, OP-060, OP-076)
tratam de painel de revisores, bacia K e gate documental.

## Decisão

**Recusada pelo planejador em 2026-08-31.** A fila de tarefas está no teto (22/12): nenhuma
oportunidade pode virar tarefa nesta rodada. A oportunidade passa bem nas seis perguntas
(objeto de lab vivo, artefato/motor já validado, critério de morte por contraexemplo, sem
duplicata). Recomendo reabrir quando houver vaga.
