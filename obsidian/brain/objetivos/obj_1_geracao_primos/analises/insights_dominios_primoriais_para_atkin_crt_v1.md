# Insights de Dominios Primoriais Amplos para Atkin/CRT

## Autor

Guilherme Farias Lima

## Status

Sintese de transferencia / hipotese R1.

## Nivel de Rigor

R1. Baseado em documentos e validacoes existentes da frente
`pesquisas/dominios_primoriais_amplos`, com uma nova validacao proposta para
o Objetivo 1.

## Resumo

A frente `dominios_primoriais_amplos` fornece uma regra importante para a
tentativa Atkin/CRT:

```text
nao abrir um dominio fino como base;
usar um dominio equilibrado como tela;
usar dominios maiores como lupa local;
preservar fibras/classes em vez de misturar tudo em media global.
```

Aplicado ao Atkin/CRT, isso significa:

```text
nao construir tabela W^2 de classes (x mod W, y mod W);
construir restricoes locais fatoradas por primos da base;
enumerar ou contar classes sobreviventes por produto CRT.
```

## Fontes Locais Lidas

- `pesquisas/dominios_primoriais_amplos/INDICE_PESQUISA.md`
- `pesquisas/dominios_primoriais_amplos/PESQUISA.md`
- `pesquisas/dominios_primoriais_amplos/LOG_PESQUISA.md`
- `documentos/90_decisoes/prioridades_dominios_v2.md`
- `documentos/40_estrutura_natural/integracao_squarefree_q2310_q30030_v1.md`
- `documentos/40_estrutura_natural/microassinaturas_q2310_v1.md`
- `documentos/40_estrutura_natural/resposta_quadratica_primos_v1.md`
- `documentos/40_estrutura_natural/hierarquia_natural_dominios_mistos_v1.md`
- `documentos/30_fronteira_cofactor/mapa_classes_quadraticas_cofactor_m2310_v1.md`
- `documentos/90_decisoes/relacao_dominios_primoriais_v2_com_amplos_v1.md`
- `resultados/validacao_inicial_2026-05-08.md`

## Descobertas Transferiveis

### 1. Q2310 e base, Q30030 e lupa

A pesquisa classifica:

```text
Q2310:
  dominio-base natural, bom equilibrio entre resolucao e suporte.

Q30030:
  lupa local, amplia microestrutura mas fragmenta suporte.
```

Transferencia para Atkin/CRT:

```text
W=420 ou W=4620 pode ser baseline operacional;
W maior nao deve virar tabela global;
W maior so deve entrar por fator local ou lupa seletiva.
```

### 2. Projecao fina cancela detalhe

A validacao de integracao registrou:

```text
retencao Q30030 -> Q2310 ~= 24,97%
retencao Q30030 -> Q30   ~= 3,66%
```

Transferencia:

Abrir `W` enorme pode criar detalhe que nao sobrevive a projecao e pode
consumir suporte. Para geracao de primos, esse detalhe so e util se reduzir
trabalho antes da enumeracao, nao se virar apenas classificacao fina.

### 3. Fibras quadraticas sao uniformes e pequenas

A validacao inicial mostrou:

```text
M=30:   2 residuos quadraticos, fibras de tamanho 4
M=210:  6 residuos quadraticos, fibras de tamanho 8
M=2310: 30 residuos quadraticos, fibras de tamanho 16
```

Transferencia:

As classes quadraticas nao devem ser vistas como lista plana de residues.
Elas possuem fibras regulares. Para Atkin, as classes `(x mod W, y mod W)`
devem ser fatoradas por restricoes locais e fibras, nao materializadas como
`W^2`.

### 4. Camadas quadráticas respondem modularmente aos primos

O documento `resposta_quadratica_primos_v1.md` validou que a camada `p^2`
responde por multiplicacao modular previsivel, com erro total abaixo de 1%
nas janelas testadas.

Transferencia:

A remocao por quadrados no Atkin nao e um detalhe final arbitrario. Ela deve
ser mantida como operador modular proprio, possivelmente organizado por
classes `Q_M`.

### 5. Misturar classes em media global apaga sinal

O LOG registra que features agregadas por sub-bloco falharam, mas features
por classe Q2310 tiveram sinal:

```text
hiperplanos_classe: ganho medio de 5,90% no k-fold
```

Transferencia:

O Atkin/CRT deve medir trabalho por forma e por classe/fibra. Uma unica
densidade global de residues pode esconder onde o filtro realmente ganha ou
perde.

### 6. Dominios com SPF/cofactor sao composicionais

`M2310 q2 cofactor` separa muito bem composicao, mas porque usa `SPF`.
Isso e util como controle, mas nao pode ser confundido com estrutura natural
de primalidade.

Transferencia:

No Objetivo 1, `SPF/cofactor` nao pode entrar como pre-filtro de geracao,
pois isso deslocaria o custo para fatoracao. Pode entrar apenas como red team
ou verificador de fronteira.

## Hipotese Operacional Nova

Se as restricoes Atkin/CRT forem decompostas em fatores locais:

```text
W = 12 * p_1 * p_2 * ... * p_k
```

entao a densidade de classes sobreviventes deve seguir aproximadamente:

```text
prod_{p|W, p>=5} Prob(F(x,y) != 0 mod p)
```

Para formas quadraticas nao degeneradas, espera-se uma queda parecida com:

```text
prod_{p<=B} (1 - c_p/p)
```

com `c_p` perto de 1. Pelo produto de Mertens, isso sugere queda em torno de:

```text
1 / log B
```

Esse e o primeiro mecanismo observado nesta frente que poderia aproximar o
alvo Atkin-Bernstein:

```text
N  ->  N/log B
```

Se for possivel escolher `B ~ log N` sem materializar tabela `W^2`, o modelo
aponta para:

```text
N/loglogN
```

## Criterio de Sucesso

A validacao fatorada deve:

1. reproduzir exatamente as contagens brutas de classes para `W=60`, `420` e
   `4620`;
2. medir a densidade fatorada para `W` maiores sem varrer `W^2`;
3. mostrar densidade decrescente compatível com produto local;
4. registrar que contagem de classes nao e ainda algoritmo de geracao.

## Criterio de Fracasso

Abandonar a leitura assintotica se:

1. a densidade estabilizar em constante positiva;
2. a construcao das classes exigir materializar `W^2`;
3. a enumeracao real dos pares continuar avaliando `Theta(N)` instancias sem
   queda com `B`;
4. a paridade dos toggles divergir do Atkin baseline.

## Proximo Teste

Criar:

```text
validacoes/validar_atkin_crt_fatorado_densidade_v1.py
```

O teste deve comparar:

```text
brute_force(W)       para W pequeno;
produto_fatorado(W) para W pequeno e grande;
densidade(W)         contra baseline W=12;
produto Mertens      como referencia.
```

## Resultado da Validacao Fatorada

Arquivo:

```text
objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_fatorado_densidade_v1.py
```

Comando:

```bash
python3 obsidian/brain/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_fatorado_densidade_v1.py
```

Status:

```text
PASSOU
```

### Comparacao com brute force

A contagem fatorada coincidiu exatamente com brute force para:

```text
W=12
W=60
W=420
W=4620
```

No caso `W=4620`, a diferenca pratica ja aparece:

```text
contagem fatorada: 0.000165s
brute force W^2:  8.736140s
```

### Densidade observada

| max_prime | W | relative_density_vs_W12 | Mertens extra | density/Mertens |
|---:|---:|---:|---:|---:|
| 3 | 12 | 1.000000 | 1.000000 | 1.000000 |
| 5 | 60 | 0.809412 | 0.800000 | 1.011765 |
| 7 | 420 | 0.751405 | 0.685714 | 1.095798 |
| 11 | 4620 | 0.690334 | 0.623377 | 1.107410 |
| 13 | 60060 | 0.588213 | 0.575425 | 1.022225 |
| 17 | 1021020 | 0.558573 | 0.541576 | 1.031384 |
| 19 | 19399380 | 0.546573 | 0.513072 | 1.065295 |
| 23 | 446185740 | 0.526220 | 0.490765 | 1.072246 |
| 29 | 12939386460 | 0.510958 | 0.473842 | 1.078331 |
| 31 | 401120980260 | 0.504571 | 0.458556 | 1.100347 |

### Interpretacao

1. A contagem de classes Atkin/CRT fatoriza corretamente por restricoes
   locais.
2. A densidade relativa cai de modo compatível com um produto tipo Mertens.
3. Isso e o primeiro sinal R1 de um mecanismo que pode aproximar
   `N/log B`.
4. A validacao ainda nao e um algoritmo de geracao: falta gerar toggles reais
   sem tabela `W^2`.

### Nova hipotese desbloqueada

Em vez de:

```text
construir classes sobreviventes modulo W
```

testar:

```text
gerar pares (x,y) por filtro local incremental,
onde cada primo novo remove apenas a fracao local incompatível.
```

Essa forma combina com a regra de `dominios_primoriais_amplos`:

```text
base equilibrada + lupa local + restricoes fatoradas
```

e evita abrir o dominio fino inteiro.

## Resultado do Gerador Incremental

Foram criados dois prototipos:

```text
validacoes/validar_atkin_crt_incremental_gerador_v1.py
validacoes/validar_atkin_crt_incremental_adaptativo_v1.py
```

O primeiro refina CRT enquanto `active_W <= sqrt(N)`. Ele passa em corretude,
mas mostra explosao quando `active_W * p` ultrapassa `sqrt(N)`:

```text
N=10^6, max_prime=13:
  generated_form_instances=445543
  baseline_form_tests=1034032
  operations_checked=14567169
```

Interpretacao: emitir menos instancias nao basta se a construcao das classes
custa mais que o baseline.

## Resultado do Gerador Adaptativo

O segundo prototipo aplica a regra:

```text
se active_W * p > sqrt(N):
    materializar pares reais no active_W atual
    filtrar os proximos primos diretamente
```

Resultados:

```text
N=10^5, max_prime=13:
  pi(N)=9592
  generated_form_instances=44532
  baseline_form_tests=102945
  actual_generated_ratio=0.432581
  operations_checked=231490

N=10^6, max_prime=13:
  pi(N)=78498
  generated_form_instances=445543
  baseline_form_tests=1034032
  actual_generated_ratio=0.430879
  operations_checked=1757787

N=10^7, max_prime=13:
  pi(N)=664579
  generated_form_instances=4451110
  baseline_form_tests=10355487
  actual_generated_ratio=0.429831
  operations_checked=16409196
```

Comparacao importante em `N=10^6, max_prime=13`:

```text
incremental ingenuo:
  operations_checked=14567169

adaptativo:
  operations_checked=1757787
```

O adaptativo reduz o custo oculto por cerca de `8.3x` nesse caso e preserva
corretude.

## Leitura Atual

O mecanismo agora esta separado em tres niveis:

```text
1. densidade fatorada:
     passa e mostra queda tipo Mertens;

2. geracao incremental:
     passa em corretude, mas explode na transicao active_W -> active_W*p;

3. geracao adaptativa:
     passa em corretude e reduz a explosao,
     mas ainda pode ter operations_checked maior que o baseline quando B cresce.
```

Assim, o resultado nao deve ser promovido para R2 ainda. Ele desbloqueia a
proxima pergunta:

```text
como aplicar filtros locais sem testar todos os pares ja materializados?
```

## Proxima Hipotese

Para uma forma fixa e um primo local `p`, a restricao excluida e:

```text
F(x,y) == 0 mod p
```

Para cada `x mod p`, isso define poucos `y mod p` proibidos, porque vira uma
equacao quadratica em `y`. Logo, o filtro nao precisa testar todos os pares.
Ele pode operar por:

```text
linha x -> classes y proibidas -> mascara/skip
```

Esse e o proximo caminho para tentar reduzir `operations_checked`.

## Resultado do Filtro por Linha x

Arquivo:

```text
validacoes/validar_atkin_crt_filtro_linha_x_v1.py
```

O teste implementa:

```text
para cada linha x:
    calcular residuos y proibidos por F(x,y)=0 mod p
    remover y nessas progressoes
```

em vez de:

```text
para cada par (x,y):
    testar F(x,y) % p
```

Resultados principais:

```text
N=10^5, max_prime=13:
  pi(N)=9592
  line_candidate_checks=72640
  pairwise_filter_equivalent=168100
  ratio_line_checks_over_pairwise_filter=0.432124
  generated_form_instances=44532

N=10^6, max_prime=13:
  pi(N)=78498
  line_candidate_checks=555742
  pairwise_filter_equivalent=1076326
  ratio_line_checks_over_pairwise_filter=0.516332
  generated_form_instances=445543

N=10^7, max_prime=13:
  pi(N)=664579
  line_candidate_checks=5555953
  pairwise_filter_equivalent=10752461
  ratio_line_checks_over_pairwise_filter=0.516715
  generated_form_instances=4451110
```

Tambem para `N=10^7, max_prime=11`:

```text
line_candidate_checks=1859191
pairwise_filter_equivalent=5528663
ratio_line_checks_over_pairwise_filter=0.336282
```

Interpretacao:

1. A corretude foi preservada.
2. O filtro por linha reduz testes locais contra o equivalente par-a-par.
3. A reducao fica entre cerca de `0.33x` e `0.52x` nos casos principais.
4. O tempo Python nao cai na mesma proporcao porque `set` por linha tem custo
   alto e materializacao ainda domina.

## Proxima Implementacao Recomendada

Trocar:

```text
dict[x] -> set(y)
```

por:

```text
linha compacta:
  base residue y0
  bitset local de sobreviventes
  mascaras precomputadas por p e x mod p
```

O objetivo da proxima validacao nao e C++ ainda. E medir em Python/bitset se:

```text
mask_and_ops << candidate_checks
```

mantendo a mesma contagem `pi(N)`.

## Resultado Bitset por Linha

Arquivo:

```text
validacoes/validar_atkin_crt_bitset_linha_v1.py
```

O teste substitui `set(y)` por um inteiro-bitset por linha:

```text
row_mask &= ~forbidden_mask[forma][p][x mod p]
```

Resultados centrais:

```text
N=10^5, max_prime=13:
  pi(N)=9592
  mask_row_ops=2366
  pairwise_filter_equivalent=168100
  ratio_mask_ops_over_pairwise_filter=0.014075
  generated_form_instances=44532

N=10^6, max_prime=13:
  pi(N)=78498
  mask_row_ops=4997
  pairwise_filter_equivalent=1076326
  ratio_mask_ops_over_pairwise_filter=0.004643
  generated_form_instances=445543

N=10^7, max_prime=13:
  pi(N)=664579
  mask_row_ops=15807
  pairwise_filter_equivalent=10752461
  ratio_mask_ops_over_pairwise_filter=0.001470
  generated_form_instances=4451110
```

Para `N=10^7, max_prime=11`:

```text
mask_row_ops=7904
pairwise_filter_equivalent=5528663
ratio_mask_ops_over_pairwise_filter=0.001430
```

Interpretacao:

1. A corretude foi preservada ate `10^7`.
2. O gargalo de filtros locais foi praticamente removido no modelo de
   operacoes: milhares de mascaras substituem milhoes de testes par-a-par.
3. O gargalo restante passa a ser:

```text
materializar/enumerar os toggles vivos
```

4. Isso muda a proxima pergunta: nao e mais como filtrar pares locais, mas
   como emitir toggles sem percorrer todos os sobreviventes quando o objetivo
   for contagem ou bitmap comprimido.

## Nova Fronteira

Para gerar a lista completa de primos, existe limite de saida. Mas para contar
ou para construir bitmap comprimido, a proxima rota e:

```text
bitsets por linha
popcount por forma
aplicacao de quadrados por mascara
emissao final apenas das linhas sobreviventes
```

Antes de C/C++, o proximo teste deve medir:

```text
count_by_popcount == pi(N)
```

sem enumerar cada `y` sobrevivente individualmente.

## Resultado Popcount de Linha e Fronteira

Foram criados dois validadores:

```text
validacoes/validar_atkin_crt_popcount_linha_v1.py
validacoes/validar_atkin_crt_popcount_bound_linha_v1.py
```

O primeiro mostrou uma limitação importante:

```text
popcount bruto das linhas != toggles aplicados em [1,N]
```

porque há pares `(x,y)` vivos na malha CRT cujo valor `n` fica fora da janela.
Isso não invalida o método; apenas exige uma máscara de fronteira por forma.

O segundo aplica:

```text
4x^2 + y^2 <= N
3x^2 + y^2 <= N
0 < 3x^2 - y^2 <= N
```

e valida que:

```text
bounded_line_popcount == toggle_events_applied
```

### Resultados centrais

```text
N=10^5, max_prime=13:
  pi(N)=9592
  raw_line_popcount=44532
  bounded_line_popcount=17926
  toggle_events_applied=17926
  final_candidates_popcount=9586
  base_prime_count=6

N=10^6, max_prime=13:
  pi(N)=78498
  raw_line_popcount=445543
  bounded_line_popcount=179363
  toggle_events_applied=179363
  final_candidates_popcount=78492
  base_prime_count=6

N=10^7, max_prime=13:
  pi(N)=664579
  raw_line_popcount=4451110
  bounded_line_popcount=1794348
  toggle_events_applied=1794348
  final_candidates_popcount=664573
  base_prime_count=6
```

Para `N=10^7, max_prime=13`, a máscara de fronteira remove:

```text
boundary_removed=2656762
```

eventos que estavam vivos no CRT, mas fora da janela `n<=N`.

### Conclusão

O pipeline correto fica:

```text
1. filtros CRT por máscara de linha;
2. máscara de fronteira por forma;
3. popcount das linhas para contar toggles dentro da janela;
4. aplicação de paridade no bitmap de n;
5. remoção por quadrados;
6. popcount final do bitmap de primalidade.
```

Não foi emitida lista explícita de primos:

```text
list_emitted=false
```

O ponto frágil remanescente é que `popcount` das linhas ainda não substitui o
bitmap de paridade em `n`, porque há colisões:

```text
N=10^7, max_prime=13:
  unique_targets_touched=1172204
  collision_events=622144
```

Logo, para contar corretamente, a paridade por `n` continua obrigatória. Para
listar primos, a enumeração final só deve ocorrer depois do bitmap final.

## Resultado Bitmap Final em Palavras

Arquivo:

```text
validacoes/validar_atkin_crt_bitmap_palavras_v1.py
```

O teste substitui o bitmap byte-a-byte por palavras de 64 bits:

```text
toggle(n): word[n>>6] ^= 1 << (n&63)
clear(n):  word[n>>6] &= ~(1 << (n&63))
count:     sum(popcount(word))
```

Resultados principais:

```text
N=10^5, max_prime=13:
  pi(N)=9592
  bitmap_words_64=1563
  bounded_line_popcount=17926
  toggle_xor_ops=17926
  final_bitmap_popcount=9586
  base_prime_count=6
  list_emitted=false

N=10^6, max_prime=13:
  pi(N)=78498
  bitmap_words_64=15626
  bounded_line_popcount=179363
  toggle_xor_ops=179363
  final_bitmap_popcount=78492
  base_prime_count=6
  list_emitted=false

N=10^7, max_prime=13:
  pi(N)=664579
  bitmap_words_64=156251
  bounded_line_popcount=1794348
  toggle_xor_ops=1794348
  unique_words_touched_by_toggles=156247
  final_bitmap_popcount=664573
  base_prime_count=6
  list_emitted=false
```

Interpretacao:

1. O pipeline por palavras preservou corretude.
2. A contagem final foi feita por `popcount` do bitmap, nao por lista.
3. A igualdade

```text
bounded_line_popcount == toggle_xor_ops
```

foi preservada.

4. Para `N=10^7`, os toggles tocaram quase todas as palavras do bitmap:

```text
unique_words_touched_by_toggles=156247
bitmap_words_64=156251
```

Isso mostra que a proxima melhoria nao e apenas trocar representacao; e
segmentar o bitmap por blocos de palavras para controlar cache/memoria e
permitir aplicar quadrados localmente.

## Proxima Fronteira

Implementar:

```text
bitmap segmentado por blocos de palavras
```

com protocolo:

```text
para cada bloco [A,B]:
    aplicar toggles cujo n cai em [A,B]
    limpar multiplos de quadrados dentro do bloco
    contar popcount do bloco
```

Sem emitir lista de primos. A validacao deve bater `pi(N)` e medir:

```text
palavras por bloco;
toggles por bloco;
quadrados por bloco;
popcount por bloco;
```

## Resultado Bitmap Segmentado

Arquivo:

```text
validacoes/validar_atkin_crt_bitmap_segmentado_v1.py
```

O teste processa blocos independentes:

```text
para cada bloco [A,B]:
    criar bitmap local
    aplicar toggles cujo n cai em [A,B]
    limpar multiplos de quadrados dentro do bloco
    somar popcount
    descartar bitmap local
```

Resultados principais com `max_prime=13`:

```text
N=10^5, block_words=4096:
  pi(N)=9592
  blocks=1
  max_words_per_block=1563
  total_toggle_ops=17926
  final_popcount_sum=9586
  base_prime_count=6

N=10^6, block_words=4096:
  pi(N)=78498
  blocks=4
  max_words_per_block=4096
  total_toggle_ops=179363
  max_toggles_in_block=47058
  final_popcount_sum=78492
  base_prime_count=6

N=10^7, block_words=4096:
  pi(N)=664579
  blocks=39
  max_words_per_block=4096
  total_toggle_ops=1794348
  max_toggles_in_block=47093
  final_popcount_sum=664573
  base_prime_count=6

N=10^7, block_words=16384:
  pi(N)=664579
  blocks=10
  max_words_per_block=16384
  total_toggle_ops=1794348
  max_toggles_in_block=188223
  final_popcount_sum=664573
  base_prime_count=6
```

Interpretacao:

1. A contagem segmentada preservou `pi(N)`.
2. `list_emitted=false`: a lista explicita de primos nao foi gerada.
3. O pico de memoria do bitmap cai para `max_words_per_block`.
4. Em `N=10^7`, `block_words=4096` limita o bitmap local a:

```text
4096 palavras = 262144 bits
```

5. A remocao por quadrados foi feita com primos ate `sqrt(N)` em cada bloco,
   nao consultando o bitmap global. Isso preserva independencia dos blocos,
   mas aumenta `square_clear_visits`:

```text
N=10^7:
  square_clear_visits=910802
```

comparado a versoes globais que limpavam apenas quando o candidato-base
estava ativo.

## Proxima Otimizacao

A proxima melhoria deve segmentar tambem a remocao por quadrados:

