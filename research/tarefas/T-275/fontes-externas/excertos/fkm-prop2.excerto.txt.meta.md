---
id: fonte-externa.research-tarefas-t-275-fontes-externas-excertos-fkm-prop2-excerto-txt
tipo_documento: evidencia.fonte_primaria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-10-27
atualizado_em: 2026-10-27
alvo: research/tarefas/T-275/fontes-externas/excertos/fkm-prop2.excerto.txt
alvo_sha256: 45a85f51edc00cfa7f6d5ac86048800c91c94ab55c02410e75f084fff40902e9
alvo_bytes: 1230
origem: T-275 (etapa 0, cientifico-T275-s1, 2026-10-27)
gerado_por: agente-cientifico
ator: cientifico-T275-s1
tarefa_id: T-275
fonte_url: "https://people.math.ethz.ch/~kowalski/friedlander-iwaniec-sum.pdf"
fonte_sha256: "16ffe513e35e3ba9b6d2fcffc6ca5efed84879a9e217c993e1a0db1407f16f66"
deriva_de: "pdftotext -layout -enc UTF-8 de friedlander-iwaniec-sum.pdf; texto integral nao congelado (sha256 c1411d030b3c2780bf8b706d296a937eac0ff48e7fac891f879506aba5a58cff)"
extracao: "node research/tarefas/T-270/fontes-externas/scripts/excerto-trechos.js <texto.txt> 40-62"
licenca: "Apache-2.0 declarada no nivel dos repositorios openai/* (LICENSE por repositorio em fontes-t275/*/LICENSE). O PDF hospedado em cdn.openai.com (long_gaps.pdf, ten-proofs-oai.pdf) e o PDF do FKM NAO tem licenca declarada no que foi lido: so excerto curto, texto integral nao congelado (mesma ressalva de OP-897)"
---

# Sidecar — `research/tarefas/T-275/fontes-externas/excertos/fkm-prop2.excerto.txt`

**Fonte, nao conclusao.** Cabecalho (AGENTS.md 2.6) de um arquivo que nao carrega cabecalho proprio para nao mudar os bytes que `alvo_sha256` fixa. `validar.js` confere `alvo_sha256` contra o disco.

Excerto de Fouvry-Kowalski-Michel, 'The Friedlander-Iwaniec character sum' (2013): Teorema 1 (Bombieri-Birch), observacao sobre Zhang (Lemma 12) e Proposicao 2, que o README do PrimeGaps186 cita como fonte do axioma kloosterman2_correlation_bound. Escolha dos intervalos: juizo do executor.
