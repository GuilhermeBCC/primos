---
id: PROP-T-310
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-11-27
atualizado_em: 2026-11-27
decidido_por: critico-T310-s1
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

## Nota datada para `research/objetivos/OBJETIVOS.md` (proposta; NAO aplicada)

Veredito da tarefa: nenhuma mudanca e necessaria no bloco do dono. Se o `revisor-integrador` julgar util registrar o contexto assintotico, o texto abaixo e uma nota **fora do bloco do dono**, sem retratar nem enfraquecer o Objetivo 3. O formato de marcadores segue a descricao da secao 9 de `FONTES-E-ESCRITA.md` conforme citada em T-282 (o arquivo em si nao esta no bundle de T-310 e nao foi lido): conferir o formato exato antes de aplicar.

- data: 2026-11-27
- tarefa: T-310 (OP-1020)
- objetivo e linha-alvo: Objetivo 3, paragrafo "Resultados e Limitacoes" (OBJETIVOS.md linha 36), sentenca final sobre chaves de 2048 bits

<!-- inicio-nota T-310 2026-11-27 -->
Nota de contexto (T-310, OP-1020, 2026-11-27). Dois preprints do Cogentic (Google Research, atribuidos pelos READMEs a Gemini 4; sem revisao por pares; Lean nao publicado) afirmam limites gerais de fatoracao: Las Vegas em L_N[1/3,105] e deterministico em O(exp(3 (ln N)^(3/4))). Nenhum enunciado deles trata Fermat, diferenca de quadrados, roda primorial ou semiprimos de fatores proximos; o Objetivo 3 permanece intocado em metodo e resultado. Como contexto: com o(1) := 0 e C_fac := 1 (convencoes declaradas, nao provadas), o limite L_N[1/3,105] fica acima de sqrt(N) para todo N abaixo de cerca de 45 mil bits, e o deterministico so passa abaixo de sqrt(N) acima de cerca de 1,9 mil bits; nenhum dos dois oferece caminho para 2048 bits. Fonte: research/tarefas/T-310/outbox/resultado.md e tabelas/.
<!-- fim-nota T-310 2026-11-27 -->

## Oportunidades

### oportunidade: numero "~98%" do Objetivo 3 sem fonte regeneravel e divergente do 95,2% do legado
- decidido_por: critico-T310-s1
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: OBJETIVOS.md linha 36 diz que a topologia "aniquila ~98% do espaco de busca"; o documento legado `fatoracao_hibrida_crt_vs_sieve.md` linha 51 diz 95,2% saltados (4,8% restantes) para M1 = 30030; a reconstrucao de T-310 (`outbox/codigo/custos-fatoracao.js`, definicao: fracao de A mod p com A^2 - N quadrado ou zero mod p, primos 2..13, N do documento) da 4.196% restantes (95.804% saltados; saida do script: "produto dos primos = 30030; saltados = 95.804%"). Tres numeros, nenhum com script no repositorio (`fatorador_crt_omp.c` nao esta em `fontes-legadas/`). AGENTS.md 2.4: sem fonte regeneravel e nao-verificado. Custo de nao fazer: o Objetivo 3 continua citando um numero que ninguem reproduz.

### oportunidade: licoes_gnfs_matrioska.md linha 3 apresenta o GNFS como sub-exponencial sem a qualificacao de heuristico
- decidido_por: critico-T310-s1
- tipo: registro
- porque: o paper integer_factorization afirma (secao 1.1, p. 2) que o GNFS roda em L_N[1/3,(64/9)^(1/3)] "so sob heuristicas nao provadas de suavidade, decomposicao e posto cheio"; o texto legado diz que o GNFS "quebrou essa barreira atingindo complexidade sub-exponencial" sem a ressalva. Complemento, nao erro de calculo; vale uma nota quando o documento migrar.

### oportunidade: os dois READMEs do Cogentic citam o mesmo identificador arXiv:2609.40324 para dois papers diferentes
- decidido_por: critico-T310-s1
- tipo: registro
- porque: `integer_factorization/README.md` e `deterministic_factoring_l34/README.md` (commit 215d34f3e54a) trazem o mesmo link arXiv para papers com enunciados distintos (54 e 59 paginas). Pode ser um preprint unico com varias pastas, ou erro de README. Conferir o arXiv exige rede e esta fora do bundle de T-310; fica pendente. Nao muda nenhuma conclusao de T-310.

## Decisão de critico-T310-s1 em 2026-11-28

- **encaminhada** 1 (numero "~98%" do Objetivo 3 sem fonte regeneravel e divergente do 95,2% do legado): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 2 (licoes_gnfs_matrioska.md linha 3 apresenta o GNFS como sub-exponencial sem a qualificacao de heuristico): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **recusada** 3 (os dois READMEs do Cogentic citam o mesmo identificador arXiv:2609.40324 para dois papers diferentes): nao selecionada pelo revisor