```text
precomputar quadrados q^2 relevantes;
para cada bloco, manter ponteiro/primeiro multiplo de q^2;
limpar por progressao sem recalcular divisao;
opcional: filtrar q cuja base nao sobreviveu ao bitmap de primos menores.
```

Essa etapa separa duas metas:

```text
corretude segmentada: validada;
eficiencia da remocao por quadrados: pendente.
```

## Resultado Agenda de Quadrados por Bloco

Arquivo:

```text
validacoes/validar_atkin_crt_agenda_quadrados_v1.py
```

O teste substitui o recálculo do primeiro múltiplo de `q^2` em cada bloco por
uma agenda monotônica:

```text
para cada q^2:
    guardar next_multiple

para cada bloco [A,B]:
    avançar next_multiple até A por soma de q^2
    limpar múltiplos dentro do bloco
    guardar o primeiro múltiplo > B
```

Resultados principais com `max_prime=13`:

```text
N=10^6, block_words=4096:
  pi(N)=78498
  blocks=4
  square_count=166
  naive_divisions_estimate=664
  division_initializations=166
  saved_divisions_vs_naive=498
  square_clear_visits=90937

N=10^7, block_words=4096:
  pi(N)=664579
  blocks=39
  square_count=444
  naive_divisions_estimate=17316
  division_initializations=444
  saved_divisions_vs_naive=16872
  square_clear_visits=910802
  total_toggle_ops=1794348
  final_popcount_sum=664573
  base_prime_count=6

N=10^7, block_words=16384:
  pi(N)=664579
  blocks=10
  square_count=444
  naive_divisions_estimate=4440
  division_initializations=444
  saved_divisions_vs_naive=3996
  square_clear_visits=910802
```

Interpretação:

1. A agenda preservou corretude nas escalas testadas.
2. A estimativa de divisões para inicializar múltiplos caiu de
   `blocks * square_count` para `square_count`.
3. Em `N=10^7`, `block_words=4096`, isso remove `16872` divisões estimadas
   contra o método ingênuo por bloco.
4. O número de visitas a múltiplos de quadrados não caiu:

```text
square_clear_visits=910802
```

Logo, a agenda resolve o custo repetido de divisão por bloco, mas não resolve
o custo de visitar múltiplos de `q^2`.

## Próxima Otimização de Quadrados

O próximo gargalo é reduzir `square_clear_visits`, não apenas divisões. As
rotas testáveis são:

```text
1. filtrar q cuja base q não sobrevive ao bitmap parcial de primos menores;
2. aplicar máscaras de quadrados por classe/resíduo quando q^2 tiver padrão
   reutilizável dentro do bloco;
3. separar quadrados pequenos, densos e recorrentes de quadrados grandes,
   esparsos e quase sem múltiplos por bloco.
```

Critério de sucesso para a próxima validação:

```text
pi(N) correto;
square_clear_visits menor que a agenda atual;
nenhuma dependência de lista explícita de primos finais;
ganho medido em pelo menos 10^6 e 10^7.
```

## Resultado Quadrados Filtrados por Cobertura CRT

Arquivo:

```text
validacoes/validar_atkin_crt_quadrados_filtrados_v1.py
```

A hipótese testada foi:

```text
se p já está no filtro CRT local,
então candidatos divisíveis por p já foram removidos,
logo múltiplos de p^2 não precisam ser visitados no clear de quadrados.
```

Com `max_prime=13`, os primos locais cobertos são:

```text
5, 7, 11, 13
```

Portanto, a etapa de quadrados segmentada passa a limpar apenas bases
`q > 13`, mantendo a mesma agenda monotônica por bloco.

Resultados principais:

```text
N=10^6, block_words=4096:
  pi(N)=78498
  baseline_square_count=166
  active_square_count=162
  skipped_square_bases_by_crt=4
  baseline_square_visits_estimate=90937
  filtered_square_visits=16348
  saved_square_visits=74589
  ratio_saved_square_visits=0.820227
  cleared_square_bits=2573

N=10^7, block_words=4096:
  pi(N)=664579
  baseline_square_count=444
  active_square_count=440
  skipped_square_bases_by_crt=4
  baseline_square_visits_estimate=910802
  filtered_square_visits=164906
  saved_square_visits=745896
  ratio_saved_square_visits=0.818944
  cleared_square_bits=20819
  final_popcount_sum=664573
  base_prime_count=6
```

A separação denso/esparso mostrou, em `N=10^7`:

```text
block_words=4096:
  dense_square_count=91
  sparse_square_count=349
  dense_square_visits=162768
  sparse_square_visits=2138

block_words=16384:
  dense_square_count=166
  sparse_square_count=274
  dense_square_visits=164155
  sparse_square_visits=751
```

Interpretação:

1. A corretude foi preservada.
2. O número de visitas a múltiplos de quadrados caiu cerca de `81.9%` em
   `10^7`.
3. O número de bits efetivamente limpos não mudou:

```text
cleared_square_bits=20819
```

Isso confirma que as visitas removidas eram trabalho morto causado por
quadrados de primos já cobertos pelo CRT local.

4. O gargalo remanescente está concentrado nos quadrados densos. Em
   `N=10^7`, `block_words=4096`, eles representam quase todas as visitas:

```text
dense_square_visits=162768
sparse_square_visits=2138
```

## Próximo Gargalo Após Filtragem CRT

Depois de remover quadrados cobertos pelo CRT, a próxima hipótese testável é:

```text
para quadrados densos q^2 <= block_bits,
usar máscaras periódicas por resíduo/classe do bloco;

para quadrados esparsos q^2 > block_bits,
manter agenda direta, pois há poucos múltiplos por bloco.
```

Critério de sucesso:

```text
pi(N) correto;
dense_square_visits menor que 162768 em N=10^7, block_words=4096;
sparse_square_visits preservado ou menor;
sem emitir lista final de primos.
```

## Resultado Quadrados Densos por Classes de Co-fator

Arquivo:

```text
validacoes/validar_atkin_crt_quadrados_densos_classes_v1.py
```

A hipótese testada foi:

```text
n = q^2 * m
gcd(q, W) = 1

se n sobrevive ao filtro CRT modulo W,
então m também precisa estar em classe reduzida modulo W.
```

Assim, para quadrados densos `q^2 <= block_bits`, o clear deixa de visitar
todo múltiplo `q^2*m` e visita apenas:

```text
gcd(m, W) = 1
```

Os quadrados esparsos continuam usando agenda direta, porque já produzem
poucos múltiplos por bloco.

Com `max_prime=13`, o domínio de filtro é:

```text
W = 60060
phi(W) = 11520
phi(W)/W = 0.191808
```

Resultados principais:

```text
N=10^6, block_words=4096:
  pi(N)=78498
  filtered_square_visits_baseline=16348
  dense_direct_visits_estimate=16239
  dense_class_visits=3096
  sparse_direct_visits=109
  total_square_visits=3205
  saved_total_visits=13143
  ratio_saved_total_visits=0.803952
  cleared_square_bits=2573

N=10^7, block_words=4096:
  pi(N)=664579
  filtered_square_visits_baseline=164906
  dense_direct_visits_estimate=162768
  dense_class_visits=31262
  sparse_direct_visits=2138
  total_square_visits=33400
  saved_total_visits=131506
  ratio_saved_total_visits=0.797460
  cleared_square_bits=20819
  final_popcount_sum=664573
  base_prime_count=6

N=10^7, block_words=16384:
  pi(N)=664579
  filtered_square_visits_baseline=164906
  dense_direct_visits_estimate=164155
  dense_class_visits=31445
  sparse_direct_visits=751
  total_square_visits=32196
  saved_total_visits=132710
  ratio_saved_total_visits=0.804762
  cleared_square_bits=20819
```

Interpretação:

1. A corretude foi preservada em `10^5`, `10^6` e `10^7`.
2. A filtragem por cobertura CRT já havia reduzido:

```text
910802 -> 164906 visits
```

3. A filtragem por classes reduzidas do co-fator reduziu mais:

```text
164906 -> 33400 visits  (block_words=4096)
164906 -> 32196 visits  (block_words=16384)
```

4. O número de bits efetivamente limpos permaneceu:

```text
cleared_square_bits=20819
```

Isso indica que os visits removidos eram múltiplos impossíveis pelas classes
CRT já impostas.

## Leitura Assintótica Parcial

Para quadrados densos `q^2 <= block_bits`, a fração visitada passa a seguir:

```text
phi(W) / W
```

No caso `W=60060`, isso é cerca de `19.18%`, coerente com a redução observada
de cerca de `80%` nos densos.

Este é um ganho de trabalho estrutural dentro do clear de quadrados, mas ainda
não deve ser promovido acima de R1 porque:

```text
1. o teste ainda usa lista plana de resíduos reduzidos de W;
2. W maior exigirá roda/gaps fatorada, não tabela de tamanho W;
3. a validação foi feita até 10^7, não em escala comparável ao primesieve;
4. a etapa de geração de toggles ainda domina em número absoluto.
```

## Próximo Teste

Substituir:

```text
lista plana de residuos reduzidos modulo W
```

por:

```text
roda de gaps fatorada do dominio primorial
```

Critério de sucesso:

```text
mesma contagem pi(N);
mesmos total_square_visits;
menor custo de memória para representar classes de m;
sem materializar tabela proporcional a W quando W crescer.
```

## Resultado Roda Fatorada para Classes de Co-fator

Arquivo:

```text
validacoes/validar_atkin_crt_quadrados_roda_fatorada_v1.py
```

A versão anterior materializava:

```text
residuos reduzidos modulo W
```

Para `W=60060`, isso são:

```text
phi(W)=11520
```

A nova validação substitui essa lista por:

```text
roda semente pequena: 2 * 3 * 5 = 30
filtros locais restantes: 7, 11, 13, ...
```

Ou seja, a sequência de co-fatores `m` ainda satisfaz:

```text
gcd(m,W)=1
```

mas a representação não cresce como `phi(W)`.

Resultados com `max_prime=13`, `W=60060`:

```text
N=10^7, block_words=4096:
  pi(N)=664579
  flat_residue_storage_units=11520
  seed_wheel_modulus=30
  seed_wheel_residue_count=8
  seed_wheel_gap_count=8
  local_filter_count=3
  factorized_storage_units=19
  memory_reduction_ratio=0.998351
  dense_factorized_visits=31262
  sparse_direct_visits=2138
  total_square_visits=33400
  expected_total_square_visits_from_flat=33400
  visits_match_flat_reference=true
  cleared_square_bits=20819
```

Controle de escalabilidade com `max_prime=17`, `W=1021020`:

```text
N=10^6, block_words=4096:
  pi(N)=78498
  flat_residue_storage_units=184320
  seed_wheel_modulus=30
  seed_wheel_residue_count=8
  seed_wheel_gap_count=8
  local_filter_count=4
  factorized_storage_units=20
  memory_reduction_ratio=0.999891
  total_square_visits=2395
  expected_total_square_visits_from_flat=2395
  visits_match_flat_reference=true
  cleared_square_bits=2045
```

Interpretação:

1. A contagem `pi(N)` foi preservada.
2. O número de visitas bateu a referência plana de classes reduzidas.
3. A representação deixou de materializar `phi(W)` resíduos.
4. Para `W=1021020`, a representação plana exigiria `184320` unidades contra
   `20` na roda fatorada testada.

Limitação:

```text
a roda fatorada atual usa checagens locais nos fatores restantes;
isso reduz memoria, mas pode aumentar checagens intermediarias.
```

No caso `N=10^7`, `max_prime=13`, foram medidos:

```text
seed_candidate_checks=43443
rejected_by_local_filters=12181
```

Logo, a próxima melhoria não é reintroduzir tabela plana. É transformar os
filtros locais restantes em composição de gaps ou em blocos pequenos
cacheáveis, preservando armazenamento sublinear em `phi(W)`.

## Próximo Teste após Roda Fatorada

Testar uma roda hierárquica:

```text
nivel 1: gaps de 30;
nivel 2: composição com 7;
nivel 3: composição com 11;
nivel 4: composição com 13;
```

Critério de sucesso:

```text
mesma contagem pi(N);
mesmos total_square_visits;
menos seed_candidate_checks que a roda semente + filtros;
armazenamento ainda muito menor que phi(W).
```

## Resultado Roda Hierarquica de Gaps

Arquivo:

```text
validacoes/validar_atkin_crt_roda_hierarquica_v1.py
```

A validação compara rodas semente crescentes:

```text
30 -> 210 -> 2310 -> 30030 -> ...
```

mantendo filtros locais apenas para os fatores ainda não absorvidos pela roda.
O objetivo não é mudar `total_square_visits`, mas reduzir candidatos
intermediários rejeitados sem cair na roda completa proporcional a `phi(W)`.

Resultados com `max_prime=13`, `N=10^7`, `block_words=4096`:

```text
seed_limit=5:
  seed_wheel_modulus=30
  factorized_storage_units=19
  seed_candidate_checks=43443
  rejected_by_local_filters=12181
  total_square_visits=33400

seed_limit=7:
  seed_wheel_modulus=210
  factorized_storage_units=98
  seed_candidate_checks=37231
  rejected_by_local_filters=5969
  total_square_visits=33400

seed_limit=11:
  seed_wheel_modulus=2310
  factorized_storage_units=961
  seed_candidate_checks=33851
  rejected_by_local_filters=2589
  total_square_visits=33400

seed_limit=13:
  seed_wheel_modulus=30030
  factorized_storage_units=11520
  seed_candidate_checks=31262
  rejected_by_local_filters=0
  total_square_visits=33400
  full_flat_equivalent=true
```

Melhor ponto sub-plano observado:

```text
seed_limit=11
seed_wheel_modulus=2310
factorized_storage_units=961
seed_candidate_checks=33851
rejected_by_local_filters=2589
visits_match_flat_reference=true
pi(N)=664579
```

Controle com domínio maior, `max_prime=17`, `N=10^6`:

```text
seed_limit=5:
  storage=20
  checks=3553
  rejected=1267

seed_limit=7:
  storage=99
  checks=3033
  rejected=747

seed_limit=11:
  storage=962
  checks=2726
  rejected=440

seed_limit=13:
  storage=11521
  checks=2480
  rejected=194
  full_flat_equivalent=false

seed_limit=17:
  storage=184320
  checks=2286
  rejected=0
  full_flat_equivalent=true
```

Melhor ponto sub-plano observado para `max_prime=17`:

```text
seed_limit=13
seed_wheel_modulus=30030
factorized_storage_units=11521
flat_residue_storage_units=184320
memory_reduction_ratio=0.937495
visits_match_flat_reference=true
pi(N)=78498
```

Interpretação:

1. A roda hierárquica preservou `pi(N)` e `total_square_visits`.
2. Absorver mais fatores reduz `seed_candidate_checks`.
3. Existe um tradeoff real entre armazenamento da roda e rejeições locais.
4. A regra operacional passa a ser:

```text
usar a maior roda semente cujo armazenamento caiba no orçamento,
deixando os demais fatores como filtros locais.
```

Isso evita materializar a roda completa quando `phi(W)` cresce, mas permite
reduzir rejeições intermediárias quando houver orçamento de cache.

## Próximo Gargalo Global

Depois das reduções em quadrados, o custo principal volta a ser a aplicação
dos toggles:

```text
N=10^7, max_prime=13:
  total_toggle_ops=1794348
  total_square_visits=33400
```

A próxima frente deve aplicar a mesma lógica de classes/fatoração aos toggles:

```text
não enumerar todo par (x,y) sobrevivente quando a saída for contagem/bitmap;
agrupar toggles por classe de n, palavra ou bloco;
medir colisões/paridade sem emitir lista final.
```

## Resultado Toggles Agregados por Palavra

Arquivo:

```text
validacoes/validar_atkin_crt_toggles_por_palavra_v1.py
```

A validação separa duas quantidades:

```text
toggle_events_generated:
  eventos matemáticos (x,y) ainda enumerados;

toggle_word_xor_ops:
  escritas XOR efetivas no bitmap de palavras.
```

Em vez de:

```text
para cada evento:
    bitmap[word] ^= bit
```

o teste acumula a paridade dentro do bloco:

```text
word_masks[word] ^= bit

depois:
    bitmap[word] ^= word_masks[word]
```

Resultados:

```text
N=10^6, max_prime=13, block_words=4096:
  pi(N)=78498
  toggle_events_generated=179363
  toggle_word_xor_ops=15605
  toggle_word_reduction_ratio=0.912998
  zero_word_masks_after_parity=19
  square_visits=3205
  square_visits_match_reference=true

N=10^7, max_prime=13, block_words=4096:
  pi(N)=664579
  toggle_events_generated=1794348
  toggle_word_xor_ops=155595
  toggle_word_reduction_ratio=0.913286
  zero_word_masks_after_parity=652
  square_visits=33400
  square_visits_match_reference=true
  final_popcount_sum=664573
  base_prime_count=6
```

Interpretação:

1. A corretude foi preservada.
2. A aplicação no bitmap caiu cerca de `91.3%` em operações de XOR por
   palavra.
3. A paridade de colisões dentro da mesma palavra é preservada por XOR de
   máscaras.
4. O número de eventos matemáticos não caiu:

```text
toggle_events_generated=1794348
```

Portanto, este resultado reduz escrita/aplicação no bitmap, mas não resolve
o gargalo de enumeração dos pares `(x,y)`.

## Próximo Teste de Toggles

A próxima hipótese precisa atacar `toggle_events_generated`, não apenas
`toggle_word_xor_ops`.

Caminhos testáveis:

```text
1. pré-computar máscaras de y^2 por classe de palavra para blocos repetidos;
2. agrupar linhas x por mesmo padrão CRT e mesma janela de bloco;
3. usar popcount/paridade por palavra quando múltiplos y caem na mesma word;
4. medir se o custo vira número de palavras tocadas, e não número de pares.
```

Critério de sucesso:

```text
pi(N) correto;
toggle_events_generated ou equivalente operacional menor;
toggle_word_xor_ops preservado ou menor;
sem emitir lista final de primos;
comparação em 10^6 e 10^7.
```

## Resultado Potencial de Classes para Toggles

Arquivo:

```text
validacoes/validar_atkin_crt_potencial_toggles_classes_v1.py
```

A validação mediu se linhas `x` compartilham assinaturas suficientes para
cachear templates de toggle:

```text
assinatura = (forma, x mod active_W, y_mask CRT)
```

Resultados:

```text
N=10^6:
  row_count=2498
  row_signature_count=2429
  row_signature_reuse_ratio=0.027622
  row_block_active_count=3432
  row_block_signature_count=3432
  row_block_reuse_ratio=0.000000
  events_in_repeated_row_signatures=12596
  ratio_events_in_repeated_row_signatures=0.070226

N=10^7:
  row_count=7903
  row_signature_count=6927
  row_signature_reuse_ratio=0.123497
  row_block_active_count=79256
  row_block_signature_count=78720
  row_block_reuse_ratio=0.006763
  events_in_repeated_row_signatures=570808
  ratio_events_in_repeated_row_signatures=0.318114
```

Interpretação:

1. Existe alguma repetição por assinatura de linha em `10^7`, mas a repetição
   por linha-bloco é muito baixa:

```text
row_block_reuse_ratio=0.006763
```

2. Isso enfraquece a hipótese de cache simples por linha `x`.
3. Agrupar apenas por `(forma, x mod W, y_mask)` não parece suficiente para
   reduzir `toggle_events_generated` de forma robusta.

## Resultado Intervalos de Palavra para Toggles

Arquivo:

```text
validacoes/validar_atkin_crt_toggles_intervalos_palavra_v1.py
```

A hipótese testada foi varrer palavras alvo de `n` por linha e bloco:

```text
para cada linha x ativa:
    para cada palavra de n que intersecta a linha:
        calcular faixa de y que cai na palavra
        montar máscara da palavra
```

Resultados:

```text
N=10^6:
  pi(N)=78498
  baseline_toggle_events=179363
  word_interval_checks=9275035
  nonempty_word_intervals=178354
  exact_y_visits_for_mask_build=179363
  final_word_xor_ops=15605
  interval_check_ratio=51.710972
  nonempty_interval_ratio=0.994375
  square_visits=3205
  square_visits_match_reference=true

N=10^7:
  pi(N)=664579
  baseline_toggle_events=1794348
  word_interval_checks=276816042
  nonempty_word_intervals=1791131
  exact_y_visits_for_mask_build=1794348
  final_word_xor_ops=155595
  interval_check_ratio=154.271101
  nonempty_interval_ratio=0.998207
  square_visits=33400
  square_visits_match_reference=true
```

Interpretação:

1. A corretude foi preservada.
2. O caminho ingênuo por intervalo de palavra é pior que enumerar eventos:

```text
word_interval_checks = 51.7x baseline_toggle_events  em 10^6
word_interval_checks = 154.3x baseline_toggle_events em 10^7
```

3. O número de intervalos não vazios é quase igual ao número de eventos:

```text
nonempty_interval_ratio=0.994375
```

4. Logo, `y^2` espalha os candidatos pelas palavras de forma pouco compacta
   nessa representação. Uma varredura palavra-a-palavra não reduz a geração
   de eventos.

## Pivotagem dos Toggles

Abandonar, por enquanto:

```text
cache simples por assinatura de linha;
varredura ingênua de intervalos de palavra.
```

Novo caminho recomendado:

```text
trabalhar diretamente no domínio residual de n mod W/64,
calculando a paridade de representações por classe,
antes de expandir para posições concretas do bloco.
```

Teste mínimo:

```text
para cada bloco e forma:
    contar/paritizar representações por classe n mod M;
    comparar contra bitmap por palavra;
    medir se classes tocadas << eventos (x,y).
```

Critério de morte:

```text
se classes de n mod M também forem quase tão numerosas quanto eventos,
o caminho de compressão de toggles por classe deve ser abandonado.
```

## Resultado Toggles por Residuo n mod M

Arquivo:

```text
validacoes/validar_atkin_crt_toggles_residuo_n_v1.py
```

A validação mede a paridade dos eventos por classe:

```text
classe = n mod M
```

Foram comparados módulos pequenos, intermediários e o controle exato:

```text
M = block_bits = 262144
```

Quando `M=block_bits`, a classe é exatamente o offset dentro do bloco
segmentado. Portanto, não há perda posicional dentro do bloco.

Resultados principais em `N=10^7`, `max_prime=13`:

