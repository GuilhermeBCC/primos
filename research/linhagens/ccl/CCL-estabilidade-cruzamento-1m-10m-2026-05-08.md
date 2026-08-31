---
id: CCL-estabilidade-cruzamento-1m-10m-2026-05-08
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
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/resultados/estabilidade_cruzamento_1M_10M_2026-05-08.md`
> - **digest da origem:** `286a8868e1f98573…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: comparar_estabilidade_cruzamento.py

---
# Estabilidade do Cruzamento Quadrático × Produto

> Autoria da pesquisa: Guilherme Farias Lima.
> Validação: `../codigos/comparar_estabilidade_cruzamento.py`

---

## Escopo

- Relatório A: `N=1000000`
- Relatório B: `N=10000000`
- A comparação usa as 12 células de maior share, as 12 de menor share e as 12 dominantes por volume em cada módulo.
- A chave de uma célula é `(q, par_produto)`; se a mesma chave aparece nos dois limites, ela é tratada como persistente.

## Resumo

| M | share base N menor | share base N maior | delta base | high estáveis | low estáveis | dominantes estáveis | delta médio q-share |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 30 | 0.647558 | 0.583272 | -0.064286 | 12/12 | 12/12 | 12/12 | 0.064287 |
| 210 | 0.723647 | 0.653040 | -0.070607 | 0/12 | 9/12 | 12/12 | 0.070606 |
| 2310 | 0.771953 | 0.698144 | -0.073809 | 0/12 | 0/12 | 12/12 | 0.073799 |

## M = 30

### Células persistentes de alto share

| q | par | total N menor | share N menor | total N maior | share N maior | delta share |
|---:|---|---:|---:|---:|---:|---:|
| 1 | (29, 29) | 1752 | 0.837329 | 19436 | 0.754785 | -0.082544 |
| 1 | (1, 29) | 3221 | 0.834213 | 35954 | 0.759276 | -0.074937 |
| 1 | (1, 1) | 1479 | 0.830967 | 16551 | 0.765936 | -0.065031 |
| 19 | (23, 29) | 3839 | 0.816358 | 42149 | 0.732852 | -0.083506 |
| 19 | (1, 23) | 3542 | 0.808583 | 39262 | 0.735164 | -0.073419 |
| 1 | (23, 23) | 2088 | 0.802203 | 22777 | 0.713702 | -0.088501 |
| 1 | (19, 29) | 3747 | 0.781692 | 41329 | 0.708510 | -0.073182 |
| 1 | (1, 19) | 3459 | 0.774212 | 38458 | 0.710567 | -0.063645 |
| 19 | (19, 23) | 4093 | 0.765453 | 44702 | 0.691222 | -0.074231 |
| 19 | (17, 29) | 4345 | 0.765247 | 46997 | 0.690108 | -0.075139 |
| 19 | (1, 17) | 4043 | 0.756122 | 44084 | 0.688912 | -0.067210 |
| 1 | (17, 23) | 4663 | 0.750375 | 50309 | 0.675903 | -0.074472 |

### Células persistentes de baixo share

| q | par | total N menor | share N menor | total N maior | share N maior | delta share |
|---:|---|---:|---:|---:|---:|---:|
| 1 | (7, 7) | 6301 | 0.480559 | 64816 | 0.423476 | -0.057083 |
| 19 | (7, 11) | 10297 | 0.525007 | 106789 | 0.464008 | -0.060999 |
| 1 | (7, 13) | 9613 | 0.537917 | 100030 | 0.478187 | -0.059730 |
| 19 | (7, 19) | 8288 | 0.539334 | 86750 | 0.484795 | -0.054539 |
| 19 | (1, 7) | 7740 | 0.543798 | 81337 | 0.491548 | -0.052250 |
| 1 | (7, 17) | 8886 | 0.549741 | 92382 | 0.489370 | -0.060371 |
| 19 | (7, 29) | 8029 | 0.556109 | 84180 | 0.498931 | -0.057178 |
| 1 | (7, 23) | 8380 | 0.560979 | 87537 | 0.498475 | -0.062504 |
| 1 | (11, 11) | 4016 | 0.595867 | 42025 | 0.527281 | -0.068586 |
| 19 | (11, 13) | 7347 | 0.621478 | 77251 | 0.551501 | -0.069977 |
| 1 | (11, 19) | 6007 | 0.639421 | 63963 | 0.575645 | -0.063776 |
| 19 | (11, 17) | 6611 | 0.643322 | 69554 | 0.573655 | -0.069667 |

### Células persistentes por volume

| q | par | total N menor | share N menor | total N maior | share N maior | delta share |
|---:|---|---:|---:|---:|---:|---:|
| 19 | (7, 11) | 10297 | 0.525007 | 106789 | 0.464008 | -0.060999 |
| 1 | (7, 13) | 9613 | 0.537917 | 100030 | 0.478187 | -0.059730 |
| 1 | (7, 17) | 8886 | 0.549741 | 92382 | 0.489370 | -0.060371 |
| 1 | (7, 23) | 8380 | 0.560979 | 87537 | 0.498475 | -0.062504 |
| 19 | (7, 19) | 8288 | 0.539334 | 86750 | 0.484795 | -0.054539 |
| 19 | (7, 29) | 8029 | 0.556109 | 84180 | 0.498931 | -0.057178 |
| 19 | (1, 7) | 7740 | 0.543798 | 81337 | 0.491548 | -0.052250 |
| 19 | (11, 13) | 7347 | 0.621478 | 77251 | 0.551501 | -0.069977 |
| 19 | (11, 17) | 6611 | 0.643322 | 69554 | 0.573655 | -0.069667 |
| 1 | (7, 7) | 6301 | 0.480559 | 64816 | 0.423476 | -0.057083 |
| 19 | (11, 23) | 6081 | 0.662391 | 64744 | 0.593538 | -0.068853 |
| 1 | (11, 19) | 6007 | 0.639421 | 63963 | 0.575645 | -0.063776 |

