---
id: CCL-residual-corrigido-p2-2026-05-10
tipo_documento: estudo.registro_execucao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/residual_corrigido_p2_2026-05-10.md`
> - **digest da origem:** `44522a6fc0029761…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: testar_residual_corrigido_p2.py

---
# Residual Corrigido pela Resposta Quadratica p2

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.
> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.
> Validacao: `../codigos/testar_residual_corrigido_p2.py`

---

## Protocolo

- Limite: `30000000`.
- Corte: `24000`.
- Bloco: `3000000`.
- Dominios: `Q210`, `Q2310`, `Q30030`.
- Residual p2 corrigido: `nao_squarefree_observado - resposta_p2_prevista`.
- Residual dos primos: `dist(primos) - dist(squarefree_compostos)`.
- Correcao dos primos: remove o componente alinhado a resposta `p2` prevista no acumulado do dominio.

## Resumo central

| dominio | classes Q | alpha p2 | alinhamento p2 | share norma explicado | amp primo bruto | dist bruto | cos bruto | amp primo corrigido | dist corrigido | cos corrigido | amp p2 corrigido | dist p2 corrigido | cos p2 corrigido |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Q210 | 6 | -0.124430 | -0.913502 | 0.593165 | 0.000163 | 0.001153 | 0.142559 | 0.000062 | 0.001165 | 0.058855 | 0.000030062 | 0.000021283 | 0.784980 |
| Q2310 | 30 | -0.147549 | -0.273711 | 0.038188 | 0.000641 | 0.003592 | 0.175362 | 0.000622 | 0.003681 | 0.164065 | 0.000022394 | 0.000038734 | 0.458708 |
| Q30030 | 180 | 0.018247 | 0.047969 | 0.001151 | 0.002463 | 0.010903 | 0.216685 | 0.002472 | 0.010873 | 0.216721 | 0.000038460 | 0.000065351 | 0.470262 |

## Detalhe por janela

| dominio | janela | amp primo bruto | amp primo corrigido | amp p2 corrigido | erro massa p2 |
|---|---|---:|---:|---:|---:|
| Q210 | 24000_3024000 | 0.000547 | 0.000667 | 0.000076836 | 0.000461 |
| Q210 | 3024000_6024000 | 0.001493 | 0.001456 | 0.000043289 | 0.000318 |
| Q210 | 6024000_9024000 | 0.001087 | 0.001067 | 0.000032269 | 0.000064 |
| Q210 | 9024000_12024000 | 0.000665 | 0.000569 | 0.000028089 | 0.000167 |
| Q210 | 12024000_15024000 | 0.001679 | 0.001727 | 0.000040441 | 0.000463 |
| Q210 | 15024000_18024000 | 0.001113 | 0.001174 | 0.000029067 | 0.000035 |
| Q210 | 18024000_21024000 | 0.000834 | 0.000769 | 0.000021502 | 0.000129 |
| Q210 | 21024000_24024000 | 0.001275 | 0.001261 | 0.000016976 | 0.000063 |
| Q210 | 24024000_27024000 | 0.001353 | 0.001409 | 0.000023802 | 0.000125 |
| Q210 | 27024000_30000000 | 0.001688 | 0.001641 | 0.000024518 | 0.000124 |
| Q2310 | 24000_3024000 | 0.002210 | 0.002421 | 0.000061327 | 0.000495 |
| Q2310 | 3024000_6024000 | 0.003452 | 0.003717 | 0.000039935 | 0.000284 |
| Q2310 | 6024000_9024000 | 0.003024 | 0.003225 | 0.000041373 | 0.000078 |
| Q2310 | 9024000_12024000 | 0.003251 | 0.002904 | 0.000038505 | 0.000525 |
| Q2310 | 12024000_15024000 | 0.004929 | 0.005028 | 0.000046399 | 0.000644 |
| Q2310 | 15024000_18024000 | 0.004337 | 0.004487 | 0.000038305 | 0.000219 |
| Q2310 | 18024000_21024000 | 0.003588 | 0.003608 | 0.000042995 | 0.000383 |
| Q2310 | 21024000_24024000 | 0.004701 | 0.004878 | 0.000041718 | 0.000067 |
| Q2310 | 24024000_27024000 | 0.003400 | 0.003348 | 0.000040754 | 0.000326 |
| Q2310 | 27024000_30000000 | 0.003747 | 0.003839 | 0.000049222 | 0.000152 |
| Q30030 | 24000_3024000 | 0.009525 | 0.009409 | 0.000087743 | 0.000463 |
| Q30030 | 3024000_6024000 | 0.010083 | 0.010023 | 0.000085805 | 0.000373 |
| Q30030 | 6024000_9024000 | 0.010874 | 0.010909 | 0.000083487 | 0.000162 |
| Q30030 | 9024000_12024000 | 0.010573 | 0.010571 | 0.000083987 | 0.000386 |
| Q30030 | 12024000_15024000 | 0.011652 | 0.011687 | 0.000081514 | 0.000675 |
| Q30030 | 15024000_18024000 | 0.012820 | 0.012701 | 0.000080170 | 0.000376 |
| Q30030 | 18024000_21024000 | 0.011853 | 0.011752 | 0.000087594 | 0.001023 |
| Q30030 | 21024000_24024000 | 0.011657 | 0.011681 | 0.000081128 | 0.000158 |
| Q30030 | 24024000_27024000 | 0.010815 | 0.010823 | 0.000077579 | 0.000455 |
| Q30030 | 27024000_30000000 | 0.012013 | 0.012063 | 0.000081269 | 0.000107 |

## Leitura computacional

- `Q210`: residual primo corrigido nao mostra estabilidade forte; cos medio `0.058855`, distancia/media amplitude `0.001165/0.000062`.
- `Q210`: residual p2 corrigido tem amplitude `0.000030062` e cos medio `0.784980`.
- `Q2310`: residual primo corrigido nao mostra estabilidade forte; cos medio `0.164065`, distancia/media amplitude `0.003681/0.000622`.
- `Q2310`: residual p2 corrigido tem amplitude `0.000022394` e cos medio `0.458708`.
- `Q30030`: residual primo corrigido nao mostra estabilidade forte; cos medio `0.216721`, distancia/media amplitude `0.010873/0.002472`.
- `Q30030`: residual p2 corrigido tem amplitude `0.000038460` e cos medio `0.470262`.

## Conclusao

Apos descontar a resposta p2 prevista, nao aparece residual estavel forte especifico dos primos nesta escala.
O resultado deve ser lido junto com a resposta quadratica: a camada p2 e previsivel na massa, mas o residual restante fica pequeno e sensivel a janela.