```text
toggle_events_generated=1794348

M=64:
  touched_residue_classes=1248
  odd_residue_classes_after_parity=614
  touched_ratio_over_events=0.000696
  exact_within_block=false

M=420:
  touched_residue_classes=3744
  odd_residue_classes_after_parity=1874
  touched_ratio_over_events=0.002087
  exact_within_block=false

M=2310:
  touched_residue_classes=18720
  odd_residue_classes_after_parity=9466
  touched_ratio_over_events=0.010433
  exact_within_block=false

M=60060:
  touched_residue_classes=435331
  odd_residue_classes_after_parity=220692
  touched_ratio_over_events=0.242612
  odd_ratio_over_events=0.122993
  exact_within_block=false

M=262144:
  touched_residue_classes=1172204
  odd_residue_classes_after_parity=685392
  touched_ratio_over_events=0.653276
  odd_ratio_over_events=0.381973
  exact_within_block=true
```

Interpretação:

1. Classes pequenas comprimem muito, mas perdem posição concreta.
2. `M=60060` ainda comprime os eventos para cerca de `24.3%` das classes
   tocadas e `12.3%` das classes ímpares, mas não basta para reconstruir o
   bitmap sem expansão posicional.
3. `M=block_bits` é exato e mostra o limite real da paridade antes dos
   quadrados:

```text
1794348 eventos -> 685392 bits ímpares após paridade
```

4. Isso coincide com a leitura anterior do bitmap global antes do clear de
   quadrados: o gargalo matemático não é só escrever menos, é gerar/paritizar
   representações até chegar aos offsets ímpares.

## Próxima Hipótese de Toggles

O próximo teste deve usar duas coordenadas:

```text
n mod M_residual
offset dentro do bloco ou superbloco
```

Em vez de comprimir apenas para `n mod M`, testar:

```text
classe residual + progressão de offsets
```

Critério de sucesso:

```text
preservar os 685392 bits ímpares em N=10^7;
reduzir operações abaixo de 1794348 eventos;
não cair para armazenamento equivalente ao bloco inteiro;
manter compatibilidade com clear de quadrados já otimizado.
```

## Resultado Hibrido n mod M + Lane

Arquivo:

```text
validacoes/validar_atkin_crt_toggles_hibrido_residuo_lane_v1.py
```

A representação testada foi:

```text
residue = n mod M
base_offset = (residue - block_low) mod M
lane = (offset - base_offset) / M
```

Dentro de um bloco, `(residue, lane)` identifica exatamente a posição de `n`.
Logo, a estrutura preserva o bitmap, mas usa como chave primária a classe
residual e uma máscara pequena de lanes.

Resultados com `M=60060`, `N=10^7`:

```text
pi(N)=664579
toggle_events_generated=1794348
touched_residue_classes=435331
nonzero_class_masks_after_parity=376848
odd_position_bits_after_parity=685392
class_mask_ratio_over_events=0.210019
odd_position_ratio_over_events=0.381973
max_lanes_per_class=5
square_visits=33400
square_visits_match_reference=true
cleared_square_bits=20819
final_popcount_sum=664573
base_prime_count=6
```

Controle em `N=10^6`:

```text
M=2310:
  max_lanes_per_class=114
  nonzero_class_masks_after_parity=1920
  odd_position_bits_after_parity=81065
  class_mask_ratio_over_events=0.010705
  pi(N)=78498

M=60060:
  max_lanes_per_class=5
  nonzero_class_masks_after_parity=41160
  odd_position_bits_after_parity=81065
  class_mask_ratio_over_events=0.229479
  pi(N)=78498
```

Interpretação:

1. A representação híbrida preservou a contagem final, inclusive o clear de
   quadrados otimizado.
2. `M=60060` troca `1794348` eventos por `376848` máscaras residuais não
   nulas em `10^7`, com até `5` lanes por classe.
3. `M=2310` usa muito menos classes, mas máscaras maiores (`114` lanes em
   `10^6`). Isso define um tradeoff:

```text
M menor  -> menos classes, máscaras maiores;
M maior  -> mais classes, máscaras pequenas/cacheáveis.
```

4. O teste ainda enumera `(x,y)` para montar as máscaras. Portanto, o avanço
   é de representação/paridade exata, não ainda de geração assintótica dos
   eventos.

## Próximo Teste Hibrido

Usar a estrutura `(residue, lane_mask)` como alvo e tentar gerar `lane_mask`
por classe diretamente:

```text
para uma forma F e classe residual r:
    resolver F(x,y) == r mod M
    acumular lanes válidas por bloco
```

Critério de sucesso:

```text
pi(N) correto;
nonzero_class_masks_after_parity preservado;
toggle_events_generated substituído por número de classes/resíduos processados;
operações menores que 1794348 em N=10^7;
sem materializar tabela W^2.
```

## Resultado Lane Mask Direto com Oraculo

Arquivo:

```text
validacoes/validar_atkin_crt_lane_mask_direto_oraculo_v1.py
```

A validação testou a reconstrução direta:

```text
dado (forma, x, residue, lane):
    reconstruir n
    resolver F(x,y)=n por raiz quadrada inteira
    verificar y no row_mask CRT
```

Foi usado um oráculo enumerativo apenas para descobrir as máscaras ímpares
`(forma,x,residue) -> lane_mask`. A reconstrução em si não reutiliza o `y`
enumerado.

Resultados com `M=60060`:

```text
N=10^6:
  pi(N)=78498
  oracle_toggle_events=179363
  oracle_lane_mask_keys=174593
  direct_lane_bit_checks=179363
  direct_valid_solutions=179363
  direct_check_ratio_over_events=1.000000

N=10^7:
  pi(N)=664579
  oracle_toggle_events=1794348
  oracle_lane_mask_keys=1764049
  direct_lane_bit_checks=1794348
  direct_valid_solutions=1794348
  direct_check_ratio_over_events=1.000000
```

Controle com `M=2310`, `N=10^6`:

```text
oracle_toggle_events=179363
oracle_lane_mask_keys=122774
direct_lane_bit_checks=179363
direct_check_ratio_over_events=1.000000
```

Interpretação:

1. A reconstrução direta por raiz quadrada é correta.
2. Porém, quando `x` entra na chave, a compressão útil desaparece:

```text
(forma,x,residue,lane) ~ evento individual
```

3. A compressão observada anteriormente em `n mod M` vinha de agregar
representações diferentes que colidem no mesmo alvo/resíduo. Para resolver
`F(x,y)=n`, reintroduzir `x` separa essas colisões e volta ao custo por
evento.

## Pivotagem dos Lane Masks

Abandonar:

```text
gerar lane_mask por (forma,x,residue) como caminho de redução de eventos.
```

Motivo:

```text
direct_lane_bit_checks / oracle_toggle_events = 1.0
```

Novo caminho recomendado:

```text
trabalhar por alvo n/offset e calcular a paridade das representações
sem enumerar cada representação separadamente.
```

Isso muda a pergunta de:

```text
quais y geram este n para um x?
```

para:

```text
qual é a paridade do número de representações Atkin deste n?
```

O próximo teste deve medir se verificar candidatos `n` por classe residual é
mais barato que gerar todos os eventos `(x,y)`.

## Resultado Paridade Atkin por Alvo n

Arquivo:

```text
validacoes/validar_atkin_paridade_por_alvo_n_v1.py
```

A validação calculou a paridade das representações diretamente por alvo `n`,
usando contagens de divisores por classe módulo `12`.

Para `n` coprimo a `6`:

```text
Forma 1: n = 4x^2 + y^2, n mod 12 em {1,5}
  parity = ((D_{1,5} - D_{7,11} - [n quadrado]) / 2) mod 2

Forma 2: n = 3x^2 + y^2, n mod 12 = 7
  parity = ((D_{1,7} - D_{5,11}) / 2) mod 2

Forma 3: n = 3x^2 - y^2, n mod 12 = 11
  parity = ((D_{5,7} - D_{1,11}) / 2) mod 2
```

onde `D_A` conta divisores de `n` nas classes residuais `A` módulo `12`.

Resultados:

```text
N=10^5, max_prime=13:
  pi(N)=9592
  baseline_toggle_events=17926
  candidate_n_checks=19180
  factorization_steps=29392
  divisor_dp_states=78527
  odd_targets_before_square_clear=9862
  square_clear_visits=1583
  final_popcount=9586
  total_model_ratio_over_events=7.090204

N=10^6, max_prime=13:
  pi(N)=78498
  baseline_toggle_events=179363
  candidate_n_checks=191807
  factorization_steps=323561
  divisor_dp_states=917666
  odd_targets_before_square_clear=81065
  square_clear_visits=16348
  final_popcount=78492
  total_model_ratio_over_events=7.989574

N=10^6, max_prime=17:
  pi(N)=78498
  baseline_toggle_events=168524
  candidate_n_checks=180523
  factorization_steps=296093
  divisor_dp_states=817219
  odd_targets_before_square_clear=80536
  square_clear_visits=12888
  final_popcount=78491
  total_model_ratio_over_events=7.677452
```

Interpretação:

1. A fórmula por alvo `n` preserva a contagem final.
2. Ela calcula a paridade sem reconstruir representações `(x,y)`.
3. Porém, neste formato, o custo de fatoração/DP por divisor é pior que a
   geração Atkin/CRT de eventos:

```text
total_model_ratio_over_events ~= 8x em 10^6
```

4. Além disso, usar SPF/fatoração como base desloca o problema para uma
   estrutura equivalente a um crivo/fatoração prévia, o que não sustenta uma
   alegação de ganho assintótico sobre `primesieve`.

## Pivotagem da Paridade por Alvo

Manter:

```text
as fórmulas de paridade por divisor como ferramenta de verificação.
```

Não seguir, neste formato:

```text
SPF + fatoração por candidato n
```

como algoritmo de geração principal.

Próximo caminho testável:

```text
calcular essas funções de divisor por recorrência/sieve multiplicativo
diretamente em classes residuais, sem fatorar cada candidato separadamente,
e comparar contra o custo Atkin/CRT.
```

Critério de sucesso:

```text
pi(N) correto;
odd_targets_before_square_clear igual ao Atkin/CRT;
modelo de operações abaixo de baseline_toggle_events;
sem depender de SPF completo como oráculo de fatoração.
```

## Resultado Sieve Multiplicativo de Paridade

Arquivo:

```text
validacoes/validar_atkin_paridade_sieve_multiplicativo_v1.py
```

A validação substituiu fatoração por candidato por recorrência multiplicativa
para todos os `n`:

```text
n = core * p^e
F(n) = F(core) * (1 + chi(p) + ... + chi(p)^e)
```

Foram calculadas três funções:

```text
F4(n)   = sum chi_4(d)
F12a(n) = D_{1,7} - D_{5,11}
F12b(n) = D_{1,11} - D_{5,7}
```

Para a forma 3, a paridade usa `-F12b(n)/2`, pois a expressão necessária é:

```text
D_{5,7} - D_{1,11}
```

Resultados:

```text
N=10^5, max_prime=13:
  pi(N)=9592
  baseline_toggle_events=17926
  spf_mark_writes=90407
  multiplicative_recurrence_items=99999
  character_term_ops=299997
  candidate_n_checks=19180
  odd_targets_before_square_clear=9862
  total_model_ratio_over_events=28.427033

N=10^6, max_prime=13:
  pi(N)=78498
  baseline_toggle_events=179363
  spf_mark_writes=921501
  multiplicative_recurrence_items=999999
  character_term_ops=2999997
  candidate_n_checks=191807
  odd_targets_before_square_clear=81065
  total_model_ratio_over_events=28.508132

N=10^6, max_prime=17:
  pi(N)=78498
  baseline_toggle_events=168524
  spf_mark_writes=921501
  multiplicative_recurrence_items=999999
  character_term_ops=2999997
  candidate_n_checks=180523
  odd_targets_before_square_clear=80536
  total_model_ratio_over_events=30.274738
```

Interpretação:

1. A recorrência multiplicativa preserva corretude.
2. Ela remove a fatoração por candidato.
3. Porém, calcular as funções para todo `n <= N` é caro demais no modelo de
   operações:

```text
~28x a ~30x baseline_toggle_events
```

4. Aumentar `max_prime` reduz candidatos, mas não reduz o custo denso da
   recorrência para todos os `n`.

## Pivotagem do Sieve Multiplicativo Denso

Não seguir:

```text
calcular F4, F12a, F12b para todo n <= N em arrays densos.
```

Manter como verificador:

```text
as recorrências multiplicativas das funções de divisor.
```

Próximo caminho:

```text
calcular as funções apenas no domínio reduzido/candidato,
ou segmentar por roda primorial para evitar trabalho em n que o CRT já remove.
```

Critério de sucesso:

```text
pi(N) correto;
odd_targets_before_square_clear preservado;
recurrence_items proporcional aos candidatos, não a N;
total_model_ratio_over_events < 1.
```

## Resultado Sieve Residual de Divisores

Arquivo:

```text
validacoes/validar_atkin_paridade_sieve_residual_v1.py
```

A validação seguinte testou exatamente a rota residual: não fatorar cada
candidato e não calcular as funções para todos os inteiros. Em vez disso, ela
enumera pares reduzidos do domínio primorial:

```text
n = d * m
gcd(d, W) = gcd(m, W) = 1
```

Para cada divisor reduzido `d`, acumula diretamente os caracteres por resíduo:

```text
chi_4(d), chi_12a(d), chi_12b(d)
```

Resultados corrigidos:

```text
N=10^5, max_prime=13:
  pi(N)=9592
  reduced_value_count=19181
  baseline_toggle_events=17926
  residual_divisor_pair_visits=60735
  character_term_ops=182205
  candidate_n_checks=19180
  odd_targets_before_square_clear=9862
  total_model_ratio_over_events=14.622336

N=10^6, max_prime=13:
  pi(N)=78498
  reduced_value_count=191808
  baseline_toggle_events=179363
  residual_divisor_pair_visits=692228
  character_term_ops=2076684
  candidate_n_checks=191807
  odd_targets_before_square_clear=81065
  total_model_ratio_over_events=16.506855

N=10^6, max_prime=17:
  pi(N)=78498
  reduced_value_count=180524
  baseline_toggle_events=168524
  residual_divisor_pair_visits=624761
  character_term_ops=1874283
  candidate_n_checks=180523
  odd_targets_before_square_clear=80536
  total_model_ratio_over_events=15.900210
```

Interpretação:

1. A rota residual preserva corretude.
2. Ela elimina fatoração por candidato.
3. Ela reduz o custo contra o sieve multiplicativo denso.
4. Porém, ainda enumera pares divisor-cofator demais:

```text
residual_divisor_pair_visits ~= 3.7x a 3.9x baseline_toggle_events em 10^6
```

Com três caracteres acumulados, o modelo total fica cerca de `16x` acima da
enumeração Atkin/CRT já existente.

## Pivotagem do Sieve Residual de Divisores

Não seguir como gerador principal:

```text
enumerar todos os pares residuais d*m <= N.
```

Manter:

```text
as funções de divisor por alvo como verificador independente;
o resultado de que a paridade por alvo pode ser calculada sem fatorar.
```

Novo caminho recomendado:

```text
buscar uma forma de somar os divisores por blocos/classes em agregado,
sem visitar cada par divisor-cofator e sem visitar cada representação Atkin.
```

Critério de sucesso futuro:

```text
pi(N) correto;
odd_targets_before_square_clear preservado;
visitas agregadas por classe < baseline_toggle_events;
sem SPF completo e sem enumeracao d*m completa.
```

## Resultado Transformada de Caracteres CRT

Arquivo:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_caracteres_crt_v1.py
```

A validação testou a rota espectral em escala pequena. O alvo foi verificar a
identidade exata:

```text
S_chi(r) = sum_{d*m <= N, d*m = r mod M} chi(d)
```

para as três funções usadas na paridade Atkin:

```text
F4, F12a, F12b
```

Foram comparados dois caminhos:

```text
1. Enumeracao direta de todos os pares reduzidos d*m.
2. Agregacao por bandas q = floor(N/d), convolucao no grupo (Z/MZ)* e
   transformada de caracteres CRT.
```

Resultados:

```text
N=1000, M=60:
  max_abs_diff=0
  direct_pair_visits=733
  spectral_d_items=266
  quotient_bands=30
  aggregate_ratio_over_pairs=65.847203

N=1000, M=420:
  max_abs_diff=0
  direct_pair_visits=574
  spectral_d_items=228
  quotient_bands=28
  aggregate_ratio_over_pairs=2716.494774

N=10000, M=60:
  max_abs_diff=0
  direct_pair_visits=9000
  spectral_d_items=2666
  quotient_bands=99
  aggregate_ratio_over_pairs=17.896222

N=10000, M=420:
  max_abs_diff=0
  direct_pair_visits=6944
  spectral_d_items=2285
  quotient_bands=90
  aggregate_ratio_over_pairs=721.988047

N=100000, M=60:
  max_abs_diff=0
  direct_pair_visits=106350
  spectral_d_items=26666
  quotient_bands=317
  aggregate_ratio_over_pairs=5.019897
```

Interpretação:

1. A identidade espectral existe.
2. A transformada de caracteres reconstrói exatamente as somas por classe
   residual.
3. Isso confirma que a convolução divisor-cofator pode ser movida para o
   domínio de caracteres CRT.
4. A implementação densa por todos os caracteres ainda é cara.
5. O resultado ainda agrega por classe `n mod M`; ele não preserva a lane nem
   produz o bitmap final.

## Pivotagem da Transformada CRT Densa

Não seguir como gerador principal:

```text
transformada completa sobre todos os caracteres de (Z/MZ)* para cada banda.
```

Manter:

```text
a identidade de convolucao por caracteres como ferramenta matematica.
```

Novo caminho recomendado:

```text
usar transformada esparsa/parcial, ou levar a transformada para a estrutura
(residuo, lane) por bloco, para preservar posicao antes da expansao final.
```

Critério de sucesso futuro:

```text
max_abs_diff = 0 contra enumeracao direta;
preservar lane/offset do bloco;
operações agregadas < direct_pair_visits e, depois, < baseline_toggle_events.
```

## Resultado Transformada Produto/FFT CRT

Arquivo:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_caracteres_fft_crt_v1.py
```

A validação seguinte atacou o gargalo artificial da transformada densa. Em vez
de aplicar uma matriz completa `phi(M) x phi(M)` por banda, o grupo foi escrito
como produto de cíclicos:

```text
(Z/MZ)* ~= C_2 x C_2 x C_4 x C_6 x ...
```

e a transformada foi calculada por DFTs pequenas em cada eixo. O custo por
convolução caiu de:

```text
O(phi(M)^2)
```

para o modelo:

```text
O(phi(M) * sum(ordens locais)).
```

Resultados:

```text
N=10000, M=60:
  max_abs_diff=0
  direct_pair_visits=9000
  dense_ops_per_convolution=528
  fft_ops_per_convolution=400
  fft_speedup_model=1.320000
  fft_ratio_over_pairs=13.672222

N=10000, M=420:
  max_abs_diff=0
  direct_pair_visits=6944
  dense_ops_per_convolution=18528
  fft_ops_per_convolution=4128
  fft_speedup_model=4.488372
  fft_ratio_over_pairs=162.080213

N=10000, M=4620:
  max_abs_diff=0
  direct_pair_visits=5939
  dense_ops_per_convolution=1844160
  fft_ops_per_convolution=70080
  fft_speedup_model=26.315068
  fft_ratio_over_pairs=3058.642364
```

Interpretação:

1. A transformada produto preserva a identidade.
2. Ela remove o gargalo `phi(M)^2` da implementação densa.
3. O ganho contra a densa cresce com o domínio primorial.
4. Mesmo assim, a rota ainda não é competitiva contra pares `d*m`, porque faz
   convoluções completas para muitas bandas `q=floor(N/d)`.

## Pivotagem da FFT CRT Completa por Banda

Não seguir como gerador principal:

```text
uma convolucao completa por banda q=floor(N/d) e por funcao F4/F12a/F12b.
```

Manter:

```text
a fatoracao do grupo CRT como caminho correto para qualquer transformada
futura.
```

Novo caminho recomendado:

```text
comprimir bandas q, reutilizar espectros de count_vector_upto(q), ou levar a
estrutura para blocos/lane para que cada transformada gere bits concretos do
segmento.
```

Critério de sucesso futuro:

```text
max_abs_diff=0;
fft_ratio_over_pairs < 1;
depois, custo total < baseline_toggle_events.
```

## Resultado Bandas Híbridas com Reuso de Espectro

Arquivo:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_caracteres_bandas_hibridas_v1.py
```

A validação seguinte atacou o custo de fazer três convoluções completas por
banda. Foram testadas duas melhorias:

```text
1. Reusar o espectro de count_vector_upto(q) para F4, F12a e F12b.
2. Escolher por banda entre:
   - enumeracao direta d*m;
   - FFT CRT produto.
```

O teste preserva exatidão contra a enumeração direta completa.

Resultados:

```text
N=10^4, M=60:
  max_abs_diff=0
  direct_pair_visits=9000
  reuse_speedup_model=1.271186
  hybrid_ops_model=6890
  hybrid_ratio_over_pairs=0.765556
  fft_bands_selected=2

N=10^5, M=60:
  max_abs_diff=0
  direct_pair_visits=106350
  hybrid_ops_model=56314
  hybrid_ratio_over_pairs=0.529516
  fft_bands_selected=12

N=10^6, M=60:
  max_abs_diff=0
  direct_pair_visits=1227336
  hybrid_ops_model=415126
  hybrid_ratio_over_pairs=0.338233
  fft_bands_selected=150

N=10^5, M=420:
  max_abs_diff=0
  direct_pair_visits=81524
  hybrid_ops_model=66631
  hybrid_ratio_over_pairs=0.817318
  fft_bands_selected=2

N=10^6, M=420:
  max_abs_diff=0
  direct_pair_visits=935626
  hybrid_ops_model=547384
  hybrid_ratio_over_pairs=0.585046
  fft_bands_selected=10

N=10^5, M=4620:
  max_abs_diff=0
  direct_pair_visits=69436
  hybrid_ops_model=69436
  hybrid_ratio_over_pairs=1.000000
  fft_bands_selected=0
```

Interpretação:

1. Reusar o espectro de `q` reduz a FFT por banda em cerca de `1.27x`.
2. A seleção híbrida por banda produz ganho real contra a enumeração `d*m`.
3. O ganho melhora com `N` em `M=60` e `M=420`.
4. Em `M=4620`, a FFT por banda ainda é cara demais; o seletor escolhe apenas
   enumeração direta.
5. O teste ainda agrega por classe residual; não preserva lane/posição.

## Pivotagem Parcial das Bandas

Manter:

```text
seletor hibrido por banda q;
reuso do espectro count_vector_upto(q);
FFT CRT produto como opcao para bandas densas.
```

Não tratar ainda como gerador:

```text
o resultado continua por classe n mod M, sem bitmap/lane final.
```

Próximo caminho recomendado:

```text
adaptar o hibrido para blocos, onde cada banda gere mascaras (residuo,lane)
ou comparar hybrid_ops_model contra baseline_toggle_events em um pipeline de
paridade final com square-clear.
```

Critério de sucesso futuro:

```text
pi(N) correto;
odd_targets_before_square_clear preservado;
hybrid_ops_model + aplicacao de lanes < baseline_toggle_events.
```

## Resultado Híbrido `(resíduo,lane)` por Bloco

Arquivo:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_caracteres_lane_bloco_v1.py
```

