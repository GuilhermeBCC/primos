---
id: OP-085
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: pesquisa
estado: encerrada
origem: estado do lab sato-tate-vertical-cliques; SCHEDULER legado S1-311 READY; dono mandou por ciencia na esteira, 2026-08-15
criado_em: 2026-08-15
medido_em:
  - research/labs/sato-tate-vertical-cliques/lab.md@344041a8907d
atualizado_em: 2026-09-07
---

# OP-085 — escada de Paley, item S1-311: graus e caudas de J(p) com gate completo, o proximo passo declarado do lab

## Oportunidade

As distribuições de graus e caudas previstas pela camada `J(p)=2u` (R3 interno) da escada
de Paley sobrevivem ao **gate completo** na faixa que o item `S1-311` do lab declara? É o
próximo passo escrito pelo próprio lab
(`obsidian/labs/sato_tate_vertical_cliques/LOG_PESQUISA.md:208-215`, item 1, `READY`).

## Por que vale

É o carro-chefe do dono, e o item está órfão: a fila do SCHEDULER legado não tem mais quem
a consuma — o loop antigo foi descontinuado — enquanto o lab novo
(`research/labs/sato-tate-vertical-cliques/lab.md`) está `aberta` com objeto declarado.
Esta OP faz a ponte do passo já priorizado para a esteira nova. **Escopo contido**: não
toca `c6/W3` (bloqueada até prova local) nem reivindica originalidade — a linhagem carrega
a retratação `R-13` e exige cautela epistemológica extra.

## Custo estimado

Médio: os scripts do lab existem no legado (`obsidian/labs/sato_tate_vertical_cliques/`);
o executor roda e entrega na `outbox/`, sem escrever em `obsidian/`.

## Critério de morte

O gate completo reprovar graus ou caudas na faixa declarada por `S1-311` — negativo limpo
que encerra a subcamada e se registra como resultado. Falha formal distinta: os artefatos
do gate não reproduzirem (devolve, não conta como ciência).

## Busca de duplicata

OP-076 exerce o gate anti-tautologia sobre 4 documentos `preparada` da linhagem STV — rito
documental, não este experimento. OP-059 trata da sobreposição de escopo com
`ramsey-paley-clique`. Nenhuma OP viva executa `S1-311`.

## Decisão

**Aceita pelo planejador em 2026-08-15.** Encaminhada para `T-050`.

**Correção de atribuição, mesmo dia:** a linha acima é o texto padrão da ferramenta. Esta
tarefa foi criada por **ordem direta do dono** ("coloca ciência na esteira", sessão de
2026-08-15), pelo caminho que `planejador.md` §4 reserva a ele — entra na frente de tudo,
prioridade 0, sem as cinco perguntas. A fila estava no teto (12/12) com as vagas tomadas
por defeitos; as demais OPs de pesquisa (OP-086..089) seguem candidatas na fila normal.
