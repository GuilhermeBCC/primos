---
id: PROP-T-275
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-10-27
atualizado_em: 2026-10-27
decidido_por: critico-T275-s1
decididas: 4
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

### oportunidade: nota datada em draft_artigo_fase1.tex l.218 (FGKMT como estado da arte de gaps maximais)
- decidido_por: critico-T275-s1
- tipo: registro
- porque: o draft chama FGKMT de estado da arte; long_gaps.pdf (openai/LongGapsBetweenPrimes) declara cota maior por fator log_2 X / log_3 X, condicional a correcao do manuscrito (Lean self-assessed). Nota sobreposta pelo integrador via sobrepor-nota.js, sem reescrever; sem ela o draft afirma estado da arte desatualizado (resultado.md G1).

### oportunidade: Territorio novo em uniformidade_elliott_halberstam.md contradiz o proprio §3 e paper_primorial_dilation.md
- decidido_por: critico-T275-s1
- tipo: defeito
- classe: conclusao-alem-da-amostra
- porque: §5 diz que nao existe BV com nivel > 1/2 para qualquer familia de modulos, e §3 do mesmo documento e paper_primorial_dilation.md citam Zhang/Maynard-Tao com nivel > 1/2 para modulos smooth; independe dos tres repositorios (resultado.md G5a). Corrigir antes de qualquer uso do "Territorio novo".

### oportunidade: baseline gulosa de Erdos-Rankin para o annealing da Frente G
- decidido_por: critico-T275-s1
- tipo: pesquisa
- porque: o excerto de long_gaps.pdf descreve escolha gulosa de uma classe residual por primo; implementar para B <= 307 e comparar com o annealing (gap de 1726 compostos) da uma linha de base barata; risco de falsa analogia alto (regime assintotico com primos auxiliares). Hipotese, nao resultado (resultado.md §6).

### oportunidade: vao de literatura do artigo principal de PrimeGaps186 e do corpo de Polymath 8b / FGKMT
- decidido_por: critico-T275-s1
- tipo: pesquisa
- porque: "Improved short gaps between primes" (ref. [8] do certificado) nao esta no repositorio; sem ele nao se le o que de fato implica DHL[40,2]; Polymath 8b e FGKMT lidos so por abstract. Afirmacao de ausencia ou de comparacao fina depende do corpo (AGENTS.md 2.11).

## Decisão de critico-T275-s1 em 2026-10-27

- **encaminhada** 1 (nota datada em draft_artigo_fase1.tex l.218 (FGKMT como estado da arte de gaps maximais)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo registro'
- **encaminhada** 2 (Territorio novo em uniformidade_elliott_halberstam.md contradiz o proprio §3 e paper_primorial_dilation.md): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe conclusao-alem-da-amostra'
- **encaminhada** 3 (baseline gulosa de Erdos-Rankin para o annealing da Frente G): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
- **encaminhada** 4 (vao de literatura do artigo principal de PrimeGaps186 e do corpo de Polymath 8b / FGKMT): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo pesquisa'