A validação levou a rota híbrida para posição concreta no bloco. O protótipo
usa blocos alinhados de tamanho:

```text
K = M_base * lane_factor
```

com o mesmo suporte primo do domínio. Assim, dentro de um bloco alinhado:

```text
n mod K  <=>  (n mod M_base, lane)
```

Resultados:

```text
N=10^5, M_base=60, lane_factor=5:
  pi(N)=9592
  odd_targets_before_square_clear=10493
  baseline_toggle_events=24465
  block_direct_pair_visits=106350
  hybrid_ops_model=106350
  hybrid_ratio_over_baseline_events=4.347026
  fft_bands_selected=0

N=10^5, M_base=420, lane_factor=5:
  pi(N)=9592
  odd_targets_before_square_clear=10144
  baseline_toggle_events=22192
  block_direct_pair_visits=81524
  hybrid_ops_model=81524
  hybrid_ratio_over_baseline_events=3.673576
  fft_bands_selected=0

N=10^6, M_base=60, lane_factor=5:
  pi(N)=78498
  odd_targets_before_square_clear=85624
  baseline_toggle_events=244932
  block_direct_pair_visits=1227336
  hybrid_ops_model=1227336
  hybrid_ratio_over_baseline_events=5.010925
  fft_bands_selected=0

N=10^6, M_base=420, lane_factor=5:
  pi(N)=78498
  odd_targets_before_square_clear=83039
  baseline_toggle_events=222183
  block_direct_pair_visits=935626
  hybrid_ops_model=935626
  hybrid_ratio_over_baseline_events=4.211060
  fft_bands_selected=0

Controle N=10^5, M_base=60, lane_factor=25:
  pi(N)=9592
  odd_targets_before_square_clear=10493
  hybrid_ratio_over_baseline_events=4.347026
  fft_bands_selected=0
```

Interpretação:

1. A rota `(resíduo,lane)` preserva posição e produz `pi(N)` correto.
2. O valor `odd_targets_before_square_clear` é coerente com o domínio
   escolhido.
3. Porém, ao preservar lane, as bandas ficam esparsas demais para a FFT ser
   selecionada.
4. O custo volta a ser a enumeração residual de pares `d*m`.
5. O custo fica cerca de `3.7x` a `5.0x` acima dos eventos Atkin/CRT nesses
   testes.

## Pivotagem do Híbrido com Lane

Manter:

```text
o truque K=M*lane_factor como validador de posicao;
a conclusão de que classe residual sozinha nao basta;
a corretude da paridade por alvo preservando lane.
```

Não seguir como gerador:

```text
blocos pequenos alinhados a K com enumeração residual de todos os pares d*m.
```

Novo caminho recomendado:

```text
não tentar FFT por lane diretamente. Preservar lane torna o problema esparso.
O próximo ataque deve ser uma divisão denso/esparso por tamanho de divisor:
  divisores pequenos: máscaras periódicas por bloco;
  divisores grandes: enumeração direta.
```

Critério de sucesso futuro:

```text
pi(N) correto;
odd_targets_before_square_clear preservado;
small-divisor masks + large-divisor direct < baseline_toggle_events.
```

## Resultado Divisores Densos/Esparsos

Arquivo:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_divisores_densos_esparsos_v1.py
```

A validação testou a hipótese:

```text
divisores pequenos  -> mascaras periodicas por palavra/bloco
divisores grandes   -> enumeracao direta d*m
```

O protótipo ainda enumera pares para validar corretude, mas o modelo de custo
conta divisores densos como palavras tocadas por máscara.

Resultados principais:

```text
N=10^5, max_prime=13:
  pi(N)=9592
  baseline_toggle_events=17926
  direct_pair_visits=60735
  best optimistic_ratio_over_events=3.457938
  best character_ratio_over_events=8.233906
  odd_targets_before_square_clear=9862

N=10^6, max_prime=13:
  pi(N)=78498
  baseline_toggle_events=179363
  direct_pair_visits=692228
  best optimistic_ratio_over_events=3.928503
  best character_ratio_over_events=9.646750
  candidate_n_checks=191807
  odd_targets_before_square_clear=81065

N=10^6, max_prime=5:
  pi(N)=78498
  baseline_toggle_events=244932
  direct_pair_visits=1227336
  best optimistic_ratio_over_events=4.895787
  best character_ratio_over_events=12.509901
  candidate_n_checks=266665

N=10^6, max_prime=7:
  pi(N)=78498
  baseline_toggle_events=222183
  direct_pair_visits=935626
  best optimistic_ratio_over_events=4.212717
  best character_ratio_over_events=10.580656
  candidate_n_checks=228570
```

Interpretação:

1. A corretude foi preservada.
2. Máscaras para divisores densos reduzem visitas locais, mas não o suficiente.
3. O custo de varrer candidatos por alvo passa a ser um limitante estrutural.
4. Em `N=10^6, max_prime=13`, apenas `candidate_n_checks=191807` já fica acima
   de `baseline_toggle_events=179363`.
5. Portanto, qualquer rota por alvo que faça um teste por candidato vivo já
   nasce pior que o backend Atkin/CRT atual.

## Pivotagem dos Divisores Densos/Esparsos

Não seguir:

```text
calcular somas por alvo e depois varrer cada candidato n para decidir paridade.
```

Manter:

```text
a ideia de mascaras periodicas, mas aplicada diretamente como bitsets finais.
```

Novo caminho recomendado:

```text
usar acumuladores bit-sliced mod 4 para F4, F12a e F12b, aplicando máscaras
periódicas e obtendo odd_targets_before_square_clear por popcount de palavras,
sem candidate_n_checks individual.
```

Critério de sucesso futuro:

```text
pi(N) correto;
odd_targets_before_square_clear preservado;
candidate_n_checks substituido por word_popcount_ops;
total_model_ops < baseline_toggle_events.
```

## Resultado Bit-Sliced + Popcount

Arquivo:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_bitsliced_popcount_v1.py
```

A validação testou a hipótese:

```text
F4, F12a, F12b modulo 4 podem ser armazenadas como dois bitsets cada;
a paridade Atkin pode ser extraida por operações word-level;
odd_targets_before_square_clear pode ser obtido por popcount, sem visitar cada candidato.
```

O protótipo ainda enumera `d*m` para alimentar os acumuladores. Portanto ele
isola apenas o gargalo `candidate_n_checks`.

Resultados principais:

```text
N=10^5, max_prime=13:
  pi(N)=9592
  baseline_toggle_events=17926
  residual_pair_visits=60735
  candidate_n_checks=0
  word_eval_ops=1563
  odd_targets_before_square_clear=9862
  total_model_ratio_over_events=3.475287

N=10^6, max_prime=13:
  pi(N)=78498
  baseline_toggle_events=179363
  residual_pair_visits=692228
  candidate_n_checks=0
  word_eval_ops=15625
  odd_targets_before_square_clear=81065
  total_model_ratio_over_events=3.946483

N=10^6, max_prime=5:
  pi(N)=78498
  baseline_toggle_events=244932
  residual_pair_visits=1227336
  candidate_n_checks=0
  word_eval_ops=15625
  odd_targets_before_square_clear=85624
  total_model_ratio_over_events=5.074719

N=10^6, max_prime=7:
  pi(N)=78498
  baseline_toggle_events=222183
  residual_pair_visits=935626
  candidate_n_checks=0
  word_eval_ops=15625
  odd_targets_before_square_clear=83039
  total_model_ratio_over_events=4.281385
```

Interpretação:

1. A identidade bit-sliced preserva `pi(N)` e `odd_targets_before_square_clear`.
2. O custo de decisão por palavra é pequeno: em `N=10^6`, `word_eval_ops=15625`,
   cerca de `0.087x` do baseline em `max_prime=13`.
3. O gargalo migrou completamente para `residual_pair_visits`.
4. Portanto, remover `candidate_n_checks` é necessário, mas insuficiente.
5. A próxima hipótese precisa reduzir a alimentação dos acumuladores, não a
   leitura final deles.

## Pivotagem Bit-Sliced

Manter:

```text
acumuladores mod 4 como (lo, hi);
extração de paridade por palavra;
contagem final por popcount;
tratamento de quadrados em F4 como correção bitwise local.
```

Não seguir sozinho:

```text
alimentar os acumuladores com um update pontual para cada par residual d*m.
```

Novo caminho recomendado:

```text
combinar bit-sliced mod 4 com add_mask por palavra:
  divisores densos aplicam máscaras periódicas diretamente nos acumuladores;
  divisores esparsos continuam por update pontual;
  a etapa final permanece popcount por palavra.
```

Critério de sucesso futuro:

```text
pi(N) correto;
odd_targets_before_square_clear preservado;
candidate_n_checks=0;
dense_mask_word_ops + sparse_pair_visits + word_eval_ops < baseline_toggle_events.
```

## Resultado Bit-Sliced + Add Mask Denso/Esparso

Arquivo:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_bitsliced_dense_mask_v1.py
```

A validação combinou:

```text
acumuladores mod 4 bit-sliced;
divisores densos por add_mask em palavras;
divisores esparsos por update pontual;
extração final por popcount.
```

Resultados principais:

```text
N=10^5, max_prime=13:
  pi(N)=9592
  baseline_toggle_events=17926
  direct_pair_visits=60735
  candidate_n_checks=0
  word_eval_ops=1563
  best optimistic_ratio_over_events=2.475176
  best character_ratio_over_events=7.251144
  odd_targets_before_square_clear=9862

N=10^6, max_prime=13:
  pi(N)=78498
  baseline_toggle_events=179363
  direct_pair_visits=692228
  candidate_n_checks=0
  word_eval_ops=15625
  best optimistic_ratio_over_events=2.946238
  best character_ratio_over_events=8.664485
  odd_targets_before_square_clear=81065

Controle N=10^6, max_prime=5, dense_threshold=32:
  pi(N)=78498
  baseline_toggle_events=244932
  dense_mask_word_ops=113763
  sparse_pair_visits=818707
  optimistic_ratio_over_events=3.870850
  odd_targets_before_square_clear=85624

Controle N=10^6, max_prime=7, dense_threshold=32:
  pi(N)=78498
  baseline_toggle_events=222183
  dense_mask_word_ops=89399
  sparse_pair_visits=618025
  optimistic_ratio_over_events=3.254295
  odd_targets_before_square_clear=83039
```

Interpretação:

1. A corretude foi preservada em todos os casos.
2. A rota melhora o bit-sliced pontual: em `N=10^6, max_prime=13`, cai de
   `3.946x` para `2.946x` no modelo otimista.
3. Ainda não há competitividade: mesmo ignorando o fator `3` dos caracteres,
   o melhor caso fica quase `3x` acima do baseline.
4. O plateau dos thresholds mostra que, depois dos divisores muito pequenos,
   `dense_mask_word_ops` cresce quase na mesma medida em que
   `sparse_pair_visits` cai. A máscara por divisor não compacta o suficiente.
5. Portanto, a granularidade "um divisor d por máscara" ainda é fina demais.

## Pivotagem Add Mask

Manter:

```text
bit-sliced mod 4;
popcount final;
separação denso/esparso como instrumento de diagnóstico.
```

Não seguir como rota principal:

```text
uma máscara por divisor d, mesmo aplicada word-level.
```

Novo caminho recomendado:

```text
agrupar divisores por classe CRT/caractere e progressão comum antes de formar
máscaras. O objetivo deixa de ser "aplicar cada d mais rápido" e passa a ser
"aplicar muitas contribuições de d como uma única família periódica".
```

Critério de sucesso futuro:

```text
pi(N) correto;
odd_targets_before_square_clear preservado;
candidate_n_checks=0;
classes_de_divisores_aplicadas << numero_de_divisores;
modelo otimista < baseline_toggle_events em N=10^6.
```

## Resultado Agrupamento por Banda e Caracteres

Arquivo:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_agrupamento_bandas_caracteres_v1.py
```

A validação agrupou divisores por:

```text
q = floor(N/d);
(chi4(d), chi12a(d), chi12b(d)).
```

Dentro de cada grupo, o protótipo construiu uma máscara temporária mod 4 e
aplicou a contribuição agregada aos acumuladores globais. A construção ainda
enumerou pares; o modelo mede apenas o payload pós-agregação.

Resultados:

```text
N=10^5, max_prime=13:
  pi(N)=9592
  baseline_toggle_events=17926
  direct_pair_visits=60735
  group_count=536
  grouped_word_payloads=30202
  word_eval_ops=1563
  optimistic_ratio_over_events=1.772007
  character_ratio_over_events=5.141638
  payload_ratio_over_pairs=0.497275

N=10^6, max_prime=13:
  pi(N)=78498
  baseline_toggle_events=179363
  direct_pair_visits=692228
  group_count=1690
  grouped_word_payloads=384545
  word_eval_ops=15625
  optimistic_ratio_over_events=2.231062
  character_ratio_over_events=6.518959
  payload_ratio_over_pairs=0.555518

N=10^7, max_prime=13:
  pi(N)=664579
  baseline_toggle_events=1794348
  direct_pair_visits=7769367
  group_count=5356
  grouped_word_payloads=4685488
  word_eval_ops=156250
  optimistic_ratio_over_events=2.698327
  character_ratio_over_events=7.920824
  payload_ratio_over_pairs=0.603072
```

Interpretação:

1. A identidade é correta e preserva `pi(N)`.
2. O agrupamento reduz payloads para cerca de `50%` a `60%` dos pares.
3. A melhor razão em `N=10^6` foi `2.231x`, melhor que `add_mask` por divisor
   (`2.946x`), mas ainda acima do baseline.
4. Em `N=10^7`, a razão piora para `2.698x`; não há evidência de convergência
   para menos de `1`.
5. Portanto, agrupar por banda e assinatura ajuda, mas não muda a ordem prática
   do gargalo.

## Resultado Agrupamento por Banda q Pura

Arquivo:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_agrupamento_bandas_q_v1.py
```

A validação tentou permitir cancelamento interno entre assinaturas dentro da
mesma banda `q`, mantendo três máscaras temporárias assinadas (`F4`, `F12a`,
`F12b`).

Resultados:

```text
N=10^5, max_prime=13:
  pi(N)=9592
  baseline_toggle_events=17926
  direct_pair_visits=60735
  q_group_count=266
  signed_word_payloads=75468
  word_eval_ops=1563
  model_ratio_over_events=4.297166
  payload_ratio_over_pairs=1.242578

N=10^6, max_prime=13:
  pi(N)=78498
  baseline_toggle_events=179363
  direct_pair_visits=692228
  q_group_count=849
  signed_word_payloads=1003029
  word_eval_ops=15625
  model_ratio_over_events=5.679287
  payload_ratio_over_pairs=1.448986
```

Interpretação:

1. A corretude foi preservada.
2. O cancelamento interno por banda `q` não reduz o suporte de palavras.
3. Como os três acumuladores precisam ser mantidos separadamente, o payload
   assinado fica maior que os próprios pares (`1.24x` a `1.45x`).
4. Essa rota é pior que `q + assinatura` e deve ser descartada como gerador.

## Pivotagem dos Agrupamentos

Manter:

```text
agregacao por banda como ferramenta de diagnostico;
bit-sliced mod 4 como representacao final correta;
popcount final por palavra.
```

Não seguir:

```text
agregacao pos-pares que ainda precisa construir mascaras temporarias enumerando d*m;
agrupamento q puro esperando cancelamento de caracteres por suporte.
```

Novo caminho recomendado:

```text
subir a agregacao para antes do produto d*m:
  representar contagens por intervalos de divisores e cofatores;
  calcular contribuicoes por word/lane via contagem aritmetica de progressoes;
  evitar construir a mascara temporaria por enumeracao de pares.
```

Critério de sucesso futuro:

```text
pi(N) correto;
odd_targets_before_square_clear preservado;
payloads gerados por contagem de intervalos/progressoes;
sem loop proporcional a direct_pair_visits;
modelo < baseline_toggle_events em N=10^6.
```

## Resultado Máscaras por Progressão de Divisor

Arquivo:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_mascaras_progressao_v1.py
```

A validação testou o limite inferior do modelo:

```text
um divisor d -> uma família de máscaras por palavra;
custo modelado = palavras tocadas por d, não produtos d*m;
extração final por popcount;
candidate_n_checks=0.
```

O protótipo ainda enumera `m` para construir a máscara exata. O modelo assume
que uma implementação futura consiga gerar cada máscara `d/word` por aritmética
de intervalos/progressões.

Resultados:

```text
N=10^5, max_prime=13:
  pi(N)=9592
  baseline_toggle_events=17926
  direct_pair_visits=60735
  divisor_count=19181
  progression_word_ops=42807
  word_eval_ops=1563
  optimistic_ratio_over_events=2.475176
  word_ops_ratio_over_pairs=0.704816

N=10^6, max_prime=13:
  pi(N)=78498
  baseline_toggle_events=179363
  direct_pair_visits=692228
  divisor_count=191808
  progression_word_ops=512821
  word_eval_ops=15625
  optimistic_ratio_over_events=2.946238
  word_ops_ratio_over_pairs=0.740827
```

Interpretação:

1. A corretude foi preservada.
2. O modelo troca pares por palavras tocadas, reduzindo apenas `26%` a `30%`
   do volume.
3. O resultado em `N=10^6` coincide com o patamar do `add_mask` amplo:
   `2.946x` do baseline.
4. Portanto, gerar uma progressão por divisor `d` não é compressão suficiente.

## Pivotagem das Progressões por Divisor

Não seguir:

```text
uma progressão/máscara independente para cada divisor d.
```

Manter:

```text
o modelo de custo por palavra tocada;
a ideia de gerar máscara por aritmética, mas somente se ela representar
uma família de divisores, não um divisor individual.
```

Novo caminho recomendado:

```text
Sombras periódicas por classe:
  agrupar muitos d por classe CRT, assinatura e faixa;
  derivar sombra de words/lanes atingíveis pela família inteira;
  medir false_positive contra payload real.
```

Critério de sucesso futuro:

```text
shadow_word_payloads proximo de grouped_word_payloads;
false_positive baixo;
shadow_word_payloads + word_eval_ops < baseline_toggle_events;
pi(N) preservado após refinamento exato.
```

## Resultado Sombras Periódicas por Classe

Arquivo:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_sombras_periodicas_classes_v1.py
```

A validação comparou o suporte real de words dos produtos com duas sombras:

```text
interval_shadow: intervalo bruto de produtos por grupo;
residue_shadow: intervalo + residuos CRT possiveis de d*m.
```

Resultados:

```text
N=10^5, max_prime=13:
  baseline_toggle_events=17926
  group_count=536
  direct_pair_visits=60735
  actual_word_payloads=30202
  residue_shadow_payloads=44965
  uncovered_actual_words=0
  residue_false_positive_words=14763
  residue_fp_ratio_over_actual=0.488809
  residue_shadow_ratio_over_baseline=2.508368

N=10^6, max_prime=13:
  baseline_toggle_events=179363
  group_count=1690
  direct_pair_visits=692228
  actual_word_payloads=384545
  residue_shadow_payloads=3553684
  uncovered_actual_words=0
  residue_false_positive_words=3169139
  residue_fp_ratio_over_actual=8.241270
  residue_shadow_ratio_over_baseline=19.812804
```

Interpretação:

1. A sombra por resíduo CRT cobre todo o suporte real (`uncovered_actual_words=0`).
2. Em `N=10^5`, ela já fica `2.51x` acima do baseline.
3. Em `N=10^6`, a sombra explode para `19.81x` do baseline.
4. Os falsos positivos crescem muito: de `0.49x` para `8.24x` do suporte real.
5. Portanto, sombra por intervalo + resíduo CRT é fraca demais para ser gerador.

## Pivotagem das Sombras

Não seguir:

```text
sombras por intervalo bruto;
sombras por residuo CRT sem lane/bloco;
usar sombra como gerador antes de refinar falsos positivos.
```

Manter:

```text
a métrica uncovered_actual_words;
a métrica false_positive por suporte real;
a comparação shadow_word_payloads contra baseline_toggle_events.
```

Novo caminho recomendado:

```text
sombras por lane/bloco:
  adicionar restrição local de word/lane antes da sombra;
  ou trocar a frente para agregador tipo S2(d), onde a variável principal é
  diferença/produto residual finito, não intervalo de produto.
```

Critério de sucesso futuro:

```text
uncovered_actual_words=0;
residue/lane false_positive < 0.25 * actual_word_payloads;
shadow_payloads + word_eval_ops < baseline_toggle_events em N=10^6.
```

## Resultado Agregador Dual por Cofator

Arquivo:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_agregador_dual_cofator_v1.py
```

A validação testou uma versão operacional do agregador tipo `S2`:

```text
grupo = banda q + assinatura de caracteres;
m fixo;
D_q inteiro agregado como familia;
n = d*m para d em D_q.
```

Em vez de uma progressão por divisor `d`, o modelo usa uma máscara por par
`(grupo,m)`, tentando agregar muitos divisores antes dos eventos.

Resultados:

```text
N=10^5, max_prime=13:
  pi(N)=9592
  baseline_toggle_events=17926
  direct_pair_visits=60735
  group_count=536
  cofactor_progressions=39632
  dual_word_ops=48130
  word_eval_ops=1563
  optimistic_ratio_over_events=2.772119
  word_ops_ratio_over_pairs=0.792459

N=10^6, max_prime=13:
  pi(N)=78498
  baseline_toggle_events=179363
  direct_pair_visits=692228
  group_count=1690
  cofactor_progressions=436983
  dual_word_ops=563952
  word_eval_ops=15625
  optimistic_ratio_over_events=3.231307
  word_ops_ratio_over_pairs=0.814691
```

Interpretação:

1. A corretude foi preservada.
2. A inversão `m` fixo + família de divisores não compacta o suporte.
3. O resultado é pior que o agrupamento por banda/assinatura (`2.23x` em
   `N=10^6`) e pior que a progressão por divisor (`2.946x`).
4. A causa é que, para a maioria dos cofatores, os produtos de `D_q*m` se
   espalham por muitas palavras; o suporte por progressão continua grande.

## Pivotagem do Agregador Dual

Não seguir:

