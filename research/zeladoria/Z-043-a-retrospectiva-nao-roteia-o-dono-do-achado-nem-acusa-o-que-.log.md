---
id: research.historico.zeladoria-z-043-a-retrospectiva-nao-roteia-o-dono-do-achado-nem-acusa-o-que-
tipo_documento: operacao.historico_arquivo
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo: research/zeladoria/Z-043-a-retrospectiva-nao-roteia-o-dono-do-achado-nem-acusa-o-que-.md
criado_em: 2026-09-02
atualizado_em: 2026-09-02
---

# Histórico — Z-043-a-retrospectiva-nao-roteia-o-dono-do-achado-nem-acusa-o-que-.md

Append-only. Protocolo: `research/governanca/protocolos/historico-de-arquivo.md`.

## Entradas

| # | data | papel | origem | tipo_mudanca | motivo | digest_depois |
|--:|------|-------|--------|--------------|--------|---------------|
| 1 | 2026-09-02 | sistema | manual | criacao | achado em manual: a retrospectiva nao roteia o dono do achado nem acusa o que piorou: papel_alvo existe e nao e passado na emissao, e pioraram sai como numero sem nomear a medida | edf530b39fa2 |
| 2 | 2026-09-02 | auditoria-externa | revisao adversarial das propostas de fluxo, 2026-09-02 | extensao | corpo preenchido no mesmo turno da criacao: os dois defeitos com a medicao (4 de 12 achados com dono roteavel; bloqueios-abertos de 3 a 37 em 23 rodadas sem acusar crescimento), o mapa de papel por achado, e o risco declarado da deduplicacao por chave travada em OP-018 | 286be7f56c70 |
| 3 | 2026-09-02 | zelador | zeladoria.js resolver | reclassificacao | resolvido por auditoria-externa: Tres consertos em retrospectiva.js. (1) papel_alvo: os 12 achados declaram papel valido e unico (bloqueios-abertos vai para revisor-critico, que e quem fecha parecer; os de fila e criterio para planejador; lab para diretor; abrir lab para curador), e emitir passa papelAlvo a createOpportunity, que valida contra research/governanca/papeis. (2) pioraram virou lista com chave, rotulo, antes, agora e alta, ordenada pela maior alta; a projecao nomeia cada medida em tabela; nasce o achado passivo-crescendo, que e o unico que le m.encerrados e mede derivada em vez de nivel, com limiar de 2 medidas e guarda para chamador sem encerrados. (3) ACHADO NAO PREVISTO, e era o que impedia (1) e (2) de servirem para algo: emitir nunca passou classe, que createOpportunity exige para tipo defeito desde 2026-08-13, e sem try/catch o primeiro achado de defeito derrubava a emissao inteira. As duas unicas OPs nascidas de retrospectiva sao de 2026-08-12, o dia anterior. Emissao morta por 20 dias e 23 retrospectivas. Consertado com classe nao-classificada declarada e o motivo escrito no corpo da OP, porque as seis classes cobrem defeito cientifico e nao operacional; a lacuna e o defeito de raiz por constante que impedia o teste estao em OP-568. emitir ganhou injecao de dependencia (deps.criar/deps.listar) para ser testavel sem escrever na fila real. Quatro testes: papel_alvo roteavel em todo achado, emitir passa papel_alvo e classe, passivo-crescendo no limiar, e encerrados nomeando o que subiu. npm test 279/279 (281 testes, 2 pulados, 0 falhas), validar.js PASSOU (4789). Uma oportunidade fixture nasceu na fila real ao escrever o teste e foi removida com a linha do RESERVAS.jsonl e a projecao regenerada. | ebcc41b9765f |
| 4 | 2026-09-02 | auditoria-externa | revisao adversarial de Z-043, 2026-09-02 | correcao | correcao posterior por revisao adversarial: a emissao estava latente e nao morta (ninguem passa --emitir), derrubava a emissao inteira e forte demais (14 de 22 rodadas), a deduplicacao e a montante e nao a jusante, dois papel_alvo estao errados, o achado novo nasceu sobre um parser quebrado que nunca produziu pioraram, e sao 13 achados e nao 12 | 8bb0d3424f77 |
