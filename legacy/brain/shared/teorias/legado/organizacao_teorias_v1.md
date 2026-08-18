# Organização das Teorias Compartilhadas — v1

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computação formado pela Universidade Federal do Pará.
> Este arquivo organiza os documentos de `obsidian/brain/shared/teorias` sem remover os originais.
> Validação computacional: `validar_organizacao_teorias.py`.

---

## 1. Critério de organização

Os documentos originais continuam como arquivo integral da pesquisa. A redução de duplicidade nesta versão é feita por três camadas:

1. **Documento canônico**: versão recomendada para leitura e continuidade.
2. **Fonte preservada**: documento antigo mantido para rastreabilidade.
3. **Validação por código**: script que verifica duplicidade exata, cobertura de arquivos e presença dos blocos principais nas versões canônicas.

---

## 2. Grupos canônicos

| Grupo | Canônico novo | Fontes preservadas | Motivo |
|---|---|---|---|
| Domínios Primoriais e DP | `dominios_primoriais_v2.md` | `descobertas_dp.md`, `descobertas_dp2.md`, `dominios_primoriais.md` | As duas partes de DP já foram fundidas em `dominios_primoriais.md`, mas a versão nova separa núcleo, aplicações, validações e alertas. |
| DNA Primorial / Tabela 4 | `dna_primorial_tabela4_v2.md` | `tabela4.md`, `dna_primorial_tabela4.md`, `geometria_tabela4.md` | `tabela4.md` e `dna_primorial_tabela4.md` são duplicatas exatas; `geometria_tabela4.md` é a interpretação geométrica do mesmo eixo. |
| Série Geométrica / Cascata | `serie_geometrica_primorial_v3.md` | `serie_geometrica_primorial.md`, `serie_geometrica_primorial_v2.md` | A v2 melhorou a exposição, mas a v1 preservava a seção de verificação computacional. A v3 junta as duas. |

---

## 3. Inventário organizado

### 3.1. Fundamentos e estado da arte

| Documento | Papel |
|---|---|
| `fundamentos/fundamentos.md` | Base conceitual: definição de primo, infinitude, distribuição, resíduos e Mertens. |
| `fundamentos/algoritmos_classicos.md` | Referência interna para divisão por tentativa, crivos, testes de primalidade e fluxo moderno. |
| `fundamentos/estado_da_arte.md` | Panorama de maior primo conhecido, primalidade em P, lacunas e problemas abertos. |
| `fundamentos/euler-riemann.md` | Ponte Produto de Euler, zeta e Hipótese de Riemann. |
| `fundamentos/base_de_tudo_harmonica_primos.md` | Harmônica, Euler, inversões e conexão com bases primoriais. |

### 3.2. Estrutura primorial central

| Documento | Papel |
|---|---|
| `dominios_primoriais_v2.md` | Canônico para domínios, zona segura, intrusos, bridge, bootstrap e alertas. |
| `dna_primorial_tabela4_v2.md` | Canônico para Tabela 4, DNA primorial, portais e geometria mista. |
| `serie_geometrica_primorial_v3.md` | Canônico para a identidade cascata-filtro contra série geométrica/anti-filtro. |
| `cascata_primorial.md` | Crivo construtivo por classificação modular hierárquica. |
| `triangulo_primorial.md` | Estrutura tipo Pascal dos coeficientes primoriais. |
| `teoria_ondas.md` | Interpretação em ondas diagonais e arquivos de validação do SpokeBit. |
| `teoria_do_vazio.md` | Versão consolidada sobre vazio, fração do vazio, fertilidade, zona segura e estrutura espectral. |
| `vazio.md` | Registro exploratório anterior da teoria do vazio, com achados e scripts associados. |

### 3.3. Análises algorítmicas e impacto