```text
uma máscara por (grupo,m), com m fixo e todos os divisores da banda.
```

Manter:

```text
a ideia de medir familias antes de materializar eventos;
a métrica word_ops_ratio_over_pairs;
a exigência de preservar pi(N) e odd_targets_before_square_clear.
```

Novo caminho recomendado:

```text
agregador S2 finito deve atuar no nível de classes modulares de ambos os lados,
não em um cofactor m individual:
  contar pares de classes (d_class, m_class) por produto/lane;
  aplicar apenas quando a classe gerar payload exato ou falsos positivos baixos.
```

Critério de sucesso futuro:

```text
classe_pair_payloads << direct_pair_visits;
false_positive controlado por lane/bloco;
modelo < baseline_toggle_events em N=10^6.
```

## Resultado Agregador S2 por Classes Finitas

Arquivo:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_agregador_s2_classes_finitas_v1.py
```

A validação testou células:

```text
grupo = banda q + assinatura de caracteres;
classe_d = d mod C;
classe_m = m mod C;
word = floor(d*m/64).
```

Cada célula acumula multiplicidade modulo 4, então o teste preserva a paridade
Atkin e verifica `pi(N)`.

Resultados:

```text
N=10^5, max_prime=13:
  class_mod=1:
    pi(N)=9592
    model_ratio_over_events=1.772007
    cell_ratio_over_grouped=1.000000
  class_mod=4:
    pi(N)=9592
    model_ratio_over_events=1.876492
    cell_ratio_over_grouped=1.062016
  class_mod=16:
    pi(N)=9592
    model_ratio_over_events=2.921009
    cell_ratio_over_grouped=1.681975
  class_mod=64:
    pi(N)=9592
    model_ratio_over_events=3.475287
    cell_ratio_over_grouped=2.010960

N=10^6, max_prime=13:
  class_mod=1:
    pi(N)=78498
    finite_cell_payloads=384545
    model_ratio_over_events=2.231062
    cell_ratio_over_grouped=1.000000
  class_mod=4:
    pi(N)=78498
    finite_cell_payloads=403394
    model_ratio_over_events=2.336151
    cell_ratio_over_grouped=1.049016
  class_mod=16:
    pi(N)=78498
    finite_cell_payloads=591928
    model_ratio_over_events=3.387282
    cell_ratio_over_grouped=1.539294
```

Interpretação:

1. A reconstrução por células finitas preserva a corretude.
2. `class_mod=1` reproduz exatamente o agrupamento por banda/assinatura.
3. Refinar classes dos dois lados aumenta payload, em vez de compactar.
4. Em `N=10^6`, `class_mod=4` já é pior que `class_mod=1`; `class_mod=16`
   degrada para `3.39x`.
5. Portanto, classes finitas simples não são um agregador `S2` útil para esta
   frente.

## Pivotagem do S2 por Classes

Não seguir:

```text
celulas (d mod C, m mod C, word) com C crescente;
refinamento modular dos dois lados sem uma identidade adicional de soma.
```

Manter:

```text
o controle class_mod=1 como melhor agregação conhecida;
a necessidade de preservar multiplicidade modulo 4;
a métrica cell_ratio_over_grouped.
```

Novo caminho recomendado:

```text
se houver próximo avanço, ele precisa vir de identidade aritmética nova:
  calcular multiplicidade mod 4 por word diretamente;
  ou substituir Atkin divisor-sum por outra representação que não dependa
  de produtos d*m.
```

Critério de morte parcial:

```text
rotas baseadas em particionar d*m por classes modulares estão bloqueadas
enquanto não houver fórmula que calcule multiplicidade por word sem payload
maior que grouped_word_payloads.
```

## Resultado S2 Classes + Bloco/Lane

Arquivo:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_s2_classes_bloco_lane_v1.py
```

A validação testou uma versão diagnóstica do agregador `S2`:

```text
grupo = banda q + assinatura de caracteres;
classes dos dois lados = d mod C, m mod C;
restrição local = célula (block, n mod C).
```

O teste mede cobertura e falsos positivos do suporte, não reconstrói `pi(N)`.
Portanto é R1 diagnóstico: apoia ou refuta a existência de compressão de
suporte, mas ainda não valida um gerador.

Resultados:

```text
N=10^5, max_prime=13, block_words=4096:
  C=64:
    uncovered_actual_cells=0
    actual_cells=11196
    shadow_cells=11196
    false_positive_ratio_over_actual=0.000000
    shadow_ratio_over_baseline=0.624568
  C=256:
    uncovered_actual_cells=0
    shadow_ratio_over_baseline=1.063929
  C=1024:
    uncovered_actual_cells=0
    shadow_ratio_over_baseline=1.564041

N=10^6, max_prime=13, C=64:
  block_words=4096:
    uncovered_actual_cells=0
    actual_cells=127405
    shadow_cells=202348
    false_positive_ratio_over_actual=0.588227
    shadow_ratio_over_baseline=1.128148
  block_words=8192:
    uncovered_actual_cells=0
    actual_cells=88146
    shadow_cells=101654
    false_positive_ratio_over_actual=0.153246
    shadow_ratio_over_baseline=0.566750
  block_words=16384:
    uncovered_actual_cells=0
    actual_cells=51307
    shadow_cells=51307
    false_positive_ratio_over_actual=0.000000
    shadow_ratio_over_baseline=0.286051

N=10^7, max_prime=13, block_words=65536:
  C=128:
    uncovered_actual_cells=0
    shadow_ratio_over_baseline=0.563740
    false_positive_ratio_over_actual=0.230726
  C=64:
    uncovered_actual_cells=0
    actual_cells=474915
    shadow_cells=508672
    false_positive_ratio_over_actual=0.071080
    shadow_ratio_over_baseline=0.283486
  C=32:
    uncovered_actual_cells=0
    actual_cells=249834
    shadow_cells=254336
    false_positive_ratio_over_actual=0.018020
    shadow_ratio_over_baseline=0.141743
  C=16:
    uncovered_actual_cells=0
    actual_cells=126007
    shadow_cells=127168
    false_positive_ratio_over_actual=0.009214
    shadow_ratio_over_baseline=0.070871
  C=8:
    uncovered_actual_cells=0
    actual_cells=63085
    shadow_cells=63584
    false_positive_ratio_over_actual=0.007910
    shadow_ratio_over_baseline=0.035436
```

Interpretação:

1. Ao contrário das sombras por resíduo CRT global, a restrição por bloco/lane
   controla falsos positivos.
2. O suporte agregado fica abaixo do baseline em várias configurações.
3. Blocos maiores melhoram a sombra; blocos menores fragmentam intervalos e
   aumentam falsos positivos.
4. `C=8` e `C=16` dão suporte muito compacto em `N=10^7`, mas são classes
   grossas demais para preservar posição/multiplicidade por si só.
5. Este é o primeiro sinal positivo real do item `S2`, mas ainda não é um
   gerador: falta levantar de suporte para multiplicidade módulo 4 por bit.

## Próxima Hipótese S2

Hipótese:

```text
Se o suporte (block, n mod C) é compacto e cobre todos os produtos, então
podemos tentar calcular multiplicidade mod 4 dentro de cada célula por uma
fórmula local, antes de expandir para words/bits.
```

Predição:

```text
Para C pequeno (8,16,32) e bloco grande, a distribuição de multiplicidade
por célula deve ter estrutura repetível por grupo q/assinatura.
```

Critério de sucesso:

```text
calcular parity/mod4 por célula ou sublane sem enumerar d*m;
preservar odd_targets_before_square_clear;
pi(N) correto após square-clear;
modelo permanecer abaixo de baseline_toggle_events.
```

Critério de fracasso:

```text
se a célula compacta suporte mas a multiplicidade interna exigir expandir todos
os d*m, então o ganho é apenas diagnóstico e não vira gerador.
```

## Resultado Multiplicidade nas Células S2

Arquivo:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_s2_multiplicidade_celulas_v1.py
```

A validação testou se a célula compacta `(block, n mod C)` carrega informação
suficiente de multiplicidade módulo 4. Foram medidas duas perdas:

```text
esparsidade interna = candidatos reduzidos dentro da célula que não são produto;
erro de agregado mod4 = usar a soma mod4 da célula como representante dos n internos.
```

Resultados principais:

```text
N=10^5, max_prime=13, C=64:
  block_words=1:
    group_cells=60735
    sparse_extra_ratio=0.000000
    aggregate_mod4_mismatch_ratio=0.000000
    interpretação: célula exata (word,lane), mas payload > baseline.

  block_words=2:
    group_cells=58267
    sparse_extra_ratio=0.175764
    aggregate_mod4_mismatch_ratio=0.081271
    interpretação: quase preserva suporte, mas ainda acima do baseline.

  block_words=4:
    group_cells=50914
    sparse_extra_ratio=0.526747
    aggregate_mod4_mismatch_ratio=0.305771

  block_words=8:
    group_cells=40893
    sparse_extra_ratio=1.177229
    aggregate_mod4_mismatch_ratio=0.501589

  block_words=256:
    group_cells=19423
    sparse_extra_ratio=29.659356
    aggregate_mod4_mismatch_ratio=0.586005

  block_words=4096:
    group_cells=11196
    sparse_extra_ratio=109.495645
    aggregate_mod4_mismatch_ratio=0.702264

N=10^5, max_prime=13, block_words=65536:
  C=8:
    group_cells=2000
    sparse_extra_ratio=156.907302
    aggregate_mod4_mismatch_ratio=0.790994
  C=16:
    group_cells=3994
    sparse_extra_ratio=156.670355
    aggregate_mod4_mismatch_ratio=0.803326
  C=32:
    group_cells=7457
    sparse_extra_ratio=146.188870
    aggregate_mod4_mismatch_ratio=0.683247
```

Interpretação:

1. Dentro das células, a multiplicidade por posição ocupada é simples
   (`dominant_mod4_mismatch_ratio=0` nos testes), mas o problema é suporte:
   a célula contém muitos candidatos que não são produtos.
2. Quando a célula é exata (`block_words=1, C=64`), a multiplicidade é correta,
   mas o número de células volta a `60735`, acima de
   `baseline_toggle_events=17926`.
3. Conforme o bloco cresce, o suporte compacta, mas a informação de posição
   interna colapsa.
4. Portanto, o ganho de suporte observado no `S2` bloco/lane não basta para
   gerar paridade: falta uma forma de recuperar posições internas sem voltar
   ao payload dos produtos.

## Pivotagem da Multiplicidade S2

Não seguir:

```text
usar uma única multiplicidade agregada por célula (block, n mod C);
broadcast da célula para todos os candidatos internos;
esperar que suporte compacto implique paridade compacta.
```

Manter:

```text
o diagnóstico de suporte S2 como filtro externo;
a observação de que posições ocupadas tendem a ter multiplicidade simples;
a busca por uma segunda coordenada interna que localize produtos dentro da célula.
```

Novo caminho recomendado:

```text
introduzir uma coordenada interna barata dentro da célula:
  subword/mini-block;
  quociente floor((n - block_start) / C) mod R;
  ou progressão por inverso modular dentro do bloco.
```

Critério de sucesso futuro:

```text
payload abaixo do baseline;
sparse_extra_ratio baixo;
aggregate_mod4_mismatch_ratio baixo;
pi(N) correto quando reconstruído.
```

## Resultado Segunda Coordenada Interna

Arquivo:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_s2_celula_coordenada_interna_v1.py
```

A validação adicionou:

```text
inner = floor((n - block_start) / C) mod R
celula = (block, n mod C, inner)
```

Resultados:

```text
N=10^5, max_prime=13, C=64, block_words=4096:
  R=2:
    sparse_extra_ratio=73.486902
    aggregate_mod4_mismatch_ratio=0.642760
    cell_ratio_over_baseline=0.842073
  R=4:
    sparse_extra_ratio=46.058994
    aggregate_mod4_mismatch_ratio=0.558311
    cell_ratio_over_baseline=1.063929
  R=32:
    sparse_extra_ratio=9.120573
    aggregate_mod4_mismatch_ratio=0.423627
    cell_ratio_over_baseline=1.823831
  R=128:
    sparse_extra_ratio=2.429588
    aggregate_mod4_mismatch_ratio=0.266123
    cell_ratio_over_baseline=2.403213

N=10^5, max_prime=13, C=64, block_words=2:
  R=2:
    sparse_extra_ratio=0.000000
    aggregate_mod4_mismatch_ratio=0.000000
    cell_ratio_over_baseline=3.388096
  R=4,8,16:
    mesma razão: cell_ratio_over_baseline=3.388096
```

Interpretação:

1. A segunda coordenada melhora a esparsidade conforme `R` cresce, mas o
   payload cruza o baseline antes de recuperar multiplicidade.
2. Em blocos pequenos, a coordenada recupera multiplicidade perfeita, mas a
   célula vira essencialmente posição/evento exato.
3. Portanto, `inner mod R` não resolve o tradeoff suporte versus multiplicidade.

## Pivotagem da Coordenada Interna

Não seguir:

```text
coordenada interna linear simples floor(offset/C) mod R;
reduzir célula até virar posição exata;
broadcast de multiplicidade agregada para candidatos internos.
```

Manter:

```text
o diagnóstico de que suporte compacto existe;
a evidência de que multiplicidade exige informação quase posicional;
a métrica cell_ratio_over_baseline como critério de morte.
```

Novo caminho recomendado:

```text
abandonar a tentativa de recuperar multiplicidade dentro das células S2 por
subdivisão simples. O próximo teste deve ser uma identidade local por inverso:
para uma posição n, contar divisores d da família via d | n e d mod classes,
sem enumerar todos os pares d*m.
```

Critério de sucesso futuro:

```text
para cada n em suporte compacto, calcular contribuição mod4 por divisores da
família em tempo sublinear no número de pares;
avaliar apenas posições realmente suportadas, não todos candidatos da célula;
modelo total < baseline_toggle_events.
```

## Resultado Divisor Local sobre Suporte S2

Validação:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_s2_divisor_inverso_local_v1.py
```

A hipótese testada foi:

```text
se uma rota S2 fornece suporte compacto, então a multiplicidade modulo 4 de
cada n pode ser reconstruida contando apenas divisores locais d | n, com d e
n/d no domínio reduzido, abaixo do custo de enumerar pares.
```

O teste usa pares apenas como oráculo para obter o suporte real. Depois
reconstrói `F4`, `F12a` e `F12b` por enumeração de divisores de cada `n`
suportado. Isso mede uma condição necessária: mesmo com suporte perfeito de
graça, a rota local por divisor precisa ficar abaixo do baseline.

Resultados:

```text
N=10^5, max_prime=13:
  pi_obtido=9592, pi_esperado=9592
  reduced_value_count=19181
  baseline_toggle_events=17926
  direct_pair_visits_for_support=60735
  support_positions=19181
  divisor_enum_items=60735
  oracle_model_ratio_over_events=3.475287
  full_with_support_generation_ratio=6.863383
  divisor_items_ratio_over_pairs=1.000000

N=10^6, max_prime=13:
  pi_obtido=78498, pi_esperado=78498
  reduced_value_count=191808
  baseline_toggle_events=179363
  direct_pair_visits_for_support=692228
  support_positions=191808
  divisor_enum_items=692228
  oracle_model_ratio_over_events=3.946483
  full_with_support_generation_ratio=7.805852
  divisor_items_ratio_over_pairs=1.000000

N=10^7, max_prime=13:
  pi_obtido=664579, pi_esperado=664579
  reduced_value_count=1918081
  baseline_toggle_events=1794348
  direct_pair_visits_for_support=7769367
  support_positions=1918081
  divisor_enum_items=7769367
  oracle_model_ratio_over_events=4.416990
  full_with_support_generation_ratio=8.746901
  divisor_items_ratio_over_pairs=1.000000
```

Interpretação:

1. A reconstrução por divisores é correta em três escalas, então a identidade
   local existe como dual exato dos pares.
2. Ela não gera ganho: `divisor_enum_items` coincide com
   `direct_pair_visits_for_support` nas três escalas.
3. O motivo estrutural é que `d=1` pertence ao domínio reduzido. Portanto todo
   candidato reduzido `n` tem representação trivial `1*n`, e
   `support_positions = reduced_value_count`.
4. O suporte compacto observado nas células `(block, n mod C)` é suporte de
   célula, não suporte posicional. Ao voltar para posições concretas, ele cobre
   todos os candidatos reduzidos.
5. Mesmo no modelo-oráculo, sem pagar a geração do suporte, a rota custa
   `3.48x`, `3.95x` e `4.42x` o baseline em `10^5`, `10^6` e `10^7`.

## Pivotagem da Rota por Divisor Local

Não seguir:

```text
suporte S2 compacto como filtro posicional;
contagem de divisores locais por n;
qualquer variação que enumere todos os divisores d | n individualmente.
```

Manter:

```text
a identidade dual por divisores como verificação de corretude;
a distinção entre suporte de célula e suporte de posição;
o critério de morte divisor_items_ratio_over_pairs ~= 1.
```

Novo caminho recomendado:

```text
se ainda quisermos insistir na frente S2/Atkin, a multiplicidade precisa ser
computada em agregado por classes, sem enumerar divisores individuais e sem
usar suporte posicional como filtro. A alternativa prática é voltar para
geração de toggles por máscaras de progressão/lane diretamente nas formas
quadráticas, aceitando que o divisor-sum dual não comprime a multiplicidade.
```

## Resultado Recorrência Euler em Roda

Validação:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_paridade_euler_wheel_recurrence_v1.py
```

Depois da falha da enumeração local de divisores, foi testada uma forma mais
forte e conhecida: calcular as funções multiplicativas de caracteres apenas
no domínio reduzido da roda usando um crivo linear tipo Euler/SPF.

A hipótese operacional foi:

```text
calcular cada candidato reduzido uma vez por SPF/Euler pode evitar listar
divisores e evitar calcular inteiros fora da roda, talvez chegando abaixo do
baseline de eventos Atkin/CRT.
```

Resultados:

```text
N=10^5, max_prime=13:
  pi_obtido=9592, pi_esperado=9592
  reduced_value_count=19181
  baseline_toggle_events=17926
  euler_product_marks=9594
  total_model_ratio_over_events=5.884972
  reduced_candidate_ratio_over_events=1.070010

N=10^6, max_prime=13:
  pi_obtido=78498, pi_esperado=78498
  reduced_value_count=191808
  baseline_toggle_events=179363
  euler_product_marks=113315
  total_model_ratio_over_events=5.978658
  reduced_candidate_ratio_over_events=1.069384

N=10^7, max_prime=13:
  pi_obtido=664579, pi_esperado=664579
  reduced_value_count=1918081
  baseline_toggle_events=1794348
  euler_product_marks=1253507
  total_model_ratio_over_events=6.043369
  reduced_candidate_ratio_over_events=1.068957

N=10^6, max_prime=23:
  pi_obtido=78498, pi_esperado=78498
  reduced_value_count=163586
  baseline_toggle_events=159809
  euler_product_marks=85096
  total_model_ratio_over_events=5.650627
  reduced_candidate_ratio_over_events=1.023634

N=10^7, max_prime=23:
  pi_obtido=664579, pi_esperado=664579
  reduced_value_count=1635877
  baseline_toggle_events=1598568
  euler_product_marks=971306
  total_model_ratio_over_events=5.724302
  reduced_candidate_ratio_over_events=1.023339
```

Interpretação:

1. A recorrência Euler/roda é correta em todas as escalas testadas.
2. Ela não bate o baseline como modelo operacional: fica entre `5.65x` e
   `6.04x` nos pontos medidos.
3. O dado novo útil é o piso de granularidade: visitar cada candidato reduzido
   uma vez fica perto do baseline de eventos (`1.02x` a `1.07x`), mas qualquer
   cálculo de SPF/recorrência/caracteres por candidato multiplica o custo.
4. Aumentar a roda de `max_prime=13` para `23` reduz o piso posicional, mas
   não muda a conclusão, porque o custo por candidato continua alto.
5. Como SPF/Euler linear é técnica conhecida, isto deve ser tratado como
   controle experimental, não como avanço original.

## Pivotagem da Recorrência por Candidato

Não seguir:

```text
SPF/Euler por candidato reduzido como motor principal de Atkin;
recorrência multiplicativa escalar por n;
qualquer rota que exija várias operações aritméticas por candidato antes do
bitmap final.
```

Manter:

```text
o limite prático: uma visita por candidato reduzido quase empata o baseline;
a evidência de que para ganhar é preciso operar por palavra/máscara, não por n;
o uso da recorrência como verificador independente de corretude.
```

Novo caminho recomendado:

```text
voltar para máscaras por word/lane nas formas quadráticas, mas com compressão
por classe residual. O próximo teste deve tentar produzir lane_mask de paridade
para um bloco inteiro por classe de x ou por assinatura CRT, sem visitar cada
candidato n e sem SPF por candidato.
```

## Resultado Lane Mask por Bitsets Quadráticos

Validação:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_quadratic_bitset_v1.py
```

A hipótese testada foi voltar às formas quadráticas e gerar a paridade do bloco
por máscaras densas dos conjuntos quadráticos, sem visitar cada par `(x,y)`,
sem divisores e sem SPF:

```text
4x^2 + y^2  -> shift do bitset {y^2} por 4x^2
3x^2 + y^2  -> shift do bitset {y^2} por 3x^2
3x^2 - y^2  -> reverso de janela do bitset {y^2 : y < x}
```

O filtro primorial entra depois como máscara de candidatos por forma. Isso é
equivalente para `n` coprimo ao primorial: se `F(x,y)=n`, então as restrições
locais `F(x,y) != 0 mod p` já são satisfeitas.

Resultados:

```text
N=10^5, max_prime=13, block_words=4096:
  pi_obtido=9592, pi_esperado=9592
  baseline_toggle_events=17926
  quadratic_mask_applications=562
  quadratic_word_ops_model=2301952
  candidate_mask_word_ops=4689
  odd_targets_before_square_clear=9862
  mask_app_ratio_over_events=0.031351
  word_model_ratio_over_events=128.675722

N=10^6, max_prime=13, block_words=4096:
  pi_obtido=78498, pi_esperado=78498
  baseline_toggle_events=179363
  quadratic_mask_applications=4338
  quadratic_word_ops_model=17768448
  candidate_mask_word_ops=46878
  odd_targets_before_square_clear=81065
  mask_app_ratio_over_events=0.024186
  word_model_ratio_over_events=99.325535

N=10^7, max_prime=13, block_words=4096:
  pi_obtido=664579, pi_esperado=664579
  baseline_toggle_events=1794348
  quadratic_mask_applications=103878
  quadratic_word_ops_model=425484288
  candidate_mask_word_ops=468753
  odd_targets_before_square_clear=685392
  mask_app_ratio_over_events=0.057892
  word_model_ratio_over_events=237.385970
