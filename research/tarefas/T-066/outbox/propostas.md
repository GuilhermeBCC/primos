---
id: PROP-T-066
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-20
atualizado_em: 2026-08-20
decidido_por: agente-1
decididas: 8
---

# Propostas desta tarefa

> Escrito pelo executor, criado pelo revisor. Nada aqui existe na fila ate ser
> confirmado — propor e barato de proposito; admitir e de outro ator.

> **Aviso ao revisor que for confirmar, medido em OP-261 e OP-285:** `propor.js confirmar`
> resolve a raiz de tarefas contra `process.cwd()`. Rode-o da RAIZ do repositorio, nunca de
> dentro de `research/tarefas/T-066/`, ou a arvore fantasma `T-066/research/tarefas/T-001`
> nasce com ID que colide com o T-001 real.

> **Classe das oportunidades, por OP-291:** `propostas.md` nao tem campo `classe` e
> `oportunidades.js` recusa `--tipo defeito` sem `--classe`. A classe que EU medi vai escrita
> no comando pronto de cada bloco abaixo, para que ela nao acabe escolhida por quem admite.

### tarefa: conferir por execucao se o 0.894 de C-013 e o 0.893 do documento base sao a mesma medicao
- objetivo: compilar m2_ec_fast.cpp e m2_ec_logdetrend.cpp congelados e medir theta_EC do metodo de detrend LINEAR na mesma entrada, decidindo se a diferenca 0.894 (REGISTRY:101) x 0.893 (resultados_m2_ec_logdetrend_2026-05-17.md, tabela) e arredondamento da mesma corrida ou duas medicoes distintas
- morte: falha se os dois programas devolverem theta_EC linear identico ate a terceira casa decimal na mesma entrada, porque entao 0.894 e 0.893 sao a mesma medicao arredondada, a anomalia A7.1 de T-066 e ruido documental e nao ha o que registrar
- porque: T-066 A7.1 mediu que o documento que se declara "Documento base para o claim C-013" nao contem a string 0.894 em nenhuma das suas linhas (0 acertos na varredura), registra LINEAR=0.893 e elege LOG=0.547 como melhor resultado; sem execucao nao da para separar defeito de redacao de duas corridas diferentes, e T-066 nao roda programa por escopo

### tarefa: aplicar o teste de consumidor de T-066 as 71 linhas de claim do REGISTRY que ficaram fora do passivo de T-055
- objetivo: rodar o mesmo teste K1-K3 com T1-T2 de T-066 sobre as 71 linhas de claim restantes do REGISTRY congelado e medir em quantas existe consumidor achado trivialmente que a linha nao nomeia, decidindo se o 6/8 de T-066 e propriedade do passivo ou do registro inteiro
- morte: falha se menos de 10 das 71 tiverem consumidor achado trivialmente, porque entao o padrao medido em T-066 e especifico do passivo de rotulo e generaliza-lo para o REGISTRY seria erro de extrapolacao
- porque: T-066 mediu 6 de 8 e a partida por classe deu 4/4 na metade que T-055 admitiu por inferencia contra 2/3 na metade que entrou por grep; com n=8 e sem controle nao da para dizer se isso e do passivo ou do registro, e a pratica (a) que o dono vai decidir vale para todas as linhas, nao para as oito

### oportunidade: REGISTRY:174 declara "Artigo 799 linhas" como evidencia de C-050 e o artigo congelado tem 798 linhas visiveis
- tipo: defeito
- porque: contado nos bytes congelados (sha256 23e2fc7e, 35.980 B) por Parte D1 de research/tarefas/T-066/outbox/codigo/varredura.js: 798 terminadores LF, ultimo byte E LF, logo nenhuma linha visivel sem terminador e wc -l nao subconta; awk END NR confere 798; a diferenca e 1 e RESUMO.md:3, :54, :72 e analise_claims_fronteiras.md:31 repetem os mesmos 799; o unico localizador que C-050 oferece e uma contagem de linhas, e ela nao resolve exatamente; comando pronto: node research/ferramentas/oportunidades.js criar --tipo defeito --classe registro --titulo "REGISTRY:174 declara Artigo 799 linhas como evidencia de C-050 e o artigo congelado tem 798 linhas visiveis com o ultimo byte em LF" --origem "T-066" --papel-alvo curador

### oportunidade: o documento que se declara base de C-013 nao contem em nenhuma linha o numero que C-013 registra
- tipo: defeito
- porque: resultados_m2_ec_logdetrend_2026-05-17.md:2 escreve "Documento base para o claim C-013" e a varredura por 0.894 devolve 0 acertos nesse arquivo (Parte B de varredura.js, 3 acertos no arquivo, todos por C-013 ou theta_EC); a tabela dele registra LINEAR=0.893 e elege LOG=0.547; um leitor que seguir o localizador declarado pelo proprio documento nao encontra o numero registrado; comando pronto: node research/ferramentas/oportunidades.js criar --tipo defeito --classe registro --titulo "o documento que se declara base de C-013 registra LINEAR 0.893 e LOG 0.547 e nao contem 0.894 em nenhuma linha" --origem "T-066" --papel-alvo revisor-critico

