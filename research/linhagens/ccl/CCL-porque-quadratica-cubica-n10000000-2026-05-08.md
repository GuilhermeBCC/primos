---
id: CCL-porque-quadratica-cubica-n10000000-2026-05-08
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/porque_quadratica_cubica_N10000000_2026-05-08.md`
> - **digest da origem:** `c7db48cfff7f9203…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `resultado_computacional`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: analisar_porque_quadratica_cubica.py

---
# Por que Quadrática e Cúbica se Comportam Diferente

> Autoria da pesquisa: Guilherme Farias Lima.
> Validação: `../codigos/analisar_porque_quadratica_cubica.py`

---

## Hipótese testada

Hipótese verbal:

> A Elevação Cúbica descobre semiprimos e a Elevação Quadrática descobre primos.

Esta validação separa três leituras:

1. Quadrática/Cúbica sem `SPF`, medindo `primo` vs `composto`.
2. Quadrática/Cúbica sem `SPF`, medindo `semiprimo` vs `composto 3+`.
3. Quadrática/Cúbica com `SPF`, medindo `semiprimo` vs `composto 3+`.

- Limite analisado: `10000000`

## Estrutura dos mapas

| M | phi(M) | classes q=r² | fibras q | classes c=r³ | fibras c | q -> c | c -> q |
|---:|---:|---:|---|---:|---|---|---|
| 30 | 8 | 2 | [(4, 2)] | 8 | [(1, 8)] | [(4, 2)] | [(1, 8)] |
| 210 | 48 | 6 | [(8, 6)] | 16 | [(3, 16)] | [(8, 6)] | [(3, 16)] |
| 2310 | 480 | 30 | [(16, 30)] | 160 | [(3, 160)] | [(16, 30)] | [(3, 160)] |
| 30030 | 5760 | 180 | [(32, 180)] | 640 | [(9, 640)] | [(32, 180)] | [(9, 640)] |

## Resultado comportamental

| M | baseline primos | primos por q min/max/spread | primos por c min/max/spread | baseline semiprimos | semiprimos por q | semiprimos por c | semiprimos por q×SPF | semiprimos por c×SPF |
|---:|---:|---|---|---:|---|---|---|---|
| 30 | 0.249216 | 0.249102/0.249330/0.000228 | 0.249009/0.249456/0.000447 | 0.583272 | 0.583068/0.583475/0.000407 | 0.582914/0.583746/0.000832 | 0.421015/0.770547/0.349532 | 0.419014/0.771844/0.352830 |
| 210 | 0.290752 | 0.290483/0.291102/0.000620 | 0.289807/0.291284/0.001477 | 0.653040 | 0.652428/0.653564/0.001136 | 0.651894/0.654264/0.002370 | 0.366292/1.000000/0.633708 | 0.362978/0.958454/0.595476 |
| 2310 | 0.319827 | 0.318391/0.321191/0.002801 | 0.315238/0.324324/0.009086 | 0.698144 | 0.695961/0.700938/0.004977 | 0.691081/0.704643/0.013562 | 0.381006/0.985366/0.604360 | 0.365365/0.669811/0.304446 |

## Leitura

- A leitura literal da hipótese não é sustentada para primos: sem `SPF`, a Quadrática não separa primos de compostos de forma forte; ela mostra simetria.
- Para semiprimos, a Cúbica isolada também separa pouco. O sinal forte aparece quando a classe cúbica é condicionada por `SPF`.
- Em `M=210`, o mapa quadrático comprime `48` casas em `6` classes, enquanto o cúbico comprime em `16` classes. A Quadrática agrega mais resíduos por classe, então reduz ruído e fortalece o sinal quando cruzada com `SPF`.
- O mapa cúbico cria uma organização mais fina ligada a simetrias de ordem `3`; isso ajuda semiprimos em `M=210`, mas fragmenta mais que a Quadrática.
- Em `M=30`, o cubo é uma permutação das casas coprimas, então não cria uma compressão nova.
- Em `M=2310`, a Cúbica fragmenta muito para `10M`, e o sinal positivo fica fraco sob threshold de suporte.

## Formulação corrigida

A formulação sustentada pelos dados atuais é:

> A Quadrática organiza melhor o domínio misto `classe × SPF` em `M=210`; a Cúbica cria uma organização auxiliar útil para semiprimos, mas menos estável que a Quadrática. Para primos sem fatoração, ambas revelam simetria, não seleção forte.

## Próxima ação

Decompor `M210 quadratico_spf`: medir quanto do ganho vem das 6 classes quadráticas e quanto vem das famílias `SPF mod 210`.