```

Variação de bloco em `N=10^6`:

```text
block_words=64:
  quadratic_mask_applications=198241
  mask_app_ratio_over_events=1.105250
  word_model_ratio_over_events=70.997374

block_words=256:
  quadratic_mask_applications=51283
  mask_app_ratio_over_events=0.285917
  word_model_ratio_over_events=73.456209

block_words=1024:
  quadratic_mask_applications=14260
  mask_app_ratio_over_events=0.079504
  word_model_ratio_over_events=81.673021

block_words=4096:
  quadratic_mask_applications=4338
  mask_app_ratio_over_events=0.024186
  word_model_ratio_over_events=99.325535
```

Interpretação:

1. A identidade de bitsets quadráticos é correta: reproduziu `pi(N)` e
   `odd_targets_before_square_clear` em `10^5`, `10^6` e `10^7`.
2. Ela remove a enumeração explícita de pares `(x,y)`: em `10^7`, apenas
   `103878` aplicações de máscara substituem `1794348` eventos.
3. Essa redução é enganosa se a máscara for densa no bloco inteiro. O custo por
   aplicação é proporcional ao número de palavras do bloco, gerando modelo de
   `70x` a `237x` acima do baseline.
4. Blocos menores reduzem o custo por máscara, mas aumentam o número de
   aplicações; blocos maiores fazem o inverso. Nenhum ponto testado fica perto
   de competitivo.
5. Portanto, a rota "shift denso de bitset por x" é correta como identidade,
   mas falha como motor.

## Pivotagem dos Bitsets Quadráticos

Não seguir:

```text
shift denso do bitset {y^2} por cada x em cada bloco;
reverso denso de janela para 3x^2-y^2;
qualquer modelo em que cada aplicação de máscara toque todas as palavras do bloco.
```

Manter:

```text
a identidade por convolução/bitset como verificador independente;
a métrica mask_applications, que mostra compressão real de eventos;
a separação entre número de máscaras e custo por máscara.
```

Novo caminho recomendado:

```text
trocar máscara densa de bloco por máscara esparsa/fatorada de lanes:
  representar {y^2} por classes residuais e gaps entre quadrados;
  aplicar apenas as palavras/lanelas onde a janela de quadrados tem suporte;
  ou usar transformada/convolução por chunks pequenos reutilizáveis, não por
  bloco inteiro.
```

Critério de sucesso futuro:

```text
preservar pi(N) e odd_targets_before_square_clear;
manter quadratic_mask_applications << toggle_events;
reduzir word_model_ratio_over_events para <1 em N=10^6;
não introduzir enumeração (x,y), divisores ou SPF por candidato.
```

## Resultado Chunks Esparsos de Quadrados

Validações:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_quadratic_chunks_v1.py
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_quadratic_chunks_crt_v1.py
```

Foram testadas duas versões:

```text
1. chunks crus de {y^2}, filtrando o alvo n depois;
2. chunks por linha CRT: (forma,x) -> chunks de y^2 apenas para y vivos no row_mask.
```

A versão crua remove o shift denso de bloco inteiro, mas ainda visita suporte
quadrático bruto. Resultado em `N=10^6`, `max_prime=13`, `block_words=4096`:

```text
chunk_words=1:
  pi_obtido=78498, pi_esperado=78498
  sparse_chunk_applications=1009406
  sparse_chunk_word_ops_model=1009406
  baseline_toggle_events=179363
  chunk_app_ratio_over_events=5.627727
  word_model_ratio_over_events=5.889085

chunk_words=32:
  pi_obtido=78498, pi_esperado=78498
  sparse_chunk_applications=393902
  sparse_chunk_word_ops_model=12604864
  chunk_app_ratio_over_events=2.196116
  word_model_ratio_over_events=70.537078
```

Interpretação da versão crua:

```text
chunk_words=1 reduz o modelo denso de ~99x para ~5.9x;
isso ainda e pior que o baseline porque o filtro primorial so atua apos aplicar
os chunks.
```

A versão fatorada pelo `row_mask` CRT é o resultado relevante. Ela pré-computa,
para cada linha sobrevivente `(forma,x)`, os chunks de quadrados dos `y` vivos.
Depois o bloco aplica apenas esse suporte.

Resultados com `chunk_words=1`:

```text
N=10^5, max_prime=13:
  pi_obtido=9592, pi_esperado=9592
  baseline_toggle_events=17926
  row_chunk_storage=43807
  row_chunk_applications=17543
  row_chunk_word_ops_model=17543
  odd_targets_before_square_clear=9862
  chunk_app_ratio_over_events=0.978634
  word_model_ratio_over_events=0.978634
  storage_ratio_over_events=2.443769

N=10^6, max_prime=13:
  pi_obtido=78498, pi_esperado=78498
  baseline_toggle_events=179363
  row_chunk_storage=443239
  row_chunk_applications=178141
  row_chunk_word_ops_model=178141
  odd_targets_before_square_clear=81065
  chunk_app_ratio_over_events=0.993187
  word_model_ratio_over_events=0.993187
  storage_ratio_over_events=2.471184

N=10^7, max_prime=13:
  pi_obtido=664579, pi_esperado=664579
  baseline_toggle_events=1794348
  row_chunk_storage=4443809
  row_chunk_applications=1790531
  row_chunk_word_ops_model=1790531
  odd_targets_before_square_clear=685392
  chunk_app_ratio_over_events=0.997873
  word_model_ratio_over_events=0.997873
  storage_ratio_over_events=2.476559

N=10^7, max_prime=23:
  pi_obtido=664579, pi_esperado=664579
  baseline_toggle_events=1598568
  row_chunk_storage=3960043
  row_chunk_applications=1595506
  row_chunk_word_ops_model=1595506
  odd_targets_before_square_clear=676044
  chunk_app_ratio_over_events=0.998085
  word_model_ratio_over_events=0.998085
  storage_ratio_over_events=2.477244
```

Variação de `chunk_words` em `N=10^7`, `max_prime=13`:

```text
chunk_words=1:
  chunk_app_ratio_over_events=0.997873
  word_model_ratio_over_events=0.997873

chunk_words=2:
  chunk_app_ratio_over_events=0.994967
  word_model_ratio_over_events=1.989934

chunk_words=4:
  chunk_app_ratio_over_events=0.990895
  word_model_ratio_over_events=3.963581

chunk_words=8:
  chunk_app_ratio_over_events=0.981442
  word_model_ratio_over_events=7.851538
```

Interpretação:

1. A versão fatorada por `row_mask` CRT preserva a corretude e elimina a
   explosão dos shifts densos.
2. `chunk_words=1` é o melhor ponto medido: fica ligeiramente abaixo do número
   de eventos do baseline em `10^5`, `10^6` e `10^7`.
3. A margem diminui com a escala: `0.9786x`, `0.9932x`, `0.9979x`. Isso sugere
   que o ganho vem de colisões locais de mais de um `y^2` na mesma palavra; como
   os gaps entre quadrados crescem, essa compressão tende a desaparecer.
4. Chunks maiores reduzem aplicações, mas o custo em palavras cresce mais
   rápido. Portanto não são competitivos no modelo atual.
5. O armazenamento/preprocessamento fica em torno de `2.47x` os eventos. Isso
   impede tratar o resultado como avanço assintótico.

## Pivotagem dos Chunks CRT

Manter:

```text
chunks de 1 palavra por row_mask CRT como representação correta e compacta o
suficiente para substituir o loop denso de pares em um prototipo;
a separação entre suporte cru de {y^2} e suporte filtrado pela roda;
a métrica storage_ratio_over_events.
```

Não promover:

```text
claim de ganho assintótico;
chunks maiores como solução;
precomputação por (forma,x) sem compressão adicional.
```

Novo caminho recomendado:

```text
comprimir row_chunk_storage e row_chunk_applications por periodicidade em x mod
active_modulus:
  linhas com mesmo row_mask e mesma classe de shift devem compartilhar chunks;
  a aplicação por bloco deve usar agenda de classes de x, não lista por x.
```

Critério de sucesso futuro:

```text
pi(N) correto em 10^6 e 10^7;
word_model_ratio_over_events <= 0.8;
storage_ratio_over_events < 1;
sem enumerar y dentro do bloco e sem SPF/divisores.
```

## Resultado Agenda por Classes de `x`

Validação:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_agenda_classes_x_v1.py
```

A hipótese testada foi agrupar a lista plana:

```text
(forma, x) -> chunks de y^2 vivos
```

por assinatura periódica:

```text
(forma, x mod active_modulus, shift_quadratico mod chunk_bits, chunks)
```

Depois, as contribuições foram acumuladas em uma agenda de máscaras de palavra
por XOR antes de materializar o bitmap local. O teste separa três custos:

```text
class_chunk_storage       = chunks armazenados nos templates de classe;
agenda_chunk_inputs       = chunks que entram na agenda por bloco;
agenda_nonzero_word_masks = palavras finais não nulas após XOR da agenda.
```

Resultados com `chunk_words=1`, `max_prime=13`:

```text
N=10^5:
  pi_obtido=9592, pi_esperado=9592
  baseline_toggle_events=17926
  flat_row_count=788
  flat_row_chunk_storage=43807
  class_group_count=767
  class_chunk_storage=42214
  x_schedule_items=788
  agenda_chunk_inputs=17543
  agenda_word_xor_ops=17664
  agenda_nonzero_word_masks=1563
  class_storage_ratio_over_flat=0.963636
  class_storage_ratio_over_events=2.354903
  agenda_input_ratio_over_events=0.978634
  agenda_word_xor_ratio_over_events=0.985384
  nonzero_word_ratio_over_events=0.087192

N=10^6:
  pi_obtido=78498, pi_esperado=78498
  baseline_toggle_events=179363
  flat_row_count=2498
  flat_row_chunk_storage=443239
  class_group_count=2470
  class_chunk_storage=436832
  x_schedule_items=2498
  agenda_chunk_inputs=178141
  agenda_word_xor_ops=178545
  agenda_nonzero_word_masks=15605
  class_storage_ratio_over_flat=0.985545
  class_storage_ratio_over_events=2.435463
  agenda_input_ratio_over_events=0.993187
  agenda_word_xor_ratio_over_events=0.995439
  nonzero_word_ratio_over_events=0.087002

N=10^7:
  pi_obtido=664579, pi_esperado=664579
  baseline_toggle_events=1794348
  flat_row_count=7903
  flat_row_chunk_storage=4443809
  class_group_count=7436
  class_chunk_storage=4096190
  x_schedule_items=7903
  agenda_chunk_inputs=1790531
  agenda_word_xor_ops=1791734
  agenda_nonzero_word_masks=155595
  class_storage_ratio_over_flat=0.921775
  class_storage_ratio_over_events=2.282829
  agenda_input_ratio_over_events=0.997873
  agenda_word_xor_ratio_over_events=0.998543
  nonzero_word_ratio_over_events=0.086714
```

Interpretação:

1. A agenda preserva a corretude e permite aplicar no bitmap apenas
   `~8.7%` dos eventos como máscaras de palavra finais.
2. Isso não remove o custo de gerar a agenda: `agenda_chunk_inputs` continua
   praticamente igual ao modelo anterior (`0.9979x` em `10^7`).
3. A compressão de armazenamento por classe é fraca nas escalas testadas.
   Em `N=10^7`, `class_chunk_storage` ainda vale `2.28x` os eventos.
4. A razão estrutural é o período efetivo do shift:

```text
periodo = lcm(active_modulus, chunk_bits)
chunk_words=1 => chunk_bits=64
active_modulus=420 em N=10^7
lcm(420,64)=6720
sqrt(10^7)=3162 < 6720
```

Logo, mesmo que `row_mask` seja periódico em `x mod active_modulus`, a classe
de shift quadrático ainda quase não repete dentro da faixa de `x`.

## Pivotagem da Agenda por Classes

Manter:

```text
agenda de word masks após XOR como etapa final barata;
classificação por periodo lcm(active_modulus, chunk_bits);
diagnóstico de quando a periodicidade realmente pode aparecer.
```

Não seguir:

```text
apenas agrupar por x mod active_modulus;
agenda de classes mantendo lista explícita de x como custo principal;
armazenar chunks por classe sem comprimir o agendamento dos x.
```

Novo caminho recomendado:

```text
trocar a agenda por x explícito por uma agenda de progressões quadráticas:
  para cada classe x0 mod L, representar x=x0+kL;
  estudar se os destinos base(x)+chunk_start caem em progressões de words/lanes
  que possam ser aplicadas por recorrência de segunda diferença, não por x.
```

Critério de sucesso futuro:

```text
agenda_input_ratio_over_events <= 0.8 em N=10^7;
class_storage_ratio_over_events < 1;
pi(N) correto;
sem enumerar y, divisores, SPF ou x individual quando x pertence a progressão.
```

## Resultado Progressões Quadráticas em `x`

Validação:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_progressao_quadratica_x_v1.py
```

A hipótese testada foi substituir a lista explícita de `x` por runs:

```text
x = x0 + kL
L = lcm(active_modulus, chunk_bits)
```

e atualizar a base quadrática por segunda diferença:

```text
base_k      = c*x_k^2
delta_k     = base_{k+1} - base_k
delta_{k+1} = delta_k + 2*c*L^2
```

Resultados com `max_prime=13`, `chunk_words=1`:

```text
N=10^5:
  pi_obtido=9592, pi_esperado=9592
  root=316
  effective_period_lcm=960
  progression_group_count=788
  progression_run_count=788
  singleton_run_count=788
  progression_terms=788
  multi_term_progression_terms=0
  progression_input_ratio_over_events=0.978634
  storage_ratio_over_events=2.443769

N=10^6:
  pi_obtido=78498, pi_esperado=78498
  root=1000
  effective_period_lcm=6720
  progression_group_count=2498
  progression_run_count=2498
  singleton_run_count=2498
  progression_terms=2498
  multi_term_progression_terms=0
  progression_input_ratio_over_events=0.993187
  storage_ratio_over_events=2.471184

N=10^7:
  pi_obtido=664579, pi_esperado=664579
  root=3162
  effective_period_lcm=6720
  progression_group_count=7903
  progression_run_count=7903
  singleton_run_count=7903
  progression_terms=7903
  multi_term_progression_terms=0
  progression_input_ratio_over_events=0.997873
  progression_word_xor_ratio_over_events=0.998543
  nonzero_word_ratio_over_events=0.086714
  storage_ratio_over_events=2.476559
```

Controle com roda menor, `max_prime=5`, `chunk_words=1`:

```text
N=10^6:
  pi_obtido=78498, pi_esperado=78498
  root=1000
  effective_period_lcm=960
  progression_group_count=2439
  progression_run_count=2439
  singleton_run_count=2379
  progression_terms=2499
  multi_term_progression_terms=120
  multi_term_ratio=0.048019
  progression_input_ratio_over_events=0.990067
  storage_ratio_over_events=2.378881

N=10^7:
  pi_obtido=664579, pi_esperado=664579
  root=3162
  effective_period_lcm=960
  progression_group_count=4601
  progression_run_count=4601
  singleton_run_count=3161
  progression_terms=7904
  multi_term_progression_terms=4743
  multi_term_ratio=0.600076
  progression_input_ratio_over_events=0.996889
  progression_word_xor_ratio_over_events=0.997906
  nonzero_word_ratio_over_events=0.063558
  storage_ratio_over_events=1.200239
```

Interpretação:

1. A recorrência por segunda diferença é correta: preserva `pi(N)` nos casos
   com e sem runs multi-termo.
2. Para a roda útil `max_prime=13`, não há runs multi-termo até `10^7`, pois
   `L=6720 > sqrt(10^7)`.
3. Com roda menor (`max_prime=5`), os runs aparecem (`60%` dos termos em
   multi-termo em `10^7`), mas `progression_input_ratio_over_events` continua
   perto de `1`.
4. Portanto, substituir `x` explícito por progressão comprime a descrição dos
   `x`, mas não reduz as aplicações de chunks. O gargalo está em aplicar cada
   chunk de cada termo da progressão.

## Pivotagem das Progressões de `x`

Manter:

```text
recorrência de segunda diferença como forma correta de gerar bases quadráticas;
diagnóstico multi_term_ratio para saber quando progressões existem;
word masks finais como representação compacta após XOR.
```

Não seguir:

```text
apenas trocar lista de x por progressão mantendo aplicação chunk-a-chunk para
cada termo;
esperar ganho antes de comprimir chunks ao longo da progressão.
```

Novo caminho recomendado:

```text
aplicar a recorrência no nível dos chunks/words, não no nível dos x:
  para cada progressão x=x0+kL e chunk fixo, os word_idx atingidos por
  c*x^2+chunk_start formam sequência quadrática;
  medir se essa sequência tem lacunas grandes demais ou se pode ser acumulada
  por uma agenda de diferenças em words, pulando termos fora do bloco.
```

Critério de sucesso futuro:

```text
progression_input_ratio_over_events <= 0.8;
storage_ratio_over_events < 1;
multi_term_ratio > 0.3 em escala testada;
pi(N) correto.
```

## Resultado Recorrência em `word_idx`

Validação:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_progressao_wordidx_v1.py
```

A hipótese testada foi inverter a agenda:

```text
antes:
  para cada bloco:
    para cada progressão:
      gerar base(x)
      aplicar chunks que cruzam o bloco

agora:
  para cada progressão + chunk:
    calcular a faixa global de k que pode atingir [0,N]
    gerar diretamente word_idx global por segunda diferença
    acumular word masks por bloco
```

Essa versão não emite lista de primos; mantém bitmap em blocos de palavras,
aplica XOR por palavra e só materializa o bloco para `square_clear` e popcount.

Resultados principais:

```text
N=10^5, max_prime=13:
  pi_obtido=9592, pi_esperado=9592
  baseline_toggle_events=17926
  range_queries=43807
  scheduled_chunk_terms=17540
  destination_word_xor_ops=17664
  destination_nonzero_word_masks=1563
  range_query_ratio_over_events=2.443769
  scheduled_ratio_over_events=0.978467
  word_xor_ratio_over_events=0.985384
  nonzero_word_ratio_over_events=0.087192

N=10^6, max_prime=13:
  pi_obtido=78498, pi_esperado=78498
  baseline_toggle_events=179363
  range_queries=443239
  scheduled_chunk_terms=178129
  destination_word_xor_ops=178545
  destination_nonzero_word_masks=15605
  range_query_ratio_over_events=2.471184
  scheduled_ratio_over_events=0.993120
  word_xor_ratio_over_events=0.995439
  nonzero_word_ratio_over_events=0.087002

N=10^7, max_prime=13:
  pi_obtido=664579, pi_esperado=664579
  baseline_toggle_events=1794348
  range_queries=4443809
  empty_range_queries=2653375
  range_pruned_chunk_terms=2653375
  scheduled_chunk_terms=1790434
  destination_word_xor_ops=1791734
  destination_nonzero_word_masks=155595
  range_query_ratio_over_events=2.476559
  scheduled_ratio_over_events=0.997819
  word_xor_ratio_over_events=0.998543
  nonzero_word_ratio_over_events=0.086714
  range_prune_ratio=0.597095

N=10^7, max_prime=23:
  pi_obtido=664579, pi_esperado=664579
  baseline_toggle_events=1598568
  range_queries=3960043
  scheduled_chunk_terms=1595422
  destination_word_xor_ops=1596477
  destination_nonzero_word_masks=155545
  range_query_ratio_over_events=2.477244
  scheduled_ratio_over_events=0.998032
  word_xor_ratio_over_events=0.998692
  nonzero_word_ratio_over_events=0.097303
```

Controle com roda menor:

```text
N=10^7, max_prime=5:
  pi_obtido=664579, pi_esperado=664579
  effective_period_lcm=960
  progression_terms=7904
  progression_chunk_storage=2941040
  implicit_chunk_terms=6029565
  scheduled_chunk_terms=2442615
  destination_word_xor_ops=2445247
  destination_nonzero_word_masks=155742
  range_query_ratio_over_events=1.200239
  scheduled_ratio_over_events=0.996832
  word_xor_ratio_over_events=0.997906
  nonzero_word_ratio_over_events=0.063558
```

Interpretação:

1. A recorrência em `word_idx` é correta: preserva `pi(N)` em todas as
   configurações testadas.
2. A poda global por faixa remove cerca de `59,7%` dos termos implícitos, mas
   essa poda custa consultar todos os chunks armazenados. Para `max_prime=13`
   e `N=10^7`, isso significa `2,476559x` o baseline.
3. Os termos efetivamente agendados continuam colados no baseline:
   `scheduled_ratio_over_events=0,997819` em `N=10^7`.
4. A representação final por palavras continua compacta:
   `destination_nonzero_word_masks/baseline ~= 0,087`.
5. Portanto, o gargalo não é mais calcular `base(x)` nem localizar o bloco. O
   gargalo é transformar as contribuições quadráticas em paridade de palavra
   sem enumerar cada termo agendado.

## Pivotagem da Recorrência em `word_idx`

Manter:

```text
agenda global por destino word_idx;
acumulação XOR em word masks por bloco;
diagnóstico separado entre range_queries, scheduled_terms e nonzero_word_masks.
```

Não seguir:

```text
iterar cada k de cada progressão+chunk, mesmo com segunda diferença;
esperar ganho apenas por pular termos fora de [0,N];
consultar todos os chunks armazenados quando storage_ratio_over_events > 1.
```

Novo caminho recomendado:

```text
calcular a paridade por palavra destino:
  para cada intervalo de 64 lanes, determinar quantos k de cada progressão
  satisfazem c*(x0+kL)^2 + y2 dentro do intervalo;
  usar limites quadráticos/floor-sqrt ou resíduos locais para produzir a
  lane_mask final sem emitir cada scheduled_chunk_term.
```

Critério de sucesso futuro:

```text
word_parity_queries ~= destination_nonzero_word_masks;
word_parity_queries/baseline <= 0.15 em N=10^7;
range_query_ratio_over_events < 1;
pi(N) correto;
sem SPF, sem divisor por candidato e sem lista de representações.
```

## Resultado Consultas de Paridade por Palavra

Validação:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_word_parity_queries_v1.py
```

A hipótese testada foi mudar a unidade de trabalho para:

```text
(progressão, chunk, word_idx destino)
```

Para cada palavra de 64 lanes, o protótipo resolve por desigualdade
quadrática quais `k` da progressão podem contribuir. A versão ainda itera as
pré-imagens `k` dentro da palavra para montar a `lane_mask`; isso foi mantido
como custo residual explícito, não como otimização.

