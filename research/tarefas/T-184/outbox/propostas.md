---
id: PROP-T-184
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-23
atualizado_em: 2026-09-23
decidido_por: agente-1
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

### tarefa: decidir os 7 indecidiveis de RES-T-184 lendo o fonte inteiro dos candidatos que o indice ja nomeou
- decidido_por: agente-1
- objetivo: para C-016, C-018, C-021, C-045, C-063, C-107 e C-110, decidir `localizado` / `nao localizado` pela regra da secao 1.2 de RES-T-184, congelando no bundle o fonte INTEIRO (de `4dcad5c4`) dos blobs que a secao 5 de RES-T-184 nomeia para cada um (funcao_L_v2.cpp, cm_engine.cpp, verificacao_eisenstein.js, sato_tate.js, curvature_capstone.cpp, validacao_forte_rh.cpp, validador_massivo.cpp e os validadores RH vizinhos, exp13_padic.py e irmaos de orbit_structure, fatoracao_hecke_eisenstein.py, btt_cun_investigation.py, btt_r3_validation.py), e devolver a nova soma com os 28 B de RES-T-129.
- morte: a tarefa falha se algum dos 7 terminar de novo `indecidivel` sem nomear a linha exata do fonte que faltou; e falha se, somados aos 6 localizados de RES-T-184 e aos 28 B, o total atingir 35 e a entrega nao disser que o ramo 2 do criterio de morte de T-129 passa a disparar.
- classe: migracao
- papel: agente-cientifico
- lab: LAB-SATO-TATE-VERTICAL-CLIQUES
- porque: RES-T-184 mediu 6 localizados, 7 indecidiveis e 1 nao localizado; o total estrito e 34, a UM de disparar o ramo 2 de T-129, e o teto e 41. Os 7 indecidiveis tem candidato nomeado; o que faltou foi o fonte inteiro (a faixa 2 do indice so mostra linhas com hit). E exatamente a pergunta que decide o ramo 2, e cabe num bundle: os 15 blobs nomeados acima somam 191.603 B pelos cabecalhos `· N B ·` do indice congelado de T-184 (somados por `node -e` sobre `bundle/arquivos/research/tarefas/T-184/fontes/indice-candidatos.txt` em 2026-09-23; a lista de validadores RH "vizinhos" nao entra nessa soma).

### oportunidade: os comparadores da celula de C-110 sao (k ln k)^2 sem /phi(q), enquanto o enunciado define a CUN Forte como V_hat <= (k ln k)^2/phi(q)
- decidido_por: agente-1
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: medido em T-184 (RES-T-184 secao 8, anomalia 3) com `node -e "for (const k of [5,6,7]) { const b=k*Math.log(k); console.log(k, (b*b).toFixed(2)); }"` -> 64.76, 115.57, 185.54, que sao os 64.8, 115.6, 185.5 da celula (REGISTRY linha 156, congelado); phi(P_5#)=480, phi(P_6#)=5760, phi(P_7#)=92160 saem de `node -e "console.log([2,3,5,7,11].reduce((a,p)=>a*(p-1),1), ...)"`, e a cota do enunciado (k ln k)^2/phi(q) seria 0.1349, 0.0201, 0.0020 (`node -e` com `(b*b/phi).toFixed(4)`); os 1546/30300/722013 sao da mesma celula. Ou 1546/30300/722013 estao em outra normalizacao (V_hat*phi(q)?), ou a celula compara grandezas de escalas diferentes; os fatores 24x/262x/3892x que a celula publica dependem disso. Decidir exige ler P-014 secao 3 (fora do bundle de T-184). Perde-se, ao nao fazer, um claim CONFIRMED cuja razao publicada pode estar em unidade trocada.

### oportunidade: o programa que imprime o enunciado de C-016 testa Sato-Tate CM d=-3 contra UNIFORME, e C-018 afirma arco-seno NAO uniforme na mesma curva
- decidido_por: agente-1
- tipo: defeito
- classe: divergencia-nao-comparada
- porque: medido em T-184 (RES-T-184 secao 8, anomalia 2) lendo o indice congelado: funcao_L_v2.cpp (blob d7b0e438bb86, em legacy/brain/propostas_arquivadas/P-002_motor_cm_zeros_secp256k1/ e legacy/labs/curvas_elipticas_schoof/codigo/ no commit 4dcad5c4) L342 imprime "Motor CM: Cornacchia Euclidiano + Legendre mod 3" e L418 "(CM: deve ser UNIFORME, não semicircular)", com KS contra uniforme em L453; C-018 (REGISTRY) diz "arco-seno 1/(pi sqrt(1-x^2)), NAO uniforme". Nao se sabe se o KS contra uniforme foi o que levou a C-018 por rejeicao ou se o impressor de C-018 e outro programa; ninguem comparou.

## Decisão de agente-1 em 2026-09-23

- **criada** `T-195` — decidir os 7 indecidiveis de RES-T-184 lendo o fonte inteiro dos candidatos que o indice ja nomeou
- **encaminhada** 2 (os comparadores da celula de C-110 sao (k ln k)^2 sem /phi(q), enquanto o enunciado define a CUN Forte como V_hat <= (k ln k)^2/phi(q)): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
- **encaminhada** 3 (o programa que imprime o enunciado de C-016 testa Sato-Tate CM d=-3 contra UNIFORME, e C-018 afirma arco-seno NAO uniforme na mesma curva): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