### oportunidade: a pasta de pesquisa inteira da fronteira F-03 nunca invoca a Lei do Ressonador que C-020 diz governar a transicao
- tipo: defeito
- porque: grep -c sobre os 6 arquivos textuais de legacy/brain/pesquisas/complexidade_np_bacias_crt/ da 0 ocorrencias de Ressonador e 0 de C-020 em todos os seis, incluindo draft_artigo_fase1.tex, que e a forma de consumidor que a pratica (a) de T-055 aceita por nome; a linha de pesquisa trabalha inteira sobre K_crit ~ 0.43 pi(B)^2 e Jacobsthal; C-020 e a unica das oito linhas cujo negativo de consumidor cobre a pasta de pesquisa inteira da sua fronteira, e isso e mais forte que ausencia de localizador; comando pronto: node research/ferramentas/oportunidades.js criar --tipo defeito --classe pesquisa --titulo "os 6 arquivos textuais de complexidade_np_bacias_crt tem 0 ocorrencias de Ressonador e 0 de C-020: a linha de pesquisa que C-020 declara unificar nunca invoca a lei" --origem "T-066" --papel-alvo revisor-critico

### oportunidade: draft_artigo_fase1.tex lista o artigo de C-050 na bibliografia e nunca o cita no corpo
- tipo: defeito
- porque: Parte D2 de varredura.js mede bibitem BaciasCompostasCRT em draft_artigo_fase1.tex:207 e 0 ocorrencias de cite com essa chave no corpo; as 8 chaves efetivamente citadas sao CKT91, Erdos50, FGKMT18, HajduSaradha12, Iwaniec78, MSL92, MZKST99 e OEIS_A048670; entrada bibliografica orfa nao e secao de preprint que usa o resultado, e a diferenca entre as duas e exatamente o que a pratica (a) de T-055 cobra; comando pronto: node research/ferramentas/oportunidades.js criar --tipo defeito --classe registro --titulo "draft_artigo_fase1.tex traz bibitem do artigo de C-050 na linha 207 e nenhuma citacao dele no corpo, contra 8 chaves citadas" --origem "T-066" --papel-alvo curador

### oportunidade: o rito manda declarar o teste operacional antes de abrir artefato e a outbox nao tem onde carimbar a declaracao
- tipo: defeito
- porque: as instrucoes de T-066 obrigam declarar no resultado.md, ANTES de abrir o primeiro artefato, o teste operacional de duas palavras do criterio de morte, e a nao muda-lo; mas resultado.md so e escrito no fim, e a unica parte cuja ordem um auditor consegue verificar e a que virou CODIGO congelado em outbox/codigo/, porque o montador ampliou a allowlist; nos bundles com allowlist padrao (so resultado.md e propostas.md) nao ha nenhum lugar auditavel, e a pre-registracao vira palavra do executor; comando pronto: node research/ferramentas/oportunidades.js criar --tipo defeito --classe plataforma --titulo "o rito obriga pre-registrar o teste operacional antes de abrir artefato e a outbox padrao nao tem superficie para carimba-lo: so codigo congelado e auditavel quanto a ordem" --origem "T-066" --papel-alvo montador-contexto

### oportunidade: C-045 e hospedada em F-05 e as duas unicas passagens que afirmam as seis equivalencias moram em F-04
- tipo: registro
- porque: as afirmacoes estao em legacy/brain/pesquisas/ponte_mat_cs/17_fatos.md:359 e revisao_completa.md:256, pasta de F-04, e nenhum documento de legacy/brain/pesquisas/teoria_rh/, a pasta de F-05, afirma as seis; quem seguir a fronteira declarada para achar a producao de C-045 procura na pasta errada; e defeito de producao e nao de consumo, portanto fora do eixo de T-066 e registrado por papel secao 7; comando pronto: node research/ferramentas/oportunidades.js criar --tipo registro --titulo "C-045 e hospedada em F-05 e as duas passagens que afirmam as 6 equivalencias sem violacao moram na pasta de F-04" --origem "T-066" --papel-alvo curador

## Decisão de agente-1 em 2026-08-20

- **criada** `T-087` — conferir por execucao se o 0.894 de C-013 e o 0.893 do documento base sao a mesma medicao
- **recusada** 2 (aplicar o teste de consumidor de T-066 as 71 linhas de claim do REGISTRY que ficaram fora do passivo de T-055): nao selecionada pelo revisor
- **recusada** 3 (REGISTRY:174 declara "Artigo 799 linhas" como evidencia de C-050 e o artigo congelado tem 798 linhas visiveis): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 4 (o documento que se declara base de C-013 nao contem em nenhuma linha o numero que C-013 registra): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 5 (a pasta de pesquisa inteira da fronteira F-03 nunca invoca a Lei do Ressonador que C-020 diz governar a transicao): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 6 (draft_artigo_fase1.tex lista o artigo de C-050 na bibliografia e nunca o cita no corpo): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 7 (o rito manda declarar o teste operacional antes de abrir artefato e a outbox nao tem onde carimbar a declaracao): encaminhar por 'node research/ferramentas/oportunidades.js criar'
- **recusada** 8 (C-045 e hospedada em F-05 e as duas unicas passagens que afirmam as seis equivalencias moram em F-04): encaminhar por 'node research/ferramentas/oportunidades.js criar'