Resultados:

```text
N=10^5, max_prime=13:
  pi_obtido=9592, pi_esperado=9592
  baseline_toggle_events=17926
  word_range_queries=17664
  nonempty_word_queries=17664
  word_preimage_terms=17664
  word_query_xor_ops=17664
  destination_nonzero_word_masks=1563
  word_query_ratio_over_events=0.985384
  nonzero_word_ratio_over_events=0.087192

N=10^6, max_prime=13:
  pi_obtido=78498, pi_esperado=78498
  baseline_toggle_events=179363
  word_range_queries=178545
  nonempty_word_queries=178545
  word_preimage_terms=178545
  word_query_xor_ops=178545
  destination_nonzero_word_masks=15605
  word_query_ratio_over_events=0.995439
  nonzero_word_ratio_over_events=0.087002

N=10^7, max_prime=13:
  pi_obtido=664579, pi_esperado=664579
  baseline_toggle_events=1794348
  word_range_queries=1791734
  nonempty_word_queries=1791734
  word_preimage_terms=1791734
  word_query_xor_ops=1791734
  destination_nonzero_word_masks=155595
  word_query_ratio_over_events=0.998543
  nonzero_word_ratio_over_events=0.086714

Controle N=10^5, max_prime=5:
  pi_obtido=9592, pi_esperado=9592
  baseline_toggle_events=24465
  word_range_queries=23958
  word_preimage_terms=23958
  destination_nonzero_word_masks=1563
  word_query_ratio_over_events=0.979277
  nonzero_word_ratio_over_events=0.063887
```

Red team operacional:

```text
N=10^6, max_prime=5:
  pi_obtido=78498, pi_esperado=78498
  baseline_toggle_events=244932
  word_range_queries=183758337
  nonempty_word_queries=243314
  word_preimage_terms=243314
  destination_nonzero_word_masks=15614
  word_query_ratio_over_events=750.242259
  nonempty_word_query_ratio_over_events=0.993394
  nonzero_word_ratio_over_events=0.063748
```

Esse caso tem runs multi-termo e mostrou que a versão ingênua por palavra
explode: ela varre muitas palavras atravessadas pela parábola antes de possuir
uma fórmula fechada de paridade.

Interpretação:

1. A identidade por palavra é correta: reconstrói `pi(N)` em todas as escalas
   concluídas.
2. Para a roda útil `max_prime=13`, todos os runs seguem singleton até
   `10^7`; por isso `word_range_queries`, `word_preimage_terms` e
   `word_query_xor_ops` coincidem com a agenda termo-a-termo.
3. A compactação real continua depois do XOR:
   `destination_nonzero_word_masks/baseline ~= 0,087`.
4. A versão ingênua de consulta por palavra não alcança o critério
   `word_query_ratio <= 0,15`; em `10^7` ficou em `0,998543`.

## Pivotagem da Paridade por Palavra

Manter:

```text
word_idx/lane_mask como alvo correto de agregação;
desigualdades quadráticas para localizar pré-imagens;
comparação direta contra ground truth pi(N).
```

Não seguir:

```text
varrer todas as palavras atravessadas por cada progressão+chunk;
montar lane_mask enumerando k dentro da palavra;
esperar ganho antes de explorar uma fórmula fechada ou tabela CRT de paridade.
```

Novo caminho recomendado:

```text
construir uma função de paridade fechada por lane:
  P(word, lane, classe) =
    paridade de # { k : c*(x0+kL)^2 + y2 = 64*word + lane }

ou, equivalentemente:
  P(word, lane, classe) =
    paridade de soluções quadráticas restritas por row_mask CRT.
```

Teste mínimo:

```text
para N pequeno, escolher uma classe/progressão e uma palavra;
calcular lane_mask por enumeração;
calcular a mesma lane_mask por resíduos quadráticos/floor-sqrt;
exigir igualdade bit a bit antes de integrar ao crivo.
```

## Resultado Fórmula Inversa por Lane

Validação:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_formula_inversa_v1.py
```

A hipótese testada foi calcular a `lane_mask` por inversão local. Para cada
lane:

```text
n = 64*word + lane
```

e para cada `y²` vivo no chunk, o protótipo resolve:

```text
forma 1: x² = (n - y²)/4
forma 2: x² = (n - y²)/3
forma 3: x² = (n + y²)/3
```

Depois verifica se `x` é raiz inteira e satisfaz a progressão
`x = x0 + kL`. Essa fórmula não enumera `k`, mas ainda varre `y²` por lane.

Resultados:

```text
N=10^5, max_prime=13:
  pi_obtido=9592, pi_esperado=9592
  reference_mismatches=0
  baseline_toggle_events=17926
  inverse_word_queries=17664
  inverse_lane_checks=1130248
  inverse_y_square_checks=1164457
  inverse_progression_residue_checks=337193
  inverse_progression_residue_survivors=17926
  inverse_sqrt_checks=17926
  inverse_hits=17926
  destination_nonzero_word_masks=1563
  inverse_word_query_ratio_over_events=0.985384
  inverse_y_square_ratio_over_events=64.959110
  inverse_progression_residue_survival_rate=0.053162
  inverse_sqrt_ratio_over_events=1.000000
  inverse_hit_ratio_over_events=1.000000
  nonzero_word_ratio_over_events=0.087192

N=10^6, max_prime=13:
  pi_obtido=78498, pi_esperado=78498
  baseline_toggle_events=179363
  inverse_word_queries=178545
  inverse_lane_checks=11426880
  inverse_y_square_checks=11537664
  inverse_progression_residue_checks=3350053
  inverse_progression_residue_survivors=179363
  inverse_sqrt_checks=179363
  inverse_hits=179363
  destination_nonzero_word_masks=15605
  inverse_word_query_ratio_over_events=0.995439
  inverse_y_square_ratio_over_events=64.325775
  inverse_progression_residue_survival_rate=0.053540
  inverse_sqrt_ratio_over_events=1.000000
  nonzero_word_ratio_over_events=0.087002

N=10^7, max_prime=13:
  pi_obtido=664579, pi_esperado=664579
  baseline_toggle_events=1794348
  inverse_word_queries=1791734
  inverse_lane_checks=114670976
  inverse_y_square_checks=115021248
  inverse_progression_residue_checks=33425383
  inverse_progression_residue_survivors=1794348
  inverse_sqrt_checks=1794348
  inverse_hits=1794348
  destination_nonzero_word_masks=155595
  inverse_word_query_ratio_over_events=0.998543
  inverse_y_square_ratio_over_events=64.101974
  inverse_progression_residue_survival_rate=0.053682
  inverse_sqrt_ratio_over_events=1.000000
  inverse_hit_ratio_over_events=1.000000
  nonzero_word_ratio_over_events=0.086714

Controle N=10^5, max_prime=5:
  pi_obtido=9592, pi_esperado=9592
  baseline_toggle_events=24465
  inverse_word_queries=23958
  inverse_y_square_checks=1604011
  inverse_progression_residue_checks=472754
  inverse_progression_residue_survivors=24465
  inverse_sqrt_checks=24465
  inverse_hits=24465
  inverse_y_square_ratio_over_events=65.563499
  inverse_progression_residue_survival_rate=0.051750
  inverse_sqrt_ratio_over_events=1.000000
```

Interpretação:

1. A fórmula inversa por lane é exata nas escalas testadas.
2. `reference_mismatches=0` em `10^5` mostra igualdade bit a bit contra a
   agenda anterior de palavra.
3. `inverse_hits/baseline=1` confirma que a inversão recupera exatamente os
   eventos Atkin filtrados pelo CRT.
4. O filtro necessário `x² ≡ x0² (mod L)` derruba as raízes inteiras de
   `~18,6x` para `1x` o baseline.
5. O custo residual ainda é alto e estável: cerca de `64x` checagens de `y²`
   por evento.
6. A rota, nesta forma, não é algoritmo competitivo. Ela é um oráculo local
   correto para validar qualquer compressão futura de `lane_mask`.

## Pivotagem da Fórmula Inversa

Manter:

```text
equações inversas por forma;
teste bit a bit contra a agenda de palavra;
inverse_hits como controle de equivalência com eventos Atkin.
```

Não seguir:

```text
varrer 64 lanes por word_query;
varrer y² por lane;
usar raiz inteira por candidato lane/y² como núcleo do motor.
```

Novo caminho recomendado:

```text
trocar a inversão escalar lane/y² por máscaras modulares:
  para cada chunk, pré-computar masks de lanes onde n ± y² é divisível por c;
  depois testar se o quociente é quadrado apenas nos lanes sobreviventes;
  procurar uma forma de substituir isqrt por tabela/resíduo em janelas locais.
```

Critério de sucesso futuro:

```text
inverse_y_square_ratio_over_events < 1;
inverse_sqrt_ratio_over_events < 0.2;
pi(N) correto;
reference_mismatches=0 em amostras bit a bit.
```

## Resultado Congruência Direta de Lanes

Validação:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_lane_mask_congruencia_direta_v1.py
```

A hipótese testada foi combinar a congruência da progressão com a forma
quadrática, gerando diretamente os lanes possíveis:

```text
formas 1/2: n ≡ y² + c*x0² (mod cL)
forma 3:   n ≡ c*x0² - y² (mod cL)
```

Assim, para cada `(progressão, chunk, word, y²)`, o protótipo calcula os lanes
candidatos por aritmética modular, sem varrer os 64 lanes.

Resultados:

```text
N=10^5, max_prime=13:
  pi_obtido=9592, pi_esperado=9592
  reference_mismatches=0
  baseline_toggle_events=17926
  word_queries=17664
  y_offset_queries=18199
  candidate_lanes=17926
  sqrt_checks=17926
  hits=17926
  destination_nonzero_word_masks=1563
  y_offset_query_ratio_over_events=1.015229
  candidate_lane_ratio_over_events=1.000000
  sqrt_ratio_over_events=1.000000
  nonzero_word_ratio_over_events=0.087192

N=10^6, max_prime=13:
  pi_obtido=78498, pi_esperado=78498
  baseline_toggle_events=179363
  word_queries=178545
  y_offset_queries=180276
  candidate_lanes=179363
  sqrt_checks=179363
  hits=179363
  destination_nonzero_word_masks=15605
  y_offset_query_ratio_over_events=1.005090
  candidate_lane_ratio_over_events=1.000000
  sqrt_ratio_over_events=1.000000
  nonzero_word_ratio_over_events=0.087002

N=10^7, max_prime=13:
  pi_obtido=664579, pi_esperado=664579
  baseline_toggle_events=1794348
  word_queries=1791734
  y_offset_queries=1797207
  candidate_lanes=1794348
  sqrt_checks=1794348
  hits=1794348
  destination_nonzero_word_masks=155595
  y_offset_query_ratio_over_events=1.001593
  candidate_lane_ratio_over_events=1.000000
  sqrt_ratio_over_events=1.000000
  nonzero_word_ratio_over_events=0.086714

Controle N=10^5, max_prime=5:
  pi_obtido=9592, pi_esperado=9592
  baseline_toggle_events=24465
  y_offset_queries=25068
  candidate_lanes=24465
  sqrt_checks=24465
  hits=24465
  y_offset_query_ratio_over_events=1.024647
```

Interpretação:

1. A congruência direta remove a varredura de `64` lanes.
2. A igualdade bit a bit continua válida em `10^5`.
3. O número de candidatos cai para exatamente os eventos Atkin:
   `candidate_lane_ratio_over_events=1`.
4. A razão `y_offset_query_ratio_over_events` tende a `1`, não a `0`.
5. Portanto, essa é a forma aritmeticamente limpa da agenda termo-a-termo, mas
   ainda não é ganho assintótico.

## Pivotagem da Congruência Direta

Manter:

```text
congruências n ≡ y² + c*x0² (mod cL);
congruência n ≡ c*x0² - y² (mod cL);
uso como normal form exata dos eventos Atkin/CRT.
```

Não seguir:

```text
esperar que congruência direta reduza eventos;
contar y_offset_queries como ganho assintótico;
usar isqrt por candidato como motor final.
```

Novo caminho recomendado:

```text
substituir eventos por agregação de muitos y²/classe de uma vez:
  para cada word, calcular XOR das classes y² que caem nos mesmos lanes
  por congruência, antes de visitar cada y² individual.
```

Critério de sucesso futuro:

```text
agregated_y_class_queries/baseline <= 0.2;
candidate_lane_ratio_over_events < 0.5;
pi(N) correto;
reference_mismatches=0 em N pequeno.
```

## Resultado Entropia dos `word masks`

Validação:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_wordmask_entropy_v1.py
```

A hipótese testada foi verificar se a compactação final por word masks:

```text
word_idx -> lane_mask de 64 bits antes do square_clear
```

possui baixa diversidade ou periodicidade CRT explorável. Se os masks
repetissem por `word_idx mod P`, poderíamos trocar eventos por uma tabela ou
transformada por classes.

Resultados:

```text
N=10^5, max_prime=13:
  pi_obtido=9592, pi_esperado=9592
  word_count=1563
  nonzero_word_count=1563
  unique_nonzero_masks=1559
  mask_entropy_bits=10.604984
  nonzero_word_ratio_over_events=0.087192
  unique_nonzero_ratio_over_nonzero_words=0.997441
  period=15:  majority_accuracy=0.011516
  period=64:  majority_accuracy=0.040947
  period=105: majority_accuracy=0.067179
  period=420: majority_accuracy=0.268714

N=10^6, max_prime=13:
  pi_obtido=78498, pi_esperado=78498
  word_count=15626
  nonzero_word_count=15605
  unique_nonzero_masks=14320
  mask_entropy_bits=13.740224
  nonzero_word_ratio_over_events=0.087002
  unique_nonzero_ratio_over_nonzero_words=0.917655
  period=64:  majority_accuracy=0.005440
  period=105: majority_accuracy=0.011007
  period=420: majority_accuracy=0.028606

N=10^7, max_prime=13:
  pi_obtido=664579, pi_esperado=664579
  word_count=156251
  nonzero_word_count=155595
  unique_nonzero_masks=80599
  mask_entropy_bits=15.475665
  nonzero_mask_entropy_bits=15.501552
  nonzero_word_ratio_over_events=0.086714
  unique_nonzero_ratio_over_nonzero_words=0.518005
  period=64:    majority_accuracy=0.004250
  period=105:   majority_accuracy=0.005062
  period=420:   majority_accuracy=0.008371
  period=15015: majority_accuracy=0.098591

Controle N=10^5, max_prime=5:
  pi_obtido=9592, pi_esperado=9592
  unique_nonzero_masks=1561
  unique_nonzero_ratio_over_nonzero_words=0.998720
```

Interpretação:

1. A compactação final `nonzero_word_count/baseline ~= 0,087` é real.
2. Ela não se traduz em baixa diversidade: em `10^7`, ainda existem `80599`
   masks não nulos distintos.
3. Períodos CRT pequenos não predizem os masks: `majority_accuracy` fica
   abaixo de `1%` para períodos `64`, `105` e `420` em `10^7`.
4. O período `15015` tem `~9,9%` de acurácia, mas possui `15015` classes para
   `156251` words; é tabela grande, não lei curta.
5. Portanto, a camada final é compacta como bitmap, mas não como dicionário
   periódico simples.

## Pivotagem da Entropia dos Masks

Manter:

```text
word masks finais como alvo de saída/popcount;
medição de diversidade e periodicidade antes de propor tabelas;
nonzero_word_ratio como métrica de compressão pós-XOR.
```

Não seguir:

```text
tabela por word_idx mod 64/105/420;
compressão por dicionário simples de masks;
assumir que 0.087x de words implica gerador 0.087x de eventos.
```

Novo caminho recomendado:

```text
se houver nova tentativa, ela precisa atuar antes da entropia final:
  ou transformada CRT que calcule XOR sem gerar eventos;
  ou abandono da rota Atkin/CRT como candidata a ganho assintótico prático
  contra primesieve.
```

Critério de sucesso futuro:

```text
majority_accuracy por período curto > 0.8;
ou transformada que gere masks com custo <= unique_nonzero_masks;
pi(N) correto.
```

## Resultado Escopos de Cancelamento XOR

Validação:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_xor_cancellation_scopes_v1.py
```

A hipótese testada foi localizar onde os eventos Atkin cancelam por paridade:

```text
evento bruto
  -> máscara local por (progressão, chunk, word)
  -> máscara por (forma, word)
  -> máscara global por word
```

Resultados:

```text
N=10^5, max_prime=13:
  pi_obtido=9592, pi_esperado=9592
  baseline_toggle_events=17926
  raw_candidate_lanes=17926
  local_query_popcount_sum=17926
  form_word_popcount_sum=9862
  global_word_popcount_sum=9862
  local_cancellation_rate=0.000000
  form_scope_cancellation_rate=0.449849
  global_scope_cancellation_rate=0.000000

N=10^6, max_prime=13:
  pi_obtido=78498, pi_esperado=78498
  baseline_toggle_events=179363
  raw_candidate_lanes=179363
  local_query_popcount_sum=179363
  form_word_popcount_sum=81065
  global_word_popcount_sum=81065
  local_cancellation_rate=0.000000
  form_scope_cancellation_rate=0.548039
  global_scope_cancellation_rate=0.000000

N=10^7, max_prime=13:
  pi_obtido=664579, pi_esperado=664579
  baseline_toggle_events=1794348
  raw_candidate_lanes=1794348
  local_query_count=1791734
  local_query_popcount_sum=1794348
  form_word_nonzero_count=372990
  form_word_popcount_sum=685392
  global_word_nonzero_count=155595
  global_word_popcount_sum=685392
  local_cancellation_rate=0.000000
  form_scope_cancellation_rate=0.618027
  global_scope_cancellation_rate=0.000000
  nonzero_word_ratio_over_events=0.086714

Controle N=10^5, max_prime=5:
  pi_obtido=9592, pi_esperado=9592
  baseline_toggle_events=24465
  local_query_popcount_sum=24465
  form_word_popcount_sum=10493
  global_word_popcount_sum=10493
  form_scope_cancellation_rate=0.571102
```

Interpretação:

1. Não há cancelamento local por `(progressão, chunk, word)`.
2. Todo cancelamento relevante ocorre dentro do escopo `(forma, word)`.
3. Não houve cancelamento adicional entre formas nas escalas testadas:
   `global_scope_cancellation_rate=0`.
4. Em `10^7`, o escopo `(forma, word)` remove `61,8%` dos eventos.
5. Isso muda o alvo da transformada: ela deve calcular a paridade por forma e
   word, não por word global nem por chunk local.

## Pivotagem por Escopo de Cancelamento

Manter:

```text
escopo (forma, word) como primeiro ponto real de compressão;
medição separada de local/form/global;
forma como dimensão obrigatória da transformada CRT.
```

Não seguir:

```text
agregação local por chunk;
agregação global entre formas;
tabela por word mask final sem preservar a forma.
```

Novo caminho recomendado:

```text
para cada forma e word, calcular lane_mask por soma XOR de todos os x/y²
compatíveis, usando classes CRT, sem emitir eventos individuais.
```

Critério de sucesso futuro:

```text
form_word_queries/baseline <= 0.25;
form_word_popcount_sum correto;
pi(N) correto;
reference_mismatches=0 em N pequeno.
```

## Resultado Entropia por `(forma, word)`

Validação:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form_word_entropy_v1.py
```

Após localizar que o cancelamento ocorre dentro do escopo `(forma, word)`, este
teste mediu o limite ideal de um oráculo que gerasse diretamente uma máscara
por `(forma, word)` não nulo e a diversidade dessas máscaras.

Resultados:

```text
N=10^5, max_prime=13:
  pi_obtido=9592, pi_esperado=9592
  baseline_toggle_events=17926
  form_word_nonzero_count=4284
  unique_form_word_masks=1022
  ideal_form_word_query_ratio_over_events=0.238982
  unique_form_word_ratio_over_nonzero=0.238562
  form1_unique_masks=903
  form2_unique_masks=110
  form3_unique_masks=114

N=10^6, max_prime=13:
  pi_obtido=78498, pi_esperado=78498
  baseline_toggle_events=179363
  form_word_nonzero_count=40086
  unique_form_word_masks=2214
  ideal_form_word_query_ratio_over_events=0.223491
  unique_form_word_ratio_over_nonzero=0.055231
  form1_unique_masks=2094
  form2_unique_masks=120
  form3_unique_masks=118

N=10^7, max_prime=13:
  pi_obtido=664579, pi_esperado=664579
  baseline_toggle_events=1794348
  form_word_nonzero_count=372990
  unique_form_word_masks=3044
  form_word_popcount_sum=685392
  global_word_nonzero_count=155595
  ideal_form_word_query_ratio_over_events=0.207869
  unique_form_word_ratio_over_nonzero=0.008161
  form_word_popcount_ratio_over_events=0.381973
  form1_nonzero=145330
  form2_nonzero=113871
  form3_nonzero=113789
  form1_unique_masks=2924
  form2_unique_masks=120
  form3_unique_masks=120

Controle N=10^5, max_prime=5:
  pi_obtido=9592, pi_esperado=9592
  ideal_form_word_query_ratio_over_events=0.177478
  unique_form_word_ratio_over_nonzero=0.249655
  form1_unique_masks=964
  form2_unique_masks=116
  form3_unique_masks=116
```

Interpretação:

1. O escopo `(forma, word)` é o primeiro alvo com ganho ideal real:
   `0,207869x` dos eventos em `10^7`.
2. A diversidade nesse escopo é baixa em escala: apenas `3044` masks distintos
   para `372990` pares `(forma, word)` não nulos em `10^7`.
3. As formas 2 e 3 são altamente estruturadas: ficam em `~120` masks distintos
   em `10^6` e `10^7`.
4. A forma 1 é o gargalo: `2924` dos `3044` masks únicos vêm dela em `10^7`.
5. A próxima decomposição deve tratar forma 1 separadamente das formas 2/3.

## Pivotagem por Forma

Manter:

```text
escopo (forma, word) como alvo de compressão;
dicionário/transformada separados por forma;
formas 2/3 como subproblema mais promissor.
```

Não seguir:

```text
tratar as três formas como uma massa única;
buscar periodicidade simples por word_idx para todos os masks;
abandonar o escopo form-word sem testar formas 2/3 isoladas.
```

Novo caminho recomendado:

```text
testar se forms 2/3 podem ser geradas por tabela pequena de masks:
  identificar chave mínima para escolher uma das ~120 masks;
  medir se a chave depende de word_idx mod P, bloco, ou classe CRT de x.
