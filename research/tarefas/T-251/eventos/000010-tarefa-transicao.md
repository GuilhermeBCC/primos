---
tipo_documento: operacao.evento
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: sistema-operacional
criado_em: 2026-10-14T01:38:41.522Z
atualizado_em: 2026-10-14T01:38:41.522Z
id: d74e543e-8fd7-4407-b432-955f43d442fd
evento_id: d74e543e-8fd7-4407-b432-955f43d442fd
tarefa_id: T-251
sequencia: 10
tipo_evento: tarefa.transicao
ocorrido_em: 2026-10-14T01:38:41.522Z
hash_anterior: ea95aeef9ea012baed39a55f7536a5f7b030c9296762422c6cd8d50ad9c76449
hash: 794df9ed7208da6e0467e4e8716a8084960157c0e1a96461a8e8c48fba67e3ef
estado_anterior: em_conformidade
estado_destino: devolvida
motivo: return_for_formal_fix (conformidade; RC-T-251 MAIOR aberta, A1/A2/A4 nao corrigidas na outbox). (1) outbox/tabelas/relacao-op-926.md, tabela de relacao (l.9-15): falta T-213; outbox/resultado.md l.43-44 (secao 2, 'T-213 (oraculo; nada)') e l.57 (secao 3, familia sem T-213) e l.1 do bloco 1 (limite, 'T-213 classificados ... nao lidos'): T-213 publica mu_fast do original 0.12853071 em T-213/outbox/tabelas/saida_10e6_congelado_controle.txt l.57 e saida_10e6_escala_controle.txt l.59, e 0.12569862 em saida_10e7_oraculo.txt l.59 (comando: grep -n '0.12853071\|0.12569862' T-213/outbox/tabelas/*.txt); mesmos valores da familia classificada relacao. Incluir T-213 na relacao (com ressalva de contraste com oraculo) em relacao-op-926.md e resultado.md, e em consumidores.csv, ou demonstrar por comando por que a classe muda. (2) resultado.md titulo l.14, secao 5 l.~63 ('14 entidades') e consumidores.csv: nenhum comando produz 14; o CSV da 13 literais (medidas.json, OP-318, OP-913, RC-T-087/089/090/096, T-087/089/090/093/096/104) + 4 da familia = 17 (AGENTS.md 2.4); nomear a fonte da contagem. (3) resultado.md secao 1 e relacao-op-926.md: registrar que artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_CM_RESONANCE.tex (l.165-169, 195) e PREPRINT_SCHOOF_M2.md (theta_eff=1.012, detrending linear a 10^7) foram vistos e por que nao sao consumidores do mu (carregam theta, nao mu; nao ha hit literal). Sugestao nao vinculante para A3: citar varredura por raiz do critico (98 arquivos, 17 PDF ilegiveis, zero hits). Defeito formal na outbox; nao consome tentativa cientifica. Fonte: vivo, medido pelo critico e reconferido por mim para A1.
ator: integrador-T251-s1
outbox_sha256: 6fe7451ce923606b1cab44a7266a1594ccedf8a36b78a434847e3d898c034be9
outbox_markdown_sha256: resultado.md=59360255bda4206fbbb40b86f17f47e57124ccc36ea21955eb75d30719fd4c94;tabelas%2Frelacao-op-926.md=8c5daed3e60897bfb5c96e3b6e38e4837307ddab53b7396b67e351be77872e27
outbox_codigo_sha256: classifica-consumidores-mu.js=243ea79a7b724df5476d1c4137237b4e2b69bd04bcbb1468ec3455145a4c80ae
---

# Evento 000010 — tarefa.transicao

## Motivo

return_for_formal_fix (conformidade; RC-T-251 MAIOR aberta, A1/A2/A4 nao corrigidas na outbox). (1) outbox/tabelas/relacao-op-926.md, tabela de relacao (l.9-15): falta T-213; outbox/resultado.md l.43-44 (secao 2, 'T-213 (oraculo; nada)') e l.57 (secao 3, familia sem T-213) e l.1 do bloco 1 (limite, 'T-213 classificados ... nao lidos'): T-213 publica mu_fast do original 0.12853071 em T-213/outbox/tabelas/saida_10e6_congelado_controle.txt l.57 e saida_10e6_escala_controle.txt l.59, e 0.12569862 em saida_10e7_oraculo.txt l.59 (comando: grep -n '0.12853071\|0.12569862' T-213/outbox/tabelas/*.txt); mesmos valores da familia classificada relacao. Incluir T-213 na relacao (com ressalva de contraste com oraculo) em relacao-op-926.md e resultado.md, e em consumidores.csv, ou demonstrar por comando por que a classe muda. (2) resultado.md titulo l.14, secao 5 l.~63 ('14 entidades') e consumidores.csv: nenhum comando produz 14; o CSV da 13 literais (medidas.json, OP-318, OP-913, RC-T-087/089/090/096, T-087/089/090/093/096/104) + 4 da familia = 17 (AGENTS.md 2.4); nomear a fonte da contagem. (3) resultado.md secao 1 e relacao-op-926.md: registrar que artigos/_outros-do-legado/labs/curvas_elipticas_schoof/PREPRINT_CM_RESONANCE.tex (l.165-169, 195) e PREPRINT_SCHOOF_M2.md (theta_eff=1.012, detrending linear a 10^7) foram vistos e por que nao sao consumidores do mu (carregam theta, nao mu; nao ha hit literal). Sugestao nao vinculante para A3: citar varredura por raiz do critico (98 arquivos, 17 PDF ilegiveis, zero hits). Defeito formal na outbox; nao consome tentativa cientifica. Fonte: vivo, medido pelo critico e reconferido por mim para A1.
