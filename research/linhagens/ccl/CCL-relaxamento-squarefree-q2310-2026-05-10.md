---
id: CCL-relaxamento-squarefree-q2310-2026-05-10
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/relaxamento_squarefree_q2310_2026-05-10.md`
> - **digest da origem:** `f3e6f30bbe06c5ce…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: analisar_relaxamento_squarefree_q2310.py

---
# Relaxamento do Fundo Squarefree em Q2310

> Autoria da pesquisa: Guilherme Farias Lima.
> Validacao: `../codigos/analisar_relaxamento_squarefree_q2310.py`

---

## Protocolo

- Limite: `60000000`.
- Corte: `24000`.
- Bloco: `3000000`.
- Dominio: `Q2310` dentro de `U2310`.
- Medidas: densidade squarefree, distancia ao esperado `Q2310`, distancia dos primos ao fundo squarefree.

## Densidade squarefree em U2310

| esperado condicionado | media medida | erro media | ultimo bloco | erro ultimo | slope por bloco |
|---:|---:|---:|---:|---:|---:|
| 0.977756019 | 0.977755500 | 0.000000519 | 0.977734116 | 0.000021903 | -0.000000217779 |

## Relaxamento por bloco

| bloco | primos | sq comps | nao-sq | dens sqfree | primo vs sq comp | primo vs esperado | sq comp vs esperado | nao-sq vs esperado |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| 24000_3024000 | 215744 | 393763 | 13869 | 0.977751790 | 0.002210 | 0.001414 | 0.000809 | 0.005083 |
| 3024000_6024000 | 196001 | 413509 | 13868 | 0.977753466 | 0.003452 | 0.002317 | 0.001147 | 0.007735 |
| 6024000_9024000 | 189532 | 419972 | 13872 | 0.977746978 | 0.003024 | 0.002108 | 0.000976 | 0.007685 |
| 9024000_12024000 | 185584 | 423945 | 13848 | 0.977785513 | 0.003251 | 0.002351 | 0.000921 | 0.007626 |
| 12024000_15024000 | 182627 | 426874 | 13875 | 0.977742165 | 0.004929 | 0.003441 | 0.001497 | 0.005225 |
| 15024000_18024000 | 180627 | 428877 | 13873 | 0.977745409 | 0.004337 | 0.003035 | 0.001307 | 0.005762 |
| 18024000_21024000 | 178629 | 430897 | 13850 | 0.977782269 | 0.003588 | 0.002526 | 0.001066 | 0.005439 |
| 21024000_24024000 | 177129 | 432378 | 13870 | 0.977750222 | 0.004701 | 0.003311 | 0.001390 | 0.006681 |
| 24024000_27024000 | 175927 | 433599 | 13851 | 0.977780701 | 0.003400 | 0.002434 | 0.000969 | 0.006700 |
| 27024000_30024000 | 174811 | 434690 | 13875 | 0.977742165 | 0.003939 | 0.002795 | 0.001144 | 0.005658 |
| 30024000_33024000 | 173762 | 435738 | 13877 | 0.977738993 | 0.003889 | 0.002723 | 0.001170 | 0.006810 |
| 33024000_36024000 | 172634 | 436877 | 13865 | 0.977758207 | 0.004171 | 0.002989 | 0.001192 | 0.006696 |
| 36024000_39024000 | 172095 | 437398 | 13884 | 0.977727763 | 0.004146 | 0.002958 | 0.001189 | 0.004624 |
| 39024000_42024000 | 171225 | 438286 | 13865 | 0.977758207 | 0.003209 | 0.002286 | 0.000956 | 0.008330 |
| 42024000_45024000 | 170544 | 438973 | 13861 | 0.977764695 | 0.004002 | 0.002945 | 0.001089 | 0.008621 |
| 45024000_48024000 | 169965 | 439559 | 13852 | 0.977779061 | 0.004779 | 0.003442 | 0.001359 | 0.007383 |
| 48024000_51024000 | 169319 | 440185 | 13873 | 0.977745409 | 0.003831 | 0.002737 | 0.001094 | 0.005803 |
| 51024000_54024000 | 168723 | 440794 | 13859 | 0.977767832 | 0.003337 | 0.002405 | 0.000939 | 0.005597 |
| 54024000_57024000 | 168231 | 441279 | 13867 | 0.977755034 | 0.004421 | 0.003230 | 0.001203 | 0.006865 |
| 57024000_60000000 | 166338 | 438283 | 13769 | 0.977734116 | 0.003699 | 0.002687 | 0.001029 | 0.006423 |

## Resumo de tendencias

| medida | primeiro | ultimo | media | min | max | slope por bloco |
|---|---:|---:|---:|---:|---:|---:|
| primo vs sq comp | 0.002210 | 0.003699 | 0.003816 | 0.002210 | 0.004929 | 0.000036972 |
| primo vs esperado | 0.001414 | 0.002687 | 0.002707 | 0.001414 | 0.003442 | 0.000034999 |
| sq comp vs esperado | 0.000809 | 0.001029 | 0.001122 | 0.000809 | 0.001497 | 0.000001711 |
| sq all vs esperado | 0.000103 | 0.000146 | 0.000148 | 0.000103 | 0.000191 | 0.000000382 |
| nao-sq vs esperado | 0.005083 | 0.006423 | 0.006537 | 0.004624 | 0.008621 | 0.000012188 |

## Conclusao computacional

- Nao ha relaxamento monotono forte dos primos para o fundo nesta escala.
- A densidade squarefree em `U2310` permanece extremamente proxima do valor condicionado por `6/pi^2`.
- `Q2310` continua melhor interpretado como janela do fundo natural, nao como seletor direto de primos.
- O proximo passo deve comparar a mesma dinamica entre `Q210`, `Q2310` e `Q30030` para medir onde o relaxamento e mais regular.