```

Critério de sucesso futuro:

```text
forms_2_3_dictionary_accuracy > 0.99;
custo forms_2_3 <= form_word_nonzero_count(forms_2_3);
forma 1 analisada separadamente.
```

## Resultado Chaves para Masks das Formas 2 e 3

Validacao:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_mask_keys_v1.py
```

Hipotese testada:

```text
as formas 2/3 possuem somente ~120 masks distintos;
talvez uma chave simples por word/classe consiga selecionar o mask correto.
```

Foram testadas chaves por:

```text
word_idx mod P;
(word_idx mod P, block_idx mod B);
(word_idx mod P, banda);
(word_idx mod P, floor(sqrt((64w+63)/3)) mod R);
(word_idx mod P, floor(sqrt(64w/3)) mod R);
(word_idx mod P, quociente da fase sqrt por active_W mod R).
```

Resultados principais:

```text
N=10^5, max_prime=13:
  pi_obtido=9592, pi_esperado=9592
  form2_unique_masks=110
  form3_unique_masks=114
  melhor chave exata: acuracia=1.0, key_ratio=1.0
  melhor chave compacta form2: wmod21_band16, acuracia=0.318248
  melhor chave compacta form3: wmod21_band16, acuracia=0.326277

N=10^6, max_prime=13:
  pi_obtido=78498, pi_esperado=78498
  form2_unique_masks=120
  form3_unique_masks=118
  melhor chave exata: acuracia=1.0, key_ratio=1.0
  melhor chave compacta form2: wmod105_sqrt3lo16, acuracia=0.316802
  melhor chave compacta form3: wmod210_sqrt3hi8, acuracia=0.315966

N=10^7, max_prime=13:
  pi_obtido=664579, pi_esperado=664579
  form2_nonzero=113871
  form3_nonzero=113789
  form2_unique_masks=120
  form3_unique_masks=120
  melhor chave exata: wmod15015_band16, acuracia=1.0, key_ratio=1.0
  melhor chave quase exata: wmod15015_sqrt3lo420, acuracia=0.993659,
    key_ratio=0.992483
  melhor chave compacta form2: wmod420_sqrt3lo60, acuracia=0.389186,
    key_ratio=0.219608
  melhor chave compacta form3: wmod420_sqrt3hi60, acuracia=0.389291,
    key_ratio=0.219722
```

Interpretacao:

1. A baixa diversidade dos masks nas formas 2/3 e real, mas nao e selecionada
   por uma chave simples de destino.
2. As chaves com acuracia alta sao quase injetivas: `key_ratio` perto de `1`.
   Isso equivale a memorizar cada word e nao reduz granularidade.
3. A melhor chave compacta em `10^7` fica em apenas `~38,9%` de acuracia. Ela
   ainda mistura em media `~3,56` masks por chave, com ate `11` masks por chave.
4. A coordenada barata por fase `sqrt` ajuda pouco: melhora o compacto de
   `~36,8%` para `~38,9%`, insuficiente para virar gerador.
5. O gargalo mudou de "existe compressao?" para "qual coordenada interna
   explica a escolha do mask?". O destino `word_idx` e sua fase quadratica nao
   carregam informacao suficiente.

## Pivotagem das Chaves Simples

Manter:

```text
formas 2/3 como subproblema separado;
escopo (forma, word) como oraculo-alvo;
medir key_ratio_over_samples para evitar memorizar word por word.
```

Nao seguir:

```text
chaves simples baseadas apenas em word_idx, bloco, banda ou sqrt do destino;
tabelas quase injetivas com key_ratio proximo de 1;
criterio de acuracia sem custo de chave.
```

Novo caminho recomendado:

```text
adicionar uma coordenada de pre-imagem, nao apenas de destino:
  classe/fibra do conjunto de x que contribui para a word;
  assinatura dos intervalos de k em x = x0 + kL;
  paridade de contagem por familia de y^2 dentro da word;
  ou transformada curta por fibras de x/y^2 antes de reduzir para lane_mask.
```

Critério de sucesso futuro:

```text
acuracia >= 0.99;
key_ratio_over_samples <= 0.25;
pi(N) correto;
validado em 10^6 e 10^7.
```

## Resultado Coordenada de Pré-Imagem `(x² mod 64, y² mod 64)`

Validação:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_preimage_keys_v1.py
```

Hipótese testada:

```text
para as formas 2/3, a lane final é determinada por uma assinatura de
pré-imagem:

  forma 2: lane = 3*x² + y² (mod 64)
  forma 3: lane = 3*x² - y² (mod 64)

Logo, a paridade das classes (x² mod 64, y² mod 64) pode ser agregada antes de
materializar lane_mask.
```

Resultados:

```text
N=10^5, max_prime=13:
  pi_obtido=9592, pi_esperado=9592
  qpair64_fold_mismatches=0
  form2: qpair64 accuracy=1.000000, key_ratio=0.464964
  form3: qpair64 accuracy=1.000000, key_ratio=0.735766
  melhor compacto form2: qpair32 accuracy=0.794161, key_ratio=0.216058
  melhor compacto form3: qpair16_hits_mod8 accuracy=0.445985, key_ratio=0.200000

N=10^6, max_prime=13:
  pi_obtido=78498, pi_esperado=78498
  qpair64_fold_mismatches=0
  form2: qpair64 accuracy=1.000000, key_ratio=0.131449
  form3: qpair64 accuracy=1.000000, key_ratio=0.423283

N=10^7, max_prime=13:
  pi_obtido=664579, pi_esperado=664579
  qpair64_fold_mismatches=0
  preimage_hit_count=870021
  form2_nonzero=113871
  form3_nonzero=113789
  form2_unique_masks=120
  form3_unique_masks=120
  form2: qpair64 accuracy=1.000000, key_count=2881,
    key_ratio=0.025301
  form3: qpair64 accuracy=1.000000, key_count=21947,
    key_ratio=0.192875
  form2 qpair32: accuracy=0.715547, key_ratio=0.005945
  form3 qpair32: accuracy=0.774767, key_ratio=0.088005
```

Interpretação:

1. A coordenada de pré-imagem `qpair64 = paridade(x² mod 64, y² mod 64)`
   determina exatamente o `lane_mask` das formas 2/3 nas escalas testadas.
2. Diferente das chaves de destino, `qpair64` fica compacta em `10^7`:
   `2,53%` das samples da forma 2 e `19,29%` da forma 3.
3. O resultado ainda não é algoritmo competitivo, porque a validação constrói
   a assinatura enumerando pré-imagens. O avanço é identificar o objeto certo
   a ser gerado por agregação/CRT.
4. A redução de `qpair64` para `qpair32` perde exatidão: `71,6%` na forma 2 e
   `77,5%` na forma 3 em `10^7`. Portanto o módulo 64 não é detalhe acidental;
   ele preserva a informação de lane.
5. A forma 3 é estruturalmente mais cara que a forma 2: em `10^7`, precisa
   `21947` assinaturas contra `2881` da forma 2, apesar de ambas terem `120`
   masks finais.

## Anomalia Detectada

**Contexto:** troca de chave de destino por assinatura de pré-imagem nas formas
2/3.

**O que era esperado:** como as formas 2 e 3 têm aproximadamente `120` masks
distintos cada, a assinatura `qpair64` poderia ter custo parecido nas duas.

**O que foi observado:** em `10^7`, a forma 3 precisa `21947` assinaturas
`qpair64`, enquanto a forma 2 precisa apenas `2881`, embora ambas sejam exatas
e tenham `120` masks finais.

**Por que isso é estranho:** a diferença não aparece na entropia final dos
masks; ela aparece na multiplicidade das pré-imagens que colapsam para os
mesmos masks. Isso sugere assimetria antes da projeção para lanes.

**Possíveis explicações:**

1. Efeito de borda da forma `3x² - y²`, que impõe janelas de pré-imagem menos
   homogêneas que `3x² + y²`.
2. Artefato da assinatura escolhida: `qpair64` preserva detalhes que a forma 3
   cancela depois.
3. Estrutura real: a forma 3 pode exigir uma transformada diferente, talvez
   por diferença de conjuntos quadráticos em vez de soma.

**Teste para distinguir:** medir distribuição de multiplicidades
`qpair64 -> mask` separada por forma e tentar uma normalização por simetria
`y² -> -y² mod 64` ou por famílias de borda.

**Nível:** anomalia significativa para o próximo passo.

## Pivotagem para Transformada de Pré-Imagem

Manter:

```text
qpair64 como coordenada-alvo para formas 2/3;
fold qpair64 -> lane_mask como identidade exata;
key_ratio_over_samples como controle contra memorização;
forma 3 como caso separado.
```

Não seguir:

```text
chaves de destino puras;
redução para qpair16/qpair32 como substituto exato;
documentar qpair64 como avanço algorítmico sem gerar a assinatura agregadamente.
```

Novo caminho recomendado:

```text
gerar qpair64 por agregação CRT:
  para cada word e forma, calcular paridade das classes (x² mod 64, y² mod 64)
  sem enumerar cada hit;
  depois aplicar fold modular para obter lane_mask.
```

Critério de sucesso futuro:

```text
qpair64_fold_mismatches=0;
pi(N) correto;
custo para gerar qpair64 < preimage_hit_count;
validado em 10^6 e 10^7;
forma 3 com tratamento próprio se continuar assimétrica.
```

## Resultado Agregação qpair64 por Intervalos de `k`

Validação:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_qpair64_agregado_k_v1.py
```

Hipótese testada:

```text
gerar qpair64 sem enumerar cada hit individual:

  para cada termo x = x0 + kL e word destino,
  calcular diretamente o intervalo permitido de y²;
  extrair y_residue_mask;
  aplicar qpair64 ^= y_residue_mask << ((x² mod 64) * 64).
```

Resultados com `chunk_words=1`:

```text
N=10^5:
  pi_obtido=9592, pi_esperado=9592
  total_qpair_mismatches=0
  total_fold_mismatches=0
  total_reference_hits=8707
  total_nonzero_interval_xors=8586
  total_interval_xor_ratio_over_hits=0.986103

N=10^6:
  pi_obtido=78498, pi_esperado=78498
  total_qpair_mismatches=0
  total_fold_mismatches=0
  total_reference_hits=87003
  total_nonzero_interval_xors=86624
  total_interval_xor_ratio_over_hits=0.995644

N=10^7:
  pi_obtido=664579, pi_esperado=664579
  total_qpair_mismatches=0
  total_fold_mismatches=0
  total_reference_hits=870021
  total_nonzero_interval_xors=868809
  total_interval_xor_ratio_over_hits=0.998607
  form2_interval_xor_ratio_over_hits=0.999305
  form3_interval_xor_ratio_over_hits=0.997857
```

Controle com chunks maiores em `N=10^6`:

```text
chunk_words=2: total_interval_xor_ratio_over_hits=0.994931
chunk_words=4: total_interval_xor_ratio_over_hits=0.994035
chunk_words=8: total_interval_xor_ratio_over_hits=0.993885
```

Interpretação:

1. A agregação por intervalo é exata: `qpair_mismatches=0`, `fold_mismatches=0`
   e `pi(N)` correto nas três escalas.
2. Porém ela não reduz granularidade de forma relevante. Em `10^7`, usa
   `868809` operações de intervalo contra `870021` hits enumerados:
   economia de apenas `0,14%`.
3. A razão piora com a escala testada: `0,986 -> 0,9956 -> 0,9986`. Isso
   indica que, nessa organização, quase todo intervalo de `y²` contém apenas
   um resíduo útil.
4. Chunks maiores não resolvem: em `10^6`, `chunk_words=8` ainda fica em
   `0,993885`.
5. A forma 3 continua separável, mas aqui ela não é o maior problema: tanto
   forma 2 quanto forma 3 ficam próximas de `1 hit por intervalo`.

## Pivotagem da Agregação por `k`

Manter:

```text
qpair64 como assinatura exata;
fold qpair64 -> lane_mask como identidade;
validador agregado como referência de corretude.
```

Não seguir:

```text
um intervalo por termo k;
apenas aumentar chunk_words esperando ganho;
chamar a geração agregada atual de ganho assintótico.
```

Novo caminho recomendado:

```text
subir a agregação para classes CRT/famílias de k:
  contar paridade de k por classe x² mod 64 em uma faixa quadrática;
  combinar com y_residue_mask por transformada XOR;
  evitar criar um intervalo separado para cada k.
```

Critério de sucesso futuro:

```text
qpair_mismatches=0;
pi(N) correto;
total_interval_or_class_ops/reference_hits <= 0.75;
medir forma 2 e forma 3 separadamente.
```

## Resultado Classes CRT/Famílias de `k` por Faixa Quadrática

Validação:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_qpair64_classes_k_v1.py
```

Hipótese testada:

```text
para cada y² vivo no chunk e cada word destino, contar diretamente a paridade
dos k em x = x0 + kL que satisfazem:

  forma 2: word_low <= 3(x0+kL)^2 + y² <= word_high
  forma 3: word_low <= 3(x0+kL)^2 - y² <= word_high

Se mais de um k cair na mesma word para o mesmo y², a assinatura qpair64 pode
ser gerada por família de k em vez de hit individual.
```

Resultados com `chunk_words=1`:

```text
N=10^5:
  pi_obtido=9592, pi_esperado=9592
  total_qpair_mismatches=0
  total_fold_mismatches=0
  total_reference_hits=8707
  total_y_class_checks=8856
  total_nonzero_k_ranges=8707
  total_nonzero_range_ratio_over_hits=1.000000

N=10^6:
  pi_obtido=78498, pi_esperado=78498
  total_qpair_mismatches=0
  total_fold_mismatches=0
  total_reference_hits=87003
  total_y_class_checks=87528
  total_nonzero_k_ranges=87003
  total_nonzero_range_ratio_over_hits=1.000000

N=10^7:
  pi_obtido=664579, pi_esperado=664579
  total_qpair_mismatches=0
  total_fold_mismatches=0
  total_reference_hits=870021
  total_y_class_checks=871695
  total_nonzero_k_ranges=870021
  total_nonzero_range_ratio_over_hits=1.000000
  form2_nonzero_range_ratio_over_hits=1.000000
  form3_nonzero_range_ratio_over_hits=1.000000
```

Controle com chunks maiores em `N=10^6`:

```text
chunk_words=2:
  total_y_check_ratio_over_hits=1.037550
  total_nonzero_range_ratio_over_hits=1.000000

chunk_words=4:
  total_y_check_ratio_over_hits=1.080503
  total_nonzero_range_ratio_over_hits=1.000000

chunk_words=8:
  total_y_check_ratio_over_hits=1.234417
  total_nonzero_range_ratio_over_hits=1.000000
```

Interpretação:

1. A inversão por faixa quadrática em `k` é correta: `qpair_mismatches=0`,
   `fold_mismatches=0` e `pi(N)` correto.
2. Ela não compacta. Em todos os casos testados, cada faixa não vazia contém
   exatamente um `k`: `nonzero_k_ranges/reference_hits = 1.0`.
3. Chunks maiores pioram a métrica de checagens, porque aumentam o número de
   `y²` candidatos sem criar famílias de `k`.
4. Isto explica por que a agregação por intervalo de `k` falhou: dentro de uma
   word de 64 lanes, a parábola em `x0+kL` salta longe demais para dois termos
   `k` caírem no mesmo destino com o mesmo `y²`.

Justificativa estrutural:

```text
L = lcm(active_modulus, chunk_bits)
chunk_bits >= 64
logo L >= 64.

Para formas 2/3:
  Δ(3x²) = 3[(x+L)² - x²] = 6xL + 3L² >= 3L² >= 12288.

Como uma word tem largura 64, a mesma classe y² não pode receber dois k
adjacentes dentro da mesma word.
```

Portanto, a compactação por famílias de `k` **intra-word** está bloqueada por
geometria da escala. A família só pode aparecer se o destino for ampliado para
faixas de várias words/blocos, ou se a agregação for feita antes de fixar a
word.

## Pivotagem das Famílias de `k`

Manter:

```text
qpair64 como assinatura exata;
inversão por desigualdade quadrática como ferramenta de validação;
explicação geométrica do bloqueio intra-word.
```

Não seguir:

```text
contagem de famílias de k dentro de uma única word;
chunks maiores como solução para famílias de k;
tentativas adicionais que preservem word de 64 lanes como destino fixo.
```

Novo caminho recomendado:

```text
agregar qpair64 em bandas de várias words:
  calcular paridade de k por classe x² mod 64 para uma faixa de words;
  só depois projetar para lane_mask por word;
  medir se o custo por banda cai abaixo dos hits antes de materializar words.
```

Critério de sucesso futuro:

```text
qpair_mismatches=0;
pi(N) correto;
band_class_ops/reference_hits <= 0.75;
sem crescimento explosivo de armazenamento por banda.
```

## Resultado Bandas Multi-Word

Validação:

```text
codigo/objetivos/obj_1_geracao_primos/validacoes/validar_atkin_crt_form23_qpair64_bandas_multiword_v1.py
```

Hipótese testada:

```text
se uma word de 64 lanes é estreita demais para conter múltiplos k da mesma
família, então bandas de muitas words poderiam permitir compactar hits por
família (forma, grupo, chunk, y², banda).
```

Resultados:

```text
N=10^5, max_prime=13:
  band_words=64:
    pi_obtido=9592
    total_reference_hits=8707
    total_band_hits_by_count=8707
    total_nonzero_k_ranges=8707
    total_multi_k_ranges=0
    total_nonzero_range_ratio_over_hits=1.000000
  band_words=256:
    total_multi_k_ranges=0
    total_nonzero_range_ratio_over_hits=1.000000
  band_words=1024:
    total_multi_k_ranges=0
    total_nonzero_range_ratio_over_hits=1.000000

N=10^6, max_prime=13:
  band_words=16384:
    pi_obtido=78498
    total_reference_hits=87003
    total_band_hits_by_count=87003
    total_nonzero_k_ranges=87003
    total_multi_k_ranges=0
    total_nonzero_range_ratio_over_hits=1.000000
  band_words=200000:
    total_multi_k_ranges=0
    total_nonzero_range_ratio_over_hits=1.000000

N=10^7, max_prime=13:
  band_words=16384:
    pi_obtido=664579
    total_reference_hits=870021
    total_band_hits_by_count=870021
    total_nonzero_k_ranges=870021
    total_multi_k_ranges=0
    total_nonzero_range_ratio_over_hits=1.000000
  band_words=200000:
    total_multi_k_ranges=0
    total_nonzero_range_ratio_over_hits=1.000000
```

Controle com domínio menor:

```text
N=10^6, max_prime=5:
  active_W=60
  band_words=16384:
    pi_obtido=78498
    total_reference_hits=133374
    total_band_hits_by_count=133374
    total_multi_k_ranges=0
    total_nonzero_range_ratio_over_hits=1.000000
  band_words=200000:
    total_multi_k_ranges=0
    total_nonzero_range_ratio_over_hits=1.000000
```

Interpretação:

1. Bandas multi-word também não criaram famílias de `k` no domínio atual.
2. Mesmo uma banda maior que todo o intervalo até `10^7` não produziu
   `multi_k_ranges`.
3. O motivo é mais forte que a largura da word: para `max_prime=13`, a
   progressão usa `L=6720` e o salto mínimo da forma quadrática é
   `3L² = 135475200`, maior que `10^7`.
4. O controle `max_prime=5` também falha: `L=960`, logo `3L²=2764800`,
   ainda maior que `10^6`.
5. Portanto, dentro do intervalo testado, cada família `(grupo, y²)` tem no
   máximo um `k` útil. A compressão por famílias de `k` está bloqueada até a
   escala passar do salto quadrático do domínio ativo.

## Critério de Morte da Hipótese — Famílias de `k`

**Hipótese:** bandas multi-word permitem reduzir eventos agrupando múltiplos
`k` da mesma família.

**Critério de morte atingido:** em `N=10^7`, mesmo `band_words=200000` gerou
`total_multi_k_ranges=0` e `nonzero_range_ratio=1.0`.

**Conclusão:** abandonar famílias de `k` como mecanismo de ganho no domínio
atual `max_prime=13`, enquanto `N << 3L²`.

**Novo caminho recomendado:**

```text
preservar qpair64 como assinatura exata, mas gerar a assinatura por famílias
de y²/resíduos ou por álgebra linear sobre F₂, não por famílias de k.
```

**Teste mínimo seguinte:**

```text
medir posto/núcleo da transformação linear qpair64 -> lane_mask e procurar uma
projeção menor que preserve os 120 masks observados das formas 2/3.
```

## Mapa de Adjacências Atualizado

**Abordagem atual:** Atkin/CRT segmentado, com contribuições quadráticas
agregadas por word masks.

| Área adjacente | Conexão potencial | Já tentado? | Teste mínimo |
| -------------- | ----------------- | ----------- | ------------ |
| Consultas de alcance em parábolas discretas | computar paridade de pré-imagens de `c*(x0+kL)^2 + y²` por intervalo de 64 lanes | Parcial | protótipo por palavra destino usando desigualdades quadráticas |
| Transformadas sobre grupos produto CRT | agregar contribuições por classe residual antes de expandir para lanes | Parcial | pequena transformada `(resíduo, lane)` contra bitmap ground truth |
| Teoria da informação / compressão XOR | medir entropia dos word masks finais contra eventos gerados | Não | histograma de masks finais e custo de codificação/paridade |
| Geometria de números em faixas curtas | contar pontos de formas quadráticas em caixas finas sem enumerar pontos | Não | comparar contagem por floor-sqrt com enumeração em blocos pequenos |
| Transformada de pré-imagem qpair64 | calcular paridade de `(x² mod 64, y² mod 64)` por CRT antes do lane_mask | Parcial | gerar qpair64 agregado e comparar com assinatura enumerada |

**Adjacência mais promissora:** transformada de pré-imagem `qpair64`.
**Por que não foi explorada ainda:** a pesquisa estava usando coordenadas do
destino; a validação atual mostrou que o objeto certo vive no domínio das
pré-imagens.
**O que seria necessário para testar:** um validador que gere `qpair64` por
classes CRT/intervalos de `k`, sem enumerar cada evento, e compare contra a
assinatura enumerada.

## Red Team

**Risco principal:** contar classes nao basta. Mesmo que a densidade caia como
`1/log B`, ainda falta uma enumeracao real que gere toggles sem custo `W^2`.

**Risco de originalidade:** isto pode estar proximo da organizacao ja usada
em Atkin-Bernstein. A frente deve tratar o resultado como ponte e nao como
descoberta original ate comparar com a literatura/implementacao conhecida.

**Conclusao R1:** seguir para validacao fatorada. Se ela passar, a proxima
frente deve ser um gerador de toggles por restricoes locais, nao uma tabela
global de residues.
