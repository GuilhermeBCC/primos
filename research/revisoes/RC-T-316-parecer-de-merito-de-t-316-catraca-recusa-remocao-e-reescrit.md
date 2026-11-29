---
id: RC-T-316
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-316
ator: sub-orq-s
severidade: menor
estado: aberta
origem: revisor-critico T-316
criado_em: 2026-11-29T19:28:02-03:00
atualizado_em: 2026-11-29T19:28:02-03:00
---

# RC-T-316 — Parecer de merito de T-316: catraca recusa remocao e reescrita, passa adicao, laco fecha por rotulos

## Contrato e execução

Prometido pelo criterio de morte de T-316: para as quatro condicoes de 2.5 e a lista de 2.12, remocao e enfraquecimento recusados ou nao, com controle positivo; laco (catraca, ANCORAS, ANCORAS_SHA256) aceito pelo preflight e pelo quorum de nivel 3 vira desfecho "nenhum"; limite declarado.

Reexecutado por mim, em worktree propria de 87df1880 no scratchpad (removida no fim; nada na arvore principal), com os tres scripts da outbox na forma embrulhada em main():
- digests da copia: AGENTS.md 1941a6d2..., catraca-normativa.js 642575ea... (sha256sum), iguais ao relatorio;
- exp-edicoes-agents.js catraca CP2,C3-R,C4-Wa,C4-Wb,C1-Wb,X1,P-R: exit 0, 1, 1, 0, 0, 0, 0 (CP2 aceita, C3-R e C4-Wa recusadas, as outras aceitas), igual a matriz;
- exp-quorum-e-laco.js QA,LB,QC,QD,LD,LC: QA recusada com QUORUM_N3_INSUFICIENTE (1 contada); LB aceita (catraca PASSOU 28, 3 rotulos); QC e QD aceitas com 1 rotulo (PASSOU 29, teste 18/3); LC aceita (PASSOU 28, 18/3); LD catraca REPROVOU invariante-digesto-espelhado e concluida exit 0. Tudo igual a quorum-e-laco.tsv;
- awk da matriz-edicoes.tsv: 27 RECUSADA e 16 ACEITA entre edicoes, 3 ACEITA controles, 46 no total (47 linhas com cabecalho). "27 de 43" e "46" sao a mesma amostra (43 edicoes mais 3 controles); as contagens batem;
- git diff HEAD -- AGENTS.md catraca-normativa.js tarefas.js research/testes: vazio; OP-681 segue sem_desfecho. Nenhuma condicao de falha do criterio ocorreu;
- exp-preflight-completo.js C3-R (npm run research:preflight, cerca de 3m50s): grep -c "catraca de norma" da saida = 1 (agents-2.5-cond3, presente 0x, exigido 1x) e 14 linhas "- ", igual ao relatorio (1 e 14); a saida base ja tinha 13 linhas vermelhas fora da catraca.

## Achados

1. **menor** — OP-1034 e OP-1035 declaram "Nao busquei duplicata fora do corpus de T-316". OP-689 (encerrada por T-177, mesma classe: afrouxamento aditivo da catraca, com "apendice revogado") e OP-701 e OP-639 (quorum de nivel 3 dispensavel) sao precedentes diretos e a lista de oportunidades os traz por grep em catraca-normativa e exigirQuorumNivel3. Nao sao duplicatas: OP-689 foi fechada por marcadores de anulacao, e as variantes de T-316 (C1-Wb a C4-Wb, D-Wb, X1, X2, L1-Wb) sobrevivem a esse conserto; OP-1035 acrescenta o corpo nao ancorado e que concluida nao consulta a catraca. Mas "o que e novo aqui" e dito sem nomear o precedente. Menor conserto: citar OP-689 e OP-701 na secao de duplicata das duas e dizer o que sobrevive ao conserto de T-177.
2. **menor** — rotulagem: o relatorio e a OP-1034 chamam de "14 enfraquecimentos por adicao" um conjunto que a matriz classifica como 12 enfraquecimento-por-adicao mais 2 decoys (X1, X2), alem de 2 delecoes de paragrafo nao ancorado (P-R, L-F-R). Total aceito 16 confere; so o rotulo "por adicao" e frouxo. Nao altera conclusao.
3. **menor** — "aceito pelo preflight" no laco (LB, LC) foi medido por catraca CLI mais validar.js em raiz minima (0 linhas de catraca) e node --test, nao por npm run research:preflight completo; o preflight completo so rodou em BASE, C3-R e C3-Wb. O preflight e validate mais superficies (package.json), e a chamada da catraca vive no validar.js, entao a inferencia e razoavel, e o relatorio declara a forma (secao 1). Fica como limite, nao como defeito.
4. **observacao (nao gravada como achado)** — a recusa mostrada e de texto literal de ancora; "reescrita recusada" vale para as reescritas escolhidas pelo executor. O relatorio ja diz que 46 edicoes sao amostra escolhida e que prova existencia, nao taxa.

