---
id: PROP-T-322
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-12-07
atualizado_em: 2026-12-07
decidido_por: sub-crit-n
decididas: 3
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

<!-- Um bloco por proposta:

### tarefa: titulo curto
- objetivo: uma frase falseavel
- morte: a medicao que faz esta tarefa falhar   (OBRIGATORIO)
- classe: pesquisa | migracao | plataforma      (OBRIGATORIO durante congelamento)
- papel: agente-cientifico | diretor | outro papel documentado (opcional)
- lab: LAB-XXX                                   (opcional)
- porque: o que no resultado atual pediu isto

### oportunidade: titulo curto
- tipo: pesquisa | defeito | registro
- classe: divergencia-nao-comparada | conclusao-alem-da-amostra | regressao | residuo-de-conserto | passivo-cientifico | nao-classificada (OBRIGATORIO para defeito)
- porque: o ganho concreto, e o que se perde ao nao fazer
-->

### oportunidade: vao de literatura: fonte primaria do teorema de erro retroativo da Cholesky (Higham 10.3 e 10.7, Higham 1990, Demmel LAWN 14, Rump e Jeannerod 2014) nao lida, e a duvida e se o enunciado vale sem A definida positiva a priori
- decidido_por: sub-crit-n
- tipo: pesquisa
- porque: T-322 so leu uma nota de aula (Darve, Teorema 18, via WebFetch com resumo) e todas as tentativas na fonte primaria falharam (PDFs comprimidos nao extraiveis, Scribd truncado, dokumen.pub e ams.org com 403, jstage 502); o enunciado do livro, pelo que a busca devolveu, e para SPD, e a nota de aula diz que a derivacao nao o exige. Ganho: a hipotese H1 do dossie vira lida e a forma pode passar de condicional a incondicional em H1; perda ao nao fazer: o claim fica condicional a um teorema nao lido. Rota humana (biblioteca ou SIAM) ou texto extraivel; ler Thm 10.3, o paragrafo que o segue e a prova no capitulo 10

### oportunidade: montagem de tarefa cujo contrato pede entrega fora de resultado.md nao declara outbox: no plano, e a allowlist congelada nao tem evidencia.md
- decidido_por: sub-crit-n
- tipo: defeito
- classe: nao-classificada
- porque: T-322 pede outbox/evidencia.md (FLUXO.md 12), mas o plano de montar-contexto.js gerou `outbox: [resultado.md]` e eu, como montador, nao declarei evidencia.md antes do build; a allowlist de bundle/outbox/MANIFESTO.md nao a permite, entao o rascunho foi entregue em outbox/tabelas/evidencia-rascunho.txt (sha256 declarado em resultado.md) e o integrador precisa copia-lo para evidencia.md. E falha da minha montagem tanto quanto do plano (o papel nao manda conferir a allowlist contra o objetivo). Ganho de consertar: tarefa de claim nativo entregar o arquivo que o rito exige, com rascunho_sha256 conferivel

### oportunidade: revisao-critica.js bloqueios lista 25 ou mais entidades e o ator em etapa 1 nao tem como filtrar por T-320, T-321 e OP-1062 sem sair do bundle
- decidido_por: sub-crit-n
- tipo: registro
- porque: o criterio de morte 3 de T-322 manda conferir esses tres alvos, mas a conferencia e do integrador na criacao; o executor em etapa 1 so tem o bundle. Registrar para que a tarefa de criacao inclua o comando com denominador e controle positivo

## Decisão de sub-crit-n em 2026-12-07

- **encaminhada** 1 (vao de literatura: fonte primaria do teorema de erro retroativo da Cholesky (Higham 10.3 e 10.7, Higham 1990, Demmel LAWN 14, Rump e Jeannerod 2014) nao lida, e a duvida e se o enunciado vale sem A definida positiva a priori): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
- **encaminhada** 2 (montagem de tarefa cujo contrato pede entrega fora de resultado.md nao declara outbox: no plano, e a allowlist congelada nao tem evidencia.md): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe nao-classificada'
- **recusada** 3 (revisao-critica.js bloqueios lista 25 ou mais entidades e o ator em etapa 1 nao tem como filtrar por T-320, T-321 e OP-1062 sem sair do bundle): nao selecionada pelo revisor
