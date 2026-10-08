---
id: PROP-T-223
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-08
atualizado_em: 2026-10-08
decidido_por: agente-4
decididas: 2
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

### oportunidade: montar-contexto.js build descarta em silencio uma linha de ## Arquivos cuja coluna finalidade contem '|' (T-223: 63 linhas declaradas, 62 congeladas, exit 0, unresolvedReferences vazio)
- decidido_por: agente-4
- tipo: defeito
- classe: regressao
- porque: na montagem de T-223 a linha T-222.c4_gamma.csv de manifesto-montagem.md trazia '|S|' na finalidade; o build saiu com exit 0, sources=62 (build.json) contra 63 linhas declaradas (sed -n '/^## Arquivos/,/^## Exclusoes/p' manifesto-montagem.md | grep "^| " | grep -v "^| entidade\|^|---" | wc -l = 63), e grep -c "c4_gamma.csv" bundle/prova-contexto.md = 0, sem exclusao nem referencia nao resolvida. A entrada principal sumiu do bundle sem aviso; o executor so notou ao abrir o arquivo. O build devia recusar linha com contagem de colunas diferente de 5 (ou escapar o pipe). Perde-se, sem conserto, a garantia de que bundle congelado = manifesto declarado.

### oportunidade: c4(Gamma_p) tambem NAO FECHA com o terceiro momento torcido M3 = sum chi(x)chi(x-1)a_x^3 (d=0..5, 120 primos); registro para quem escolher o proximo gerador
- decidido_por: agente-4
- tipo: registro
- porque: RES-T-223 mediu M3 independente de p^i*{1,u,u^2,T5} (posto cheio 5(d+1) em d=0..5) e c4 NAO FECHA em todo d; quem propuser outro gerador nao deve gasta-lo em momentos de uma variavel de a_x sem antes ler RES-T-223. Candidatos ainda nao testados nascem da expansao de 24*2^14*c4: somas de duas variaveis com dois vertices de grau 3 (ex.: sum chi(x(x-1)y(y-1)(x-y)) a_x a_y).

## Decisão de agente-4 em 2026-10-08

- **encaminhada** 1 (montar-contexto.js build descarta em silencio uma linha de ## Arquivos cuja coluna finalidade contem '|' (T-223: 63 linhas declaradas, 62 congeladas, exit 0, unresolvedReferences vazio)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe regressao'
- **encaminhada** 2 (c4(Gamma_p) tambem NAO FECHA com o terceiro momento torcido M3 = sum chi(x)chi(x-1)a_x^3 (d=0..5, 120 primos); registro para quem escolher o proximo gerador): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
