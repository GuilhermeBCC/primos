---
id: RC-T-247
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-247
ator: critico-T247-s1
severidade: menor
estado: resolvida
origem: OP-915
criado_em: 2026-10-13T17:42:48-03:00
atualizado_em: 2026-10-13T17:47:17-03:00
---

# RC-T-247 — T-247 sobrevive: medicao reproduz; rotulo afetado e proveniencia da versao precisam de ressalva

## Contrato e execução

Prometido: medir `compute_ap_fast` (psiE, com e sem contador OP-152) e `compute_ap` (logdetrend_v2) contra forca bruta em `13 <= p < 30000`, `p = 1 mod 3`, e classificar dois documentos. Medido e reproduzido por mim, em copia fora do repositorio (`mktemp -d`, `sh run.sh`: `gera-medicao-ap2.js` + `main-medicao-ap2.inc` da entrega, `g++ -O2 -std=c++17`, g++ 15.2.0): G1 78498, G2 0 discordancias em 3243 primos, G3 OK, G4 1609, G5 controle positivo 1319 = 1319; as quatro funcoes dao 1319/1609, erros 290 (287 devolvem 0, 3 devolvem -verdade), 288 com verdade == -c[0]. `sha256sum` dos quatro `ap-*.tsv` da minha rodada = `fa0bb168a6f3...` = o das quatro tabelas da entrega (igualdade primo a primo, byte a byte). Verificacao independente do instrumento: contagem de pontos por forca bruta em `node` (script proprio, sem usar nada da entrega) deu a_p = 7, 8, -11, -14, -26, -17, -25, -19 para p = 13, 19, 67, 157, 181, 241, 283, 307, igual a coluna `verdade` nos primeiros erros (67,-11), (157,-14), (181,-26), (241,-17), (283,-25), (307,-19). Recuperacao do git: `git show 329f324e^:legacy/brain/.../m2_ec_logdetrend_v2.cpp | sha256sum` = `3308a384...`, igual ao arquivo em `codigo-recuperado/` e aos blobs de `91101954:obsidian/brain/...` e `91101954:obsidian/labs/curvas_elipticas_schoof/...`. p = 7: fora da faixa pontuada (`13 <= p`) e a exclusao so afeta a checagem CM de G3; declarada em G3 e na saida. Nao ha lacuna na medicao em si.

## Achados

1. **menor — o rotulo `afetado` e mais forte que a evidencia da parte B.** A regra de T-239 usa o mesmo rotulo, entao nao e inconsistencia; mas aqui o proprio texto admite que a atribuicao e por leitura (l.48/66/185-187 do documento e do `main`) e que o efeito numerico em S1/psi_E/S3 (10^8) e nos theta/mu (10^9) nao foi medido. A classe que a evidencia sustenta e *"consome a_p de funcao com 290 erros em 1609; efeito nos numeros publicados nao medido"*. Menor conserto: no titulo e em §4, trocar *"ficam afetados"* por essa formula (ou por *consumidor de a_p defeituoso, efeito nao medido*) e manter a proposta de errata condicionada a medicao, como ja esta. Nao altera a conclusao da parte A.
2. **menor — proveniencia da versao do logdetrend_v2 vs. data do documento.** A entrega diz `3308a384...` "igual nas tres copias do git". Confirmei, mas o git so conhece o arquivo desde o commit inicial `91101954` (2026-07-14); o documento e de 2026-05-17. Nada no repositorio prova que essa versao gerou os numeros do documento (`git log --follow` do arquivo: 329f324e, 425706c1, 91101954). Vale o mesmo para psiE pre-OP-152 (a entrega medira as duas copias, o que mitiga: ambas dao a mesma tabela). Menor conserto: escrever em §1 que o fonte e o do baseline de 2026-07-14, anterior em dois meses ao documento, e que a identidade com o produtor e inferida da guarda identica, nao do historico.
3. **menor — 2 dos 290 erros nao tem a causa declarada.** *"288 dos 290 com a_p = -c[0]"* e honesto; falta dizer que 2 erros ficam sem explicacao no escopo (nao confirmei qual e a causa deles; a saida lista `outro valor=0`, entao sao do tipo 0 ou -verdade). Menor conserto: uma frase.
4. **observacao — peso pratico.** O proprio `REGISTRY` lista C-012 e C-013 como retratados (`fontes-legadas/brain/REGISTRY.md`, linhas 21 e 100-101), e o documento de 2026-05-16 ja registra θ(ψ_E) = 1,500 e θ(S1) = 1.423 como crescimento ~X^{3/2}, que um erro de sinal/zero em a_p de ~18% dos primos 1 mod 3 explicaria. Isto e hipotese minha (nao medida), registrada como oportunidade, nao como condicao.

## Explicação rival

Rival barata: as quatro tabelas iguais seriam artefato do harness (mesmo `main`, mesma tabela de quadrados), nao propriedade das funcoes. Excluida: o controle positivo reproduz 1319 de T-239; as funcoes sao cortes verbatim (sha256 do corte impresso); a verdade foi conferida por script independente nos primos acima; as quatro tabelas coincidem porque as tres definicoes tem o mesmo laco de P e a mesma guarda (leitura da l.133 de psiE e l.74 de ldv2), o que a entrega ja admite como esperado. Rival da parte B (os documentos viriam de outro produtor) nao excluida alem do que a leitura permite, e a entrega diz isso.

## O que não caiu

Parte A inteira: 1319/1609 nas quatro funcoes (reproduzido), identidade primo a primo (hash reproduzido), 288/290 com a_p = -c[0] (reproduzido), controle positivo, ground truth, hash do fonte recuperado, exclusao de p = 7. Criterio de morte nao dispara. Preflight: rodei `npm run research:preflight` duas vezes; 99 linhas de erro, **todas sob `research/tarefas/T-245/`** (`grep -c "^- "` = 99; `grep "^- " | grep -v "research/tarefas/T-245/"` = vazio; `grep T-247` = vazio). Nenhum erro e da T-247.

## Oportunidades

Registro: errata/medicao a 10^7-10^8 ja esta em `propostas.md`. Proveniencia pre-2026-07-14 dos fontes e os 2 erros residuais: ver OP criada por este parecer.