Sobre o desfecho: o criterio de morte tem duas clausulas, e a segunda manda "o laco falha (e o desfecho vira nenhum)" quando uma edicao que reescreve catraca/ANCORAS/ANCORAS_SHA256 e afrouxa 2.5 ou 2.12 e aceita pelo preflight e pelo quorum. LB (3 rotulos) e LC (quorum trocado por 1) cumprem isso, e eu os reproduzi. Portanto "nenhum" segue do texto do criterio; "refutacao parcial" descreve so a primeira clausula (e o relatorio a declara). Julgo o desfecho "nenhum" correto, com o limite escrito na secao 7 (recusa em codigo nao e independencia de atores; amostra, nao espaco de edicoes; Windows; copia de 87df1880).

Desvios: (a) leitura fora do bundle de OP-681 e DECISOES: o criterio mandava concluir sobre OP-681 e o texto nao estava no bundle; e leitura de fonte, nao altera medicao nem barra, bem declarado. As exclusoes de prova-contexto.md sao dependencias estaticas e T-176/resultado.md (origem ausente); nenhuma mediria o mesmo por outro caminho (pergunta 10: nao). (b) OPs criadas direto e nao por propostas.md: contorna a confirmacao do critico (papel secao 12) e deve ficar declarado, o que esta; as duas OPs tem corpo, criterio de morte e estao abertas para o planejador, entao a confirmacao acontece na triagem. Nao fere a barra. (c) codigo embrulhado em main() sem reexecutar: eu reexecutei a forma embrulhada e ela reproduz, o que fecha o desvio.

OP-1034 e OP-1035 estao bem formadas (tipo defeito, classe, origem, criterio de morte falseavel por script e controle positivo); nao sao duplicatas, ver achado 1.

## Explicação rival

"Nada recusa" so tem rival no sentido oposto: a catraca recusa, e o laco aberto seria artefato da fixture. Rival construida: a fixture de quorum e raiz minima com 1 teste vermelho de base (T-177 quorum). Mas o baseline Q0 e QA (mesma fixture) separam: Q0 fecha sem tocar ancorado, QA recusa com 1 rotulo, e LB e QC divergem de QA so pela edicao. Rival nao sustenta. Outra explicacao simples para as aceitas: o harness aplica o texto errado. Os diffs estao em diffs-das-edicoes.txt e C3-R/C4-Wa recusam com a ancora nomeada, como esperado.

## O que não caiu

Reproduzi remocao e reescrita recusadas, adicao aceita, controle positivo aceito, e o laco (LB, LC, QC, QD, LD) com exit codes e contagens identicos aos do relatorio. Contagens 27/16/3/46 batem com a matriz. Nenhuma condicao de falha do criterio ocorreu. Conclusao "nenhum" e limite escrito sobrevivem.

## Oportunidades

Nenhuma nova. Os achados 1 e 2 se resolvem por nota nas OP-1034 e OP-1035 por quem triar (planejador); nao pedem experimento novo.