| Documento | Papel |
|---|---|
| `analise_linear_dominio.md` | Estudo do algoritmo linear no domínio primorial sem testar intrusos. |
| `algoritmo_motor_EM.md` | Motor + Euler-Maclaurin e autoavaliação de custo. |
| `impacto_algoritmos.md` | Efeitos do triângulo/binômio primorial nos algoritmos existentes. |
| `sintese_motor_primos.md` | Síntese do motor de primos e conexões internas. |
| `mapeamento_objetivos.md` | Mapeamento das descobertas para verificação de primalidade e fatoração. |

### 3.4. N, trajetórias e hipóteses

| Documento | Papel |
|---|---|
| `analise_trajetoria_N.md` | Trajetória de N, abordagens testadas e limites. |
| `hipoteses_N_primorial.md` | Hipóteses sobre N pela lente primorial e resultados-chave. |
| `tres_caminhos_sintese.md` | Síntese CRT, Fourier e zeta. |

### 3.5. Fontes preservadas por duplicidade

| Documento | Status |
|---|---|
| `descobertas_dp.md` | Fonte preservada da parte 1 de DP. Usar `dominios_primoriais_v2.md` para leitura canônica. |
| `descobertas_dp2.md` | Fonte preservada da parte 2 de DP. Usar `dominios_primoriais_v2.md` para leitura canônica. |
| `dominios_primoriais.md` | Fusão antiga das duas partes de DP. Usar `dominios_primoriais_v2.md` para continuidade. |
| `tabela4.md` | Duplicata exata de `dna_primorial_tabela4.md`. Usar `dna_primorial_tabela4_v2.md`. |
| `dna_primorial_tabela4.md` | Duplicata exata de `tabela4.md`. Usar `dna_primorial_tabela4_v2.md`. |
| `serie_geometrica_primorial.md` | Versão com seção de verificação computacional. Conteúdo absorvido em `serie_geometrica_primorial_v3.md`. |
| `serie_geometrica_primorial_v2.md` | Versão com melhor exposição conceitual. Conteúdo absorvido em `serie_geometrica_primorial_v3.md`. |

---

## 4. Ordem de leitura recomendada

1. `fundamentos/fundamentos.md`
2. `fundamentos/algoritmos_classicos.md`
3. `dominios_primoriais_v2.md`
4. `dna_primorial_tabela4_v2.md`
5. `serie_geometrica_primorial_v3.md`
6. `teoria_do_vazio.md`
7. `cascata_primorial.md`
8. `triangulo_primorial.md`
9. `analise_linear_dominio.md`
10. `impacto_algoritmos.md`
11. `mapeamento_objetivos.md`
12. `fundamentos/euler-riemann.md`

---

## 5. Alertas movidos para o fim da leitura

- O grupo `tabela4.md`/`dna_primorial_tabela4.md` contém trechos de registro de conversa e deve ser tratado como fonte bruta, não como versão final.
- `impacto_algoritmos.md` fala de SpokeBit/WaveMatrix. Pelo LOG de pesquisa, roda mod 30, Duff's device, `sieve[i] &= BIT_CONST` e sub-segmentação L1/L2 pertencem ao território do primesieve e não devem ser retomados como inovação.
- `serie_geometrica_primorial_v3.md` mantém afirmações de conexão com zeta/RH como ponte teórica e não como prova da Hipótese de Riemann.
- `dominios_primoriais_v2.md` preserva a estratégia Bridge como linha algorítmica, mas qualquer benchmark futuro precisa seguir as regras do LOG e comparar contra `primesieve_src/primesieve.exe`.

---

## 6. Validação

Execute:

```bash
python3 obsidian/brain/shared/teorias/validar_organizacao_teorias.py
```

O script verifica:

- duplicidade exata entre `tabela4.md` e `dna_primorial_tabela4.md`;
- presença de todos os documentos-fonte neste índice;
- cobertura dos marcadores principais em `dominios_primoriais_v2.md`, `dna_primorial_tabela4_v2.md` e `serie_geometrica_primorial_v3.md`;
- preservação da seção de verificação computacional da série geométrica na v3.
