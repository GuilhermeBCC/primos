---
id: RC-T-271
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-271
ator: critico-T271-s1
severidade: menor
estado: aberta
origem: revisao critica avulsa
criado_em: 2026-10-26T20:11:06-03:00
atualizado_em: 2026-10-26T20:11:06-03:00
---

# RC-T-271 — T-271: aviso Apache-2.0 nos 10 integrais - sobrevive; ressalvas menores

## Contrato e execução

Prometido: o LICENSE de fd4aeeb2 é Apache-2.0 e igual ao de 7ef5c0cc; os 10 sidecars deixam de ser `nao_verificada`, com aviso de modificação e remissão ao LICENSE; os .txt ficam intactos. Reconferido por este crítico (rede, tmpdir vazio, nada baixado foi executado; curl e GNU grep 3.0):

- Raw LICENSE em fd4aeeb2: HTTP 200, sha256 `c71d239d…0ab4`, igual por `sha256sum` a `fontes-t271/openai-math/LICENSE` e a `fontes-t270/openai-math/LICENSE`. NOTICE, NOTICE.md e NOTICE.txt: 404. Listagem da raiz via API do GitHub (CONTENTS.md, LICENSE, README.md, history.md, lean, overview.pdf, overview.tex, preprints, reasoning_traces): LICENSE presente (controle positivo), NOTICE ausente.
- Ponto 4: baixados de fd4aeeb2 `paper2.pdf` (003b) e `main.pdf` de Positive-lower-density (026a). sha256 `f919b578…8dbf18` e `7a4a37fa…009ed`, iguais a `fontes-t225/openai-math/SHA256SUMS-downloads.txt` e ao `fonte_sha256_pdf` dos sidecars. Procedência fd4aeeb2 confirmada por amostra de 2 de 10; a ressalva da outbox §3 vale para os outros 8.
- 10 sidecars: `licenca` começa com Apache-2.0, seção "Aviso de licenca e de modificacao" e remissão a `fontes-t271/openai-math/LICENSE` (contagens 1/1/2) em 10 de 10; `grep -c nao_verificada` = 0 em 10 de 10, então o critério de morte não dispara. `alvo_sha256` confere com `sha256sum` do .txt em 10 de 10.
- Varredura de avisos nos .txt refeita: 10 de 10 arquivos, GNU grep 3.0, sem `-i` com `-F`. `copyright|license|licence|all rights` = 0 em todos; `©|creative commons|cc-by|apache|spdx` = 0 em todos; controle `theorem` = 47, 50, 7, 71, 131, 66, 43, 38, 96, 19, igual ao da outbox.

## Achados

1. [menor] Ponto 2, Apache-2.0 §4. (a) Cópia da licença: atendida dentro do repositório (wikilink + sha256), mas a remissão é caminho relativo a outra raiz. Quem levar só `fontes-t225/` fica com sha256 e commit, sem texto nem URL da licença no sidecar do .txt (a URL do LICENSE está só em `LICENSE.meta.md`). §4(a) é condição de distribuição e o repositório não tem remoto, então não há descumprimento hoje; o risco é o primeiro push ou bundle parcial. Menor conserto: pôr a URL raw do LICENSE no aviso dos sidecars, ou declarar que o pacote de redistribuição inclui `fontes-t271/`. (b) Aviso de modificação: atendido (pdftotext 4.00, perda de figuras e paginação declarada). (c) Preservação de avisos: sustentada como ausência no texto extraído, com limite escrito. (d) NOTICE: ausente no commit, conferido. Não julgo a licença por manuscrito: o aviso diz que não foi conferida, que é o escopo certo.
2. [menor] Ponto 5. O limite (imagem e metadado não vistos) está na outbox §3 e no campo `licenca`. Falta só dizer, no aviso, que os PDFs não foram reabertos; a frase existente já cobre imagem e metadado.
3. [menor, conformidade; deixo ao integrador] Ponto 3. Escolher `fontes-t271` é sustentado por FONTES-E-ESCRITA §8.3 (tarefa posterior não acrescenta arquivo a raiz alheia; conteúdo da raiz só verbatim, e o LICENSE é verbatim) e §8.1 (`fontes-t225` não é modelo). Editar sidecar de texto congelado contraria §8.8 se a seção valesse para `fontes-t225`, mas §8.1 desobriga essa raiz de modo expresso, e a cópia (.txt) segue imutável (§8.5, 10 de 10). Conforme por leitura, com uma tensão: §8.8 manda a nota para o documento vivo ou para uma relação, e uma relação não leva o aviso §4(b) junto do arquivo derivado. Se a exceção histórica cobre edição do sidecar é decisão do integrador. Fato conferido: o diff dos sidecars toca `licenca`, `atualizado_em` e o aviso (entrada `correcao` no `.meta.log.md`, 10 de 10).
4. Pontos 1 e 6: sem achado; reproduziram.

Nenhum bloqueante. Pergunta 9: as ausências afirmadas (NOTICE, aviso nos .txt) trazem comando, motor, denominador e controle positivo, e a segunda traz o limite. Pergunta 10: a seleção de fontes não excluiu nada que mude a conclusão; a ausência de licença por manuscrito está declarada.

## Explicação rival

A mais barata: o LICENSE do repositório vale para o código e não cobre os manuscritos, e o aviso seria rótulo vazio. A entrega já a incorpora (licença por manuscrito NAO conferida, decisão do dono = manter), então ela é o limite declarado e não refuta. Outra: "conferida" soaria como excesso; o texto diz conferida no nível do repositório.

## O que não caiu

LICENSE Apache-2.0 idêntico (sha256 refeito), sem NOTICE, procedência fd4aeeb2 por amostra de 2, 10 de 10 sidecars atualizados, .txt intactos, varredura zero com controle, critério de morte não disparado, limite escrito.

## Oportunidades

Nenhuma além da proposta na outbox §5 (auditar `licenca:` nas demais cópias externas).
