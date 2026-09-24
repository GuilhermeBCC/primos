---
id: PROP-T-182
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-23
atualizado_em: 2026-09-23
decidido_por: sub-agente-3-u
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

### oportunidade: RC-T-175-r2 achado 3 inverte os limiares de K_crit: o intervalo de fracao (0.000041; 0.000147] da 5/4 e nao 4/3, "primeiro zero" da 6/5 e nao 5/4, e o fonte usa t = 0.001, que da 4/3
- decidido_por: sub-agente-3-u
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: medido em T-182 por `node outbox/codigo/limiares_kcrit.js outbox/tabelas/saida_original_5138c47a.txt` (tabela em `outbox/tabelas/limiares_kcrit_original.txt`). RC-T-175-r2 achado 3 propos ao dossie de C-020 a frase "5/4 contando ate o primeiro zero, 4/3 com qualquer limiar de fracao entre 0.000041 e 0.000147"; pela mesma tabela da Fase 3, o primeiro zero da 6/5, 5/4 e o maior k com contagem > 0, o intervalo (0.000041; 0.000147] da 5/4, e 4/3 sai de t em (0.000879; 0.002566], onde esta o limiar 0.001 do fonte (linhas 230-231 e 272-273 de np_cm_transition.cpp). Se a frase entrou no dossie, ele registra a definicao trocada; o que se perde ao nao conferir e um dossie que explica a anomalia dos dois pares com a regra errada.

### oportunidade: np_cm_transition.cpp tem um segundo defeito alem da linha 82: compute_ap testa um unico ponto e devolve o primeiro candidato que o anula, errado em 5 primos split ate 1e7 mesmo com a linha 82 consertada
- decidido_por: sub-agente-3-u
- tipo: defeito
- classe: passivo-cientifico
- porque: medido em T-182 por `./exato 10000000 200000` (fonte `outbox/codigo/exato_e_kcrit.cpp`, saida `outbox/tabelas/saida_exato_e_kcrit.txt`, linhas `F!=X`) e conferido por forca bruta (`outbox/codigo/bruto_cinco_primos.cpp`): p = 181, 11833, 12721, 28807, 3381727. OP-724 preve no proprio criterio de morte que, se a versao corrigida da linha 82 nao der a contagem exata, "o defeito nao e so este"; a versao corrigida da k = 1 igual a 0.236034 e 0.145571 contra 0.236035 e 0.145570 exatos. O efeito nas tabelas e de uma contagem por classe em k = 1 e nenhum em k >= 2, mas qualquer outro programa do acervo que copie compute_ap (o cabecalho a chama "V9 Eisenstein") herda os dois defeitos; o que se perde ao nao registrar e o conserto de OP-724 ser aplicado como se bastasse.

## Decisão de sub-agente-3-u em 2026-09-23

- **encaminhada** 2 (np_cm_transition.cpp tem um segundo defeito alem da linha 82: compute_ap testa um unico ponto e devolve o primeiro candidato que o anula, errado em 5 primos split ate 1e7 mesmo com a linha 82 consertada): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'
- **recusada** 1 (RC-T-175-r2 achado 3 inverte os limiares de K_crit: o intervalo de fracao (0.000041; 0.000147] da 5/4 e nao 4/3, "primeiro zero" da 6/5 e nao 5/4, e o fonte usa t = 0.001, que da 4/3): nao selecionada pelo revisor
