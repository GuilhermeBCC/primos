---
id: CCL-resposta-quadratica-primos-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/resposta_quadratica_primos_2026-05-10.md`
> - **digest da origem:** `ce6b1f4546375672…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_resposta_quadratica_primos.py

---
# Validacao da Resposta Quadratica dos Primos

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computacao formado pela Universidade Federal do Para.
> Assistencia tecnica: Codex, organizando validacao computacional e documentacao.
> Validacao: `../codigos/validar_resposta_quadratica_primos.py`

---

## Protocolo

- Limite: `30000000`.
- Corte: `24000`.
- Bloco: `3000000`.
- Dominios: `Q210`, `Q2310`, `Q30030`.
- Camada observada: numeros nao-squarefree em `U_M`.
- Modelo modular: produto de sobrevivencia usando restricoes `n = 0 mod p^2` para cada primo `p`.
- Controle plano: densidade media esperada em `U_M`, sem resposta por classe.

## Resumo por dominio

| dominio | classes Q | janelas | nao-sq observado | erro total modular medio | erro total modular max | erro celula modular medio | erro celula modular max | erro total plano medio | erro celula plano medio |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Q210 | 6 | 10 | 207764 | 0.000195 | 0.000463 | 0.002221 | 0.005066 | 0.000243 | 0.002823 |
| Q2310 | 30 | 10 | 138545 | 0.000317 | 0.000644 | 0.003961 | 0.005513 | 0.000668 | 0.012716 |
| Q30030 | 180 | 10 | 94424 | 0.000418 | 0.001023 | 0.010111 | 0.010686 | 0.000779 | 0.072663 |

## Detalhe por janela

| dominio | janela | elegiveis | nao-sq obs | erro total modular | erro celula modular | erro total plano | erro celula plano |
|---|---|---:|---:|---:|---:|---:|---:|
| Q210 | 24000_3024000 | 685714 | 20799 | 0.000461 | 0.005066 | 0.000240 | 0.003606 |
| Q210 | 3024000_6024000 | 685714 | 20797 | 0.000318 | 0.002855 | 0.000144 | 0.001776 |
| Q210 | 6024000_9024000 | 685715 | 20791 | 0.000064 | 0.002129 | 0.000146 | 0.003026 |
| Q210 | 9024000_12024000 | 685714 | 20785 | 0.000167 | 0.001853 | 0.000433 | 0.003223 |
| Q210 | 12024000_15024000 | 685714 | 20801 | 0.000463 | 0.002666 | 0.000336 | 0.003736 |
| Q210 | 15024000_18024000 | 685714 | 20795 | 0.000035 | 0.001917 | 0.000048 | 0.003994 |
| Q210 | 18024000_21024000 | 685715 | 20779 | 0.000129 | 0.001419 | 0.000724 | 0.003418 |
| Q210 | 21024000_24024000 | 685714 | 20792 | 0.000063 | 0.001120 | 0.000097 | 0.001058 |
| Q210 | 24024000_27024000 | 685714 | 20793 | 0.000125 | 0.001570 | 0.000049 | 0.002549 |
| Q210 | 27024000_30000000 | 680229 | 20632 | 0.000124 | 0.001617 | 0.000209 | 0.001840 |
| Q2310 | 24000_3024000 | 623376 | 13869 | 0.000495 | 0.005513 | 0.000190 | 0.010141 |
| Q2310 | 3024000_6024000 | 623378 | 13868 | 0.000284 | 0.003590 | 0.000115 | 0.015458 |
| Q2310 | 6024000_9024000 | 623376 | 13872 | 0.000078 | 0.003718 | 0.000406 | 0.015387 |
| Q2310 | 9024000_12024000 | 623377 | 13848 | 0.000525 | 0.003467 | 0.001328 | 0.015354 |
| Q2310 | 12024000_15024000 | 623376 | 13875 | 0.000644 | 0.004169 | 0.000622 | 0.010538 |
| Q2310 | 15024000_18024000 | 623377 | 13873 | 0.000219 | 0.003442 | 0.000477 | 0.011483 |
| Q2310 | 18024000_21024000 | 623376 | 13850 | 0.000383 | 0.003870 | 0.001182 | 0.010821 |
| Q2310 | 21024000_24024000 | 623377 | 13870 | 0.000067 | 0.003750 | 0.000261 | 0.013385 |
| Q2310 | 24024000_27024000 | 623377 | 13851 | 0.000326 | 0.003668 | 0.001111 | 0.013348 |
| Q2310 | 27024000_30000000 | 618389 | 13769 | 0.000152 | 0.004421 | 0.000985 | 0.011241 |
| Q30030 | 24000_3024000 | 575423 | 9450 | 0.000463 | 0.010686 | 0.000079 | 0.066294 |
| Q30030 | 3024000_6024000 | 575426 | 9461 | 0.000373 | 0.010437 | 0.001078 | 0.071307 |
| Q30030 | 6024000_9024000 | 575424 | 9450 | 0.000162 | 0.010167 | 0.000081 | 0.076721 |
| Q30030 | 9024000_12024000 | 575425 | 9439 | 0.000386 | 0.010240 | 0.001248 | 0.077652 |
| Q30030 | 12024000_15024000 | 575424 | 9455 | 0.000675 | 0.009922 | 0.000448 | 0.071145 |
| Q30030 | 15024000_18024000 | 575425 | 9462 | 0.000376 | 0.009751 | 0.001185 | 0.073760 |
| Q30030 | 18024000_21024000 | 575424 | 9436 | 0.001023 | 0.010683 | 0.001565 | 0.065912 |
| Q30030 | 21024000_24024000 | 575425 | 9453 | 0.000158 | 0.009877 | 0.000235 | 0.072677 |
| Q30030 | 24024000_27024000 | 575425 | 9438 | 0.000455 | 0.009460 | 0.001354 | 0.077543 |
| Q30030 | 27024000_30000000 | 570820 | 9380 | 0.000107 | 0.009891 | 0.000517 | 0.073615 |

## Leitura computacional

- `Q210`: erro total modular maximo abaixo de 1% (`0.000463`).
- `Q2310`: erro total modular maximo abaixo de 1% (`0.000644`).
- `Q30030`: erro total modular maximo abaixo de 1% (`0.001023`).
- O erro por celula mede microestrutura; ele cresce quando o dominio tem mais classes e menos suporte por classe.
- A comparacao com o controle plano mostra se a resposta por `p^2` melhora a previsao em relacao a uma densidade media sem estrutura local.

## Conclusao

A descoberta foi validada no nivel de massa total por janela: a camada quadratica responde as restricoes dos primos `p^2` com erro maximo abaixo de 1% nos dominios testados.
A leitura por celula deve ser tratada como microestrutura, nao como garantia uniforme em todas as classes, porque `Q30030` reduz o suporte por classe.