## M = 210

### Células persistentes de alto share

| q | par | total N menor | share N menor | total N maior | share N maior | delta share |
|---:|---|---:|---:|---:|---:|---:|
| - | - | - | - | - | - | - |

### Células persistentes de baixo share

| q | par | total N menor | share N menor | total N maior | share N maior | delta share |
|---:|---|---:|---:|---:|---:|---:|
| 121 | (11, 169) | 445 | 0.426966 | 4572 | 0.381015 | -0.045951 |
| 121 | (1, 11) | 460 | 0.436957 | 4699 | 0.392850 | -0.044107 |
| 151 | (11, 109) | 461 | 0.438178 | 4757 | 0.396468 | -0.041710 |
| 109 | (11, 143) | 455 | 0.441758 | 4672 | 0.394692 | -0.047066 |
| 121 | (11, 209) | 448 | 0.444196 | 4625 | 0.389405 | -0.054791 |
| 151 | (11, 11) | 442 | 0.445701 | 4477 | 0.369667 | -0.076034 |
| 1 | (11, 121) | 455 | 0.450549 | 4670 | 0.395289 | -0.055260 |
| 169 | (11, 187) | 450 | 0.455556 | 4628 | 0.386992 | -0.068564 |
| 151 | (11, 151) | 463 | 0.455724 | 4718 | 0.393175 | -0.062549 |

### Células persistentes por volume

| q | par | total N menor | share N menor | total N maior | share N maior | delta share |
|---:|---|---:|---:|---:|---:|---:|
| 79 | (11, 13) | 798 | 0.463659 | 8065 | 0.396652 | -0.067007 |
| 109 | (11, 17) | 693 | 0.479076 | 7023 | 0.404813 | -0.074263 |
| 1 | (11, 19) | 659 | 0.493171 | 6692 | 0.420652 | -0.072519 |
| 169 | (11, 23) | 617 | 0.500810 | 6279 | 0.427457 | -0.073353 |
| 121 | (13, 17) | 610 | 0.521311 | 6130 | 0.443556 | -0.077755 |
| 121 | (11, 29) | 577 | 0.500867 | 5880 | 0.426701 | -0.074166 |
| 109 | (13, 19) | 573 | 0.542757 | 5809 | 0.463247 | -0.079510 |
| 151 | (11, 31) | 558 | 0.487455 | 5693 | 0.421922 | -0.065533 |
| 151 | (13, 23) | 537 | 0.567970 | 5393 | 0.476729 | -0.091241 |
| 121 | (11, 41) | 537 | 0.493482 | 5470 | 0.425777 | -0.067705 |
| 169 | (11, 37) | 533 | 0.476548 | 5455 | 0.414849 | -0.061699 |
| 79 | (11, 43) | 523 | 0.493308 | 5333 | 0.418714 | -0.074594 |

## M = 2310

### Células persistentes de alto share

| q | par | total N menor | share N menor | total N maior | share N maior | delta share |
|---:|---|---:|---:|---:|---:|---:|
| - | - | - | - | - | - | - |

### Células persistentes de baixo share

| q | par | total N menor | share N menor | total N maior | share N maior | delta share |
|---:|---|---:|---:|---:|---:|---:|
| - | - | - | - | - | - | - |

### Células persistentes por volume

| q | par | total N menor | share N menor | total N maior | share N maior | delta share |
|---:|---|---:|---:|---:|---:|---:|
| 331 | (13, 17) | 58 | 0.465517 | 568 | 0.436620 | -0.028897 |
| 949 | (13, 19) | 54 | 0.444444 | 531 | 0.419962 | -0.024482 |
| 1621 | (13, 23) | 49 | 0.530612 | 488 | 0.413934 | -0.116678 |
| 1219 | (13, 29) | 45 | 0.533333 | 449 | 0.420935 | -0.112398 |
| 379 | (17, 19) | 43 | 0.558140 | 433 | 0.450346 | -0.107794 |
| 709 | (13, 31) | 43 | 0.511628 | 436 | 0.424312 | -0.087316 |
| 361 | (13, 37) | 41 | 0.536585 | 416 | 0.439904 | -0.096681 |
| 2269 | (13, 41) | 40 | 0.425000 | 403 | 0.416873 | -0.008127 |
| 421 | (17, 23) | 39 | 0.641026 | 390 | 0.453846 | -0.187180 |
| 631 | (13, 43) | 39 | 0.512821 | 396 | 0.426768 | -0.086053 |
| 1411 | (13, 47) | 39 | 0.435897 | 392 | 0.436224 | 0.000327 |
| 1171 | (13, 53) | 38 | 0.605263 | 382 | 0.455497 | -0.149766 |

## Leitura

- `M=30` mostrou estabilidade completa nas células extremas e dominantes; os shares mudam porque a composição semiprimo/3+ fatores muda com N, mas a ordenação estrutural se preserva.
- `M=210` preservou as células ruins e dominantes com força; as células boas de share `1.000000` mudaram, então ainda devem ser tratadas como fenômeno de baixa densidade.
- `M=2310` manteve baixo volume por célula mesmo em `10M`; as células ruins com SPF residue `13` aparecem como melhor pista operacional que as células boas.

## Próxima ação

Criar um ranking de portais condicionados por módulo e usar threshold mínimo maior para `M=2310`, separando células de baixo share como filtros negativos.
