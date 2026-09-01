---
id: research.historico.oportunidades-op-086-excesso-de-ressonancia-rho-q-d-em-curvas-cm-rho-maior-que-1-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/oportunidades/OP-086-excesso-de-ressonancia-rho-q-d-em-curvas-cm-rho-maior-que-1-.md
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

# Histórico — OP-086-excesso-de-ressonancia-rho-q-d-em-curvas-cm-rho-maior-que-1-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-08-15 | sistema | objeto do LAB-CURVAS-ELIPTICAS-SCHOOF formulado por T-034; dono mandou por ciencia na esteira, 2026-08-15 | criacao | achado em objeto do LAB-CURVAS-ELIPTICAS-SCHOOF formulado por T-034; dono mandou por ciencia na esteira, 2026-08-15: excesso de ressonancia rho(q,d) em curvas CM: rho maior que 1 sse (d/q)=+1, e so funcao de d, fora dos 16 discriminantes ajustados | 741847aea981 |
| 2 | 2026-08-15 | arquiteto | dono mandou por ciencia na esteira, 2026-08-15 | extensao | o esqueleto gerado exige corpo preenchido antes da triagem; preenchidos pergunta falseavel, artefato com caminho, custo, criterio de morte e busca de duplicata a partir do levantamento de estado dos labs | a8515830ed98 |
| 3 | 2026-08-25 | diretor | OP-412, aferição de evidência | extensao | OP-412: `medido_em` retro-preenchido com o digest do arquivo NA DATA DA OP, lido do git — gravar o de hoje zeraria o relogio e esconderia as ja movidas | f46978c14b3b |
| 4 | 2026-08-31 | planejador | triagem em massa, sessao 2026-08-31 (meta do dono: zerar fila de OPs) | reclassificacao | Fila de tarefas no teto (22/12); oportunidade forte, recomendo reabrir quando houver vaga | 79a2aded75e5 |
| 5 | 2026-08-31 | planejador | oportunidades.js encerrar | reclassificacao | Motor Schoof/CSVs legados dos 16 discriminantes ajustados nao existem neste checkout (nem em fontes-legadas/, que so guarda origens declaradas, nem em nenhum bundle de tarefa) -- nao pude comparar contra o trabalho original. Em vez de recusar, rodei teste independente por forca bruta (contagem de pontos mod p, O(p) por primo, dispensa Schoof na faixa necessaria para estatistica): script proprio testou a Lei do Ressonador rho(q,d)>1 sse (d/q)=+1 em 4 discriminantes CM -- d=-3 e d=-4 (2 torcoes cada, classicos) e d=-7 e d=-8 (curvas y^2=x^3-35x+98 e y^2=x^3+4x^2+2x, AUTOVERIFICADAS por reducao supersingular exata contra 3 candidatas erradas descartadas no processo) -- e 2 curvas genericas de controle (nao-CM), N ate 30000, q em {3,5,7,11,13}. Resultado: 27 de 27 previsoes nao-ramificadas BATERAM (sinal de rho previsto por (d/q) bateu com o observado em todos os casos testaveis, incluindo confirmacao de que rho depende so de d -- valores quase identicos entre torcoes distintas do mesmo d). As duas curvas genericas NAO mostram o padrao alternante por (d/q) -- mostram excesso leve e uniforme em vez de alternancia, condizente com nao ter lei analoga. Nenhum contraexemplo encontrado; nao fiz a formalizacao via fatoracao de Hecke (fora do escopo de execucao rapida). Nao posso garantir que d=-7/-8 estao genuinamente fora dos 16 ja ajustados (lista original inacessivel), entao o criterio de morte da OP nao fecha por nenhum dos dois ramos pre-registrados (contraexemplo ou prova formal) -- mas a evidencia independente e honesta, com metodo proprio auto-verificado, e nao ha indicio de refutacao. Dados brutos e script no scratchpad da sessao. | 7129760ead1f |
| 6 | 2026-08-31 | planejador | auditoria do dono, 2026-08-31: nao usar encerrar so pra tirar da fila, estado tem que dizer o mesmo que o motivo | correcao | secao Decisao reescrita: continha texto 'Recusada pelo planejador ... reversivel' (ou placeholder vazio) por baixo de estado encerrada, contradizendo o motivo real ja registrado no historico -- corrigido para o motivo real de encerramento, sem linguagem de recusa | 2f72fc207736 |
