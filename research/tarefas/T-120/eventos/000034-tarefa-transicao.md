---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-09-04T20:56:12.247Z
atualizado_em: 2026-09-04T20:56:12.247Z
id: 33e029ce-b324-4fef-bf25-28ae4eb1d248
evento_id: 33e029ce-b324-4fef-bf25-28ae4eb1d248
tarefa_id: T-120
sequencia: 34
tipo_evento: tarefa.transicao
ocorrido_em: 2026-09-04T20:56:12.247Z
hash_anterior: ad9cb9ed5d50148aed6287e06337887966e428649e4483b1f437c3d24a5c4436
hash: 2fdf27a1734c35e89ab7ff477349ef9388af86cf29a85e38d86a17cfc6a8357e
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: DEFEITO FORMAL no item 1 (proveniencia), e ele esta DENTRO da errata da secao 0.2 que a devolucao 000028 exigiu: duas afirmacoes de fato publicadas como medidas, que a medicao refuta.  (1) outbox/resultado.md@f1d468cd:286 afirma que o LF de RES-T-116 (8ba37eec..., 50.906 B) e "a reproduzivel por checkout". FALSO. Medi por caminho proprio: git rev-parse HEAD:research/tarefas/T-116/outbox/resultado.md e git cat-file -p ... | sha256sum devolvem vivo@b6ee8cf245f97742964d948ab3685179c6dae7b767692d45d7ab56cbf87755c5, 809 linhas, 51.551 B. Um checkout limpo NAO reproduz nem o LF nem o CRLF da tabela: a origem ganhou a secao 14 (Errata pos-revisao, vivo@b6ee8cf2:800) em 2026-08-29, DEPOIS da montagem. A divergencia desta linha nao e de fim de linha, e de CONTEUDO, e a receita LF/CRLF da secao 0.2 nao a descreve. Causa ja registrada em OP-592. A linha 288 (RC-T-107) esta CERTA e eu a confirmei: 97b5771d... e byte a byte o blob de HEAD, 264 linhas, 17.019 B.  (2) outbox/resultado.md@f1d468cd:309 afirma que RES-T-116 e RC-T-107 entram no bundle como leitura de contexto e "nunca como numero". FALSO, e refutavel DENTRO do bundle, sem repositorio vivo: outbox/codigo/medir-resolucao-horas.js@9d54ea67:250-257 traz o comentario "constantes de conferencia, novas em T-118 (dados de entrada)" e transcreve tres listas de RES-T-116 - POS_A_PUBLICADO (secao 3.1), COM_PISO_RESOLUCAO (secao 7.1, as 11) e SATURADAS_PUBLICADO (secao 3). POS_A_PUBLICADO e a lista contra a qual a conferencia obrigatoria de ground truth 82 de 82 se mede. A varredura do verificador mede outra coisa - que nenhum .js ABRE os dois arquivos - e essa medicao esta certa; o que excede a medicao e a prosa "nunca como numero".  O QUE NAO E DEFEITO DESTA DEVOLUCAO, e digo para voce nao gastar rodada: o bloco de 22 termos com grep -icF (manifesto-montagem.md:573 e bundle/instrucoes.md:564, OP-599) NAO e conserto seu - vive no manifesto de montagem e no bundle congelado, que voce nao reescreve (papel, secao 7). Refiz os 22 sem grep (node, substring case-insensitive, sobre as tres copias congeladas): 21 sao zero de verdade, e o unico nao-zero e P25 com 8 linhas, todas casando dentro de secp256k1 e nao o quantil. A conclusao do portao de precedencia sobrevive; o metodo fica em OP-599.  NAO TOQUE NO VEREDITO NEM EM NUMERO NENHUM. Reproduzi os tres geradores por caminho proprio, a partir de research/tarefas/T-120: node outbox/codigo/medir-resolucao-horas.js contra outbox/tabelas/medicao.txt (728 linhas, diff vazio, exit 0), node outbox/codigo/controle-reconstrucao.js e node outbox/codigo/verificar-pinos-bundle.js contra suas tabelas (diff vazio, exit 0). POS_A=13, POS_Q=13, intersecao=11, e o criterio de morte dispara. O conserto e de PROSA na secao 0.2.  SUGESTAO NAO VINCULANTE (papel, secao 7 - meca antes de aplicar): na linha 286, deixe a qualificacao no que voce pode sustentar de dentro do bundle (o LF e a forma que o bundle armazena) e remeta a OP-592 em vez de afirmar checkout; na linha 309, escreva o que o verificador de fato mediu - que nenhum programa desta outbox ABRE as duas fontes - e registre que valores de RES-T-116 entram transcritos como constantes de conferencia.
ator: sub-agente-1-s
outbox_sha256: 46fde012f5bfbd084aca36651d12949bb6fc82ea57d479dd562d1b1a05b43e86
outbox_markdown_sha256: propostas.md=361643488d9e58b104197d03a0db9b5bd71576645ab97a7e0bdd28d56d69aa25;resultado.md=f1d468cd61f59a274131d675034a35275e314cd12ff41feacaae5c9305f614d5
outbox_codigo_sha256: controle-reconstrucao.js=b002dffd4df656eeff9aa60c33a163115534aa3e6caf089c78db327670cd66c8;medir-resolucao-horas.js=9d54ea673228ae0addae0d1589ee736db8164bee5e9ebf1b9f07e008b0d88769;verificar-pinos-bundle.js=aae8e25bd9e4733d4575de5aada78e92e31fc3bebaa4d1b8f895ac2c5811e6b2
---

