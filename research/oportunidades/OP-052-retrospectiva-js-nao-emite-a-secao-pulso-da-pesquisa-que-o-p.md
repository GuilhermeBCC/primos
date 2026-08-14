---
id: OP-052
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: aberta
origem: protocolo pulso-da-pesquisa, criado por instrucao do dono em 2026-08-14
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-052 — retrospectiva.js nao emite a secao Pulso da pesquisa que o protocolo exige

## Oportunidade

`research/governanca/protocolos/pulso-da-pesquisa.md` §4 exige uma seção `## Pulso da
pesquisa` em todo `avaliacao.retrospectiva`, e `research/ferramentas/retrospectiva.js`
não a emite: norma e código divergem desde 2026-08-14 e nada os compara.

## Por que vale

Enquanto a ferramenta não emite o pulso, cada retrospectiva depende de um agente lembrar
de computar as cinco medidas do §2 à mão — regra que depende de lembrar depende de sorte
(`melhoria-continua.md` §5). Sem os números, a regra do vazio (§3) nunca dispara, e o
estado que o protocolo existe para acusar — rito andando com ciência parada — volta a ser
invisível. A retrospectiva de 2026-08-14 (`research/projecoes/retrospectiva-2026-08-14.md`)
mostra o risco: 41 tarefas medidas, nenhum número sobre pesquisa.

## Custo estimado

Pequeno: `retrospectiva.js` já reconstrói eventos de tarefas e lê a fila; falta agregar
tipo da oportunidade de origem, hipóteses testadas (terminais que responderam à pergunta,
incluindo `falhou` pelo próprio critério), claims que mudaram de fase (via
`propriedade.md`/espinha) e atividade por lab. O que encarece: mapear tarefa → tipo da
oportunidade de origem, se esse vínculo não estiver nos eventos.

## Critério de morte

Rodar `node research/ferramentas/retrospectiva.js` e a projeção gerada não conter a seção
`## Pulso da pesquisa` com as cinco medidas do §2 numeradas e com fonte — ou os números
emitidos divergirem de uma contagem manual nos mesmos artefatos.

## Busca de duplicata

Buscado "pulso" e "pesquisa" em `research/oportunidades/` e na fila
(`research/projecoes/fila-oportunidades.md`, 51 itens em 2026-08-14): nenhuma oportunidade
trata de medir progresso científico. As retrospectivas existentes
(`retrospectiva-2026-08-12/13/14.md`) medem apenas fluxo, por declaração própria.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
