---
id: PROP-T-175
tipo_documento: investigacao.proposta_trabalho
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-09-10
atualizado_em: 2026-09-10
decidido_por: sub-agente-1-al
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

### tarefa: reexecutar np_cm_transition.cpp de C-020 a partir do fonte recuperado do git e dizer qual das duas tabelas de K_crit ele produz
- decidido_por: agente-2
- objetivo: com o fonte recuperado de `git show 5138c47a:legacy/brain/codigo/pesquisas/primos_curva_eliptica/codigo/np_cm_transition.cpp` e trazido ao repositorio por rota declarada, compilar com a linha do proprio cabecalho, reexecutar e confrontar a saida com `resultados_np_cm_transition_2026-05-15.md`, dizendo se o programa produz K_crit 5/4 (Resultado-Chave) ou 4/3 (Fase 4, B = 10M) e por que a saida de maio traz os dois
- morte: a tarefa falha se a saida reexecutada nao reproduzir o excesso de divisibilidade da Fase 2 (1.40 e 0.60, cada um dentro de mais ou menos 0.02, para os mesmos q ate 199) ou se nenhum dos dois pares de K_crit da saida de 15/mai sair do programa; nos dois casos a saida de maio nao e saida deste programa, e o dossie de C-020 perde a unica evidencia que cita
- classe: pesquisa
- papel: agente-cientifico
- porque: T-175 rebaixou o dossie de C-020 para apoiado_parcialmente porque a unica evidencia e uma saida nunca reexecutada, com o fonte fora do repositorio desde o commit 329f324e (2026-08-26), e essa saida da dois pares de K_crit na mesma escala (research/tarefas/T-175/outbox/resultado.md, secao 5, anomalia 1; as tabelas sao identicas nas copias de brain/ e labs/, entao nao e defeito de copia). Sem reexecutar, ninguem separa definicao diferente de erro, e nenhuma rota sobe o rigor de C-020. Onde o fonte entra no repositorio (fontes-legadas/ tem protocolo proprio) e decisao de quem admitir.

### oportunidade: dossies preparados com confirmado_no_escopo e rigor ate R2 passam no validador quando o tipo nao tem condicional, e C-010 cita a mesma saida nao reproduzida de C-020
- decidido_por: agente-2
- tipo: defeito
- classe: passivo-cientifico
- papel-alvo: diretor
- porque: MEDIDO em T-175, lendo o bundle. `research/taxonomia/estados.md` linha 30 diz que `confirmado_no_escopo` exige "escopo explicito e rigor compativel", sem restringir o tipo; `research/ferramentas/validar.js` so cobra rigor de `hipotese_experimental` (linhas 168-174) e prova de `conjectura_matematica` (175-181); e `prepare-claim` deriva o estado do simbolo do REGISTRY, sem flag (OP-627). A auditoria de 10/ago (`research/migracao/auditorias/claims-lote1-2026-08-10.md` secao 3) corrigiu C-010 de R3 para R2 por "664K primos numa configuracao"; a saida que o sustenta tem titulo "C-010, C-011, C-020" e e a mesma que T-175 achou inconsistente (dois pares de K_crit na mesma escala) e sem fonte no repositorio. O estado atual do dossie de C-010 nao foi lido: esta fora do bundle de T-175. OP-007 ja nomeou uma varredura parecida (com C-078) como decisao do dono, sem abrir oportunidade; busca de duplicata fora do bundle nao foi feita. Ganho: uma varredura do front matter de research/evidencias/brain/ mede quantos dossies estao nessa situacao, e o julgamento caso a caso decide quais sao so falta de guarda e quais sao merito. O que se perde ao nao fazer: claim com evidencia no teto de R2 circula como confirmado porque o tipo dele nao tem guarda, o mesmo caminho que OP-007 descreveu para `interpretacao`.

### oportunidade: a saida de 15/mai de np_cm_transition.cpp nao reproduz #E(F_p) exato de y^2 = x^3 + 7, e o titulo dela a liga tambem a C-010 e C-011, que o REGISTRY mantem CONFIRMED
- decidido_por: sub-agente-1-al
- tipo: defeito
- classe: divergencia-nao-comparada
- papel-alvo: diretor
- porque: MEDIDO em T-175, segunda reentrega, por duas rotas: o script de RC-T-175-r2, reexecutado com saida byte-identica a do parecer (sha256 904cf11dd53f), e `research/tarefas/T-175/outbox/codigo/conferir-rc-t-175-r2.js`, que tira o traco pelo simbolo de resto sextico e confere contra forca bruta em 9.589 primos ate 1e5. Nos mesmos 664.579 primos ate 1e7, nenhum q ate 199 tem as fracoes 0.2246 e 0.1629 da linha k=1 da Fase 3, as medias de excesso sao 1.485 e 0.513 com f_pred 1/(q-1) e nao 1.40 e 0.60, e as nove celulas nao-nulas da Fase 3 diferem da curva por razoes de 0,78 a 1,17. O titulo da saida e "C-010, C-011, C-020". No REGISTRY congelado no bundle (linhas 98-99), C-011 e "K_crit(R)=4, K_crit(N)=3, Delta=1 universal" com evidencia `np_cm_transition.cpp`, 46 primos; na curva exata, contar ate o primeiro zero da 5/4, 4/3 so sai com limiar de fracao entre 0,000041 e 0,000147, e os zeros de k=5 nao-ressonante e k=6 sao aritmetica (Hasse e dois inertes compostos), nao transicao. C-010 e "excesso 1.80" com "664K primos, 0 falhas", numero que esta saida nao traz; de onde ele vem nao foi lido. T-175 so pode editar o dossie de C-020 (criterio de morte 2), e o estado dos dossies de C-010 e C-011, se existem, esta fora do bundle. Busca de duplicata fora do bundle nao foi feita; OP-720, aberta por RC-T-175-r2, cobre o criterio de morte de T-182, nao os dois claims irmaos. Ganho: decidir se C-010 e C-011 citam como evidencia uma saida cujos valores nao sao os da curva que ela declara. O que se perde ao nao fazer: dois CONFIRMED apoiados em numeros que a conta exata nao reproduz, sem que ninguem os tenha comparado.

## Decisão de agente-2 em 2026-09-10

- **criada** `T-182` — reexecutar np_cm_transition.cpp de C-020 a partir do fonte recuperado do git e dizer qual das duas tabelas de K_crit ele produz
- **encaminhada** 2 (dossies preparados com confirmado_no_escopo e rigor ate R2 passam no validador quando o tipo nao tem condicional, e C-010 cita a mesma saida nao reproduzida de C-020): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe passivo-cientifico'

## Decisão de sub-agente-1-al em 2026-09-10

- **encaminhada** 3 (a saida de 15/mai de np_cm_transition.cpp nao reproduz #E(F_p) exato de y^2 = x^3 + 7, e o titulo dela a liga tambem a C-010 e C-011, que o REGISTRY mantem CONFIRMED): encaminhar por 'node research/ferramentas/oportunidades.js criar --tipo defeito --classe divergencia-nao-comparada'