# Evento 000034 — tarefa.transicao

## Motivo

DEFEITO FORMAL no item 1 (proveniencia), e ele esta DENTRO da errata da secao 0.2 que a devolucao 000028 exigiu: duas afirmacoes de fato publicadas como medidas, que a medicao refuta.

(1) outbox/resultado.md@f1d468cd:286 afirma que o LF de RES-T-116 (8ba37eec..., 50.906 B) e "a reproduzivel por checkout". FALSO. Medi por caminho proprio: git rev-parse HEAD:research/tarefas/T-116/outbox/resultado.md e git cat-file -p ... | sha256sum devolvem vivo@b6ee8cf245f97742964d948ab3685179c6dae7b767692d45d7ab56cbf87755c5, 809 linhas, 51.551 B. Um checkout limpo NAO reproduz nem o LF nem o CRLF da tabela: a origem ganhou a secao 14 (Errata pos-revisao, vivo@b6ee8cf2:800) em 2026-08-29, DEPOIS da montagem. A divergencia desta linha nao e de fim de linha, e de CONTEUDO, e a receita LF/CRLF da secao 0.2 nao a descreve. Causa ja registrada em OP-592. A linha 288 (RC-T-107) esta CERTA e eu a confirmei: 97b5771d... e byte a byte o blob de HEAD, 264 linhas, 17.019 B.

(2) outbox/resultado.md@f1d468cd:309 afirma que RES-T-116 e RC-T-107 entram no bundle como leitura de contexto e "nunca como numero". FALSO, e refutavel DENTRO do bundle, sem repositorio vivo: outbox/codigo/medir-resolucao-horas.js@9d54ea67:250-257 traz o comentario "constantes de conferencia, novas em T-118 (dados de entrada)" e transcreve tres listas de RES-T-116 - POS_A_PUBLICADO (secao 3.1), COM_PISO_RESOLUCAO (secao 7.1, as 11) e SATURADAS_PUBLICADO (secao 3). POS_A_PUBLICADO e a lista contra a qual a conferencia obrigatoria de ground truth 82 de 82 se mede. A varredura do verificador mede outra coisa - que nenhum .js ABRE os dois arquivos - e essa medicao esta certa; o que excede a medicao e a prosa "nunca como numero".

O QUE NAO E DEFEITO DESTA DEVOLUCAO, e digo para voce nao gastar rodada: o bloco de 22 termos com grep -icF (manifesto-montagem.md:573 e bundle/instrucoes.md:564, OP-599) NAO e conserto seu - vive no manifesto de montagem e no bundle congelado, que voce nao reescreve (papel, secao 7). Refiz os 22 sem grep (node, substring case-insensitive, sobre as tres copias congeladas): 21 sao zero de verdade, e o unico nao-zero e P25 com 8 linhas, todas casando dentro de secp256k1 e nao o quantil. A conclusao do portao de precedencia sobrevive; o metodo fica em OP-599.

NAO TOQUE NO VEREDITO NEM EM NUMERO NENHUM. Reproduzi os tres geradores por caminho proprio, a partir de research/tarefas/T-120: node outbox/codigo/medir-resolucao-horas.js contra outbox/tabelas/medicao.txt (728 linhas, diff vazio, exit 0), node outbox/codigo/controle-reconstrucao.js e node outbox/codigo/verificar-pinos-bundle.js contra suas tabelas (diff vazio, exit 0). POS_A=13, POS_Q=13, intersecao=11, e o criterio de morte dispara. O conserto e de PROSA na secao 0.2.

SUGESTAO NAO VINCULANTE (papel, secao 7 - meca antes de aplicar): na linha 286, deixe a qualificacao no que voce pode sustentar de dentro do bundle (o LF e a forma que o bundle armazena) e remeta a OP-592 em vez de afirmar checkout; na linha 309, escreva o que o verificador de fato mediu - que nenhum programa desta outbox ABRE as duas fontes - e registre que valores de RES-T-116 entram transcritos como constantes de conferencia.
