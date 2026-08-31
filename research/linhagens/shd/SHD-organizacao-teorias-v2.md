---
id: SHD-organizacao-teorias-v2
tipo_documento: governanca.decisao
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
> - **origem legada:** `obsidian/brain/shared/teorias/organizacao_teorias_v2.md`
> - **digest da origem:** `ecbe84677406e64b…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema

---
# Organização das Teorias Compartilhadas — v2

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computação formado pela Universidade Federal do Pará.
> Esta versão deixa a raiz de `obsidian/brain/shared/teorias` focada em documentos canônicos e move o material bruto para legado consultável.
> Validação computacional: `validar_organizacao_teorias.py`.

---

## 1. Estrutura adotada

```text
obsidian/brain/shared/teorias/
├── organizacao_teorias_v2.md
├── dominios_primoriais_v2.md
├── dna_primorial_tabela4_v2.md
├── serie_geometrica_primorial_v3.md
├── contribuicoes_originais_v1.md
├── validar_organizacao_teorias.py
├── validar_contribuicoes_originais.py
└── legado/
    └── 2026-05-08_pre_reorganizacao/
        ├── *.md
        └── fundamentos/*.md
```

Critério:

1. A raiz contém documentos refeitos, consolidados ou operacionais.
2. O legado preserva os documentos antigos sem apagar informação.
3. O validador confirma que o legado existe e que as versões canônicas cobrem os blocos principais.

---

## 2. Documentos canônicos na raiz

| Documento | Função |
|---|---|
| `dominios_primoriais_v2.md` | Consolida domínios primoriais, DP, zona segura, intrusos, bridge e bootstrap. |
| `dna_primorial_tabela4_v2.md` | Consolida Tabela 4, DNA primorial, portais de conjugação e geometria multidimensional. |
| `serie_geometrica_primorial_v3.md` | Consolida a relação cascata primorial, série geométrica, Produto de Euler e verificação computacional. |
| `contribuicoes_originais_v1.md` | Extrai as contribuições originais internas da pesquisa, com status, risco de precedência e aplicações. |
| `organizacao_teorias_v2.md` | Mapa da reorganização e ordem de leitura. |
| `validar_organizacao_teorias.py` | Validação de integridade documental. |
| `validar_contribuicoes_originais.py` | Validação editorial e computacional das contribuições extraídas. |

---

## 3. Legado preservado

Pasta:

```text
legado/2026-05-08_pre_reorganizacao/
```

### 3.1. Fundamentos

| Legado | Uso |
|---|---|
| `legado/2026-05-08_pre_reorganizacao/fundamentos/fundamentos.md` | Base conceitual antiga. |
| `legado/2026-05-08_pre_reorganizacao/fundamentos/algoritmos_classicos.md` | Algoritmos clássicos e testes de primalidade. |
| `legado/2026-05-08_pre_reorganizacao/fundamentos/estado_da_arte.md` | Panorama antigo do estado da arte. |
| `legado/2026-05-08_pre_reorganizacao/fundamentos/euler-riemann.md` | Produto de Euler, zeta e RH. |
| `legado/2026-05-08_pre_reorganizacao/fundamentos/base_de_tudo_harmonica_primos.md` | Harmônica, Euler e conexão com bases primoriais. |

### 3.2. Estrutura primorial e vazio

| Legado | Canônico ou próximo passo |
|---|---|
| `legado/2026-05-08_pre_reorganizacao/descobertas_dp.md` | Consolidado em `dominios_primoriais_v2.md`. |
| `legado/2026-05-08_pre_reorganizacao/descobertas_dp2.md` | Consolidado em `dominios_primoriais_v2.md`. |
| `legado/2026-05-08_pre_reorganizacao/dominios_primoriais.md` | Substituído por `dominios_primoriais_v2.md`. |
| `legado/2026-05-08_pre_reorganizacao/tabela4.md` | Consolidado em `dna_primorial_tabela4_v2.md`. |
| `legado/2026-05-08_pre_reorganizacao/dna_primorial_tabela4.md` | Duplicata exata de `tabela4.md`; consolidado em `dna_primorial_tabela4_v2.md`. |
| `legado/2026-05-08_pre_reorganizacao/geometria_tabela4.md` | Absorvido em `dna_primorial_tabela4_v2.md`. |
| `legado/2026-05-08_pre_reorganizacao/serie_geometrica_primorial.md` | Absorvido em `serie_geometrica_primorial_v3.md`. |
| `legado/2026-05-08_pre_reorganizacao/serie_geometrica_primorial_v2.md` | Absorvido em `serie_geometrica_primorial_v3.md`. |
| `legado/2026-05-08_pre_reorganizacao/teoria_do_vazio.md` | Próximo candidato a documento canônico próprio. |
| `legado/2026-05-08_pre_reorganizacao/vazio.md` | Fonte exploratória para a futura teoria do vazio consolidada. |
| `legado/2026-05-08_pre_reorganizacao/cascata_primorial.md` | Próximo candidato a fusão com domínios ou documento canônico separado. |
| `legado/2026-05-08_pre_reorganizacao/triangulo_primorial.md` | Próximo candidato a documento canônico sobre coeficientes. |
| `legado/2026-05-08_pre_reorganizacao/teoria_ondas.md` | Próximo candidato a documento canônico sobre ondas/spokes. |

### 3.3. Análises e aplicações

| Legado | Próximo passo |
|---|---|
| `legado/2026-05-08_pre_reorganizacao/analise_linear_dominio.md` | Fundir com uma futura teoria algorítmica do domínio primorial. |
| `legado/2026-05-08_pre_reorganizacao/algoritmo_motor_EM.md` | Manter como nota técnica até validação de avanço. |
| `legado/2026-05-08_pre_reorganizacao/impacto_algoritmos.md` | Revisar contra o LOG antes de promover qualquer ideia algorítmica. |
| `legado/2026-05-08_pre_reorganizacao/sintese_motor_primos.md` | Fonte para uma futura síntese do motor primorial. |
| `legado/2026-05-08_pre_reorganizacao/mapeamento_objetivos.md` | Fonte para mapa de objetivos 2 e 3. |
| `legado/2026-05-08_pre_reorganizacao/analise_trajetoria_N.md` | Fonte para documento sobre trajetória de N. |
| `legado/2026-05-08_pre_reorganizacao/hipoteses_N_primorial.md` | Fonte para hipóteses sobre N. |
| `legado/2026-05-08_pre_reorganizacao/tres_caminhos_sintese.md` | Fonte para síntese CRT/Fourier/zeta. |

---

## 4. Ordem de leitura atual

1. `dominios_primoriais_v2.md`
2. `dna_primorial_tabela4_v2.md`
3. `serie_geometrica_primorial_v3.md`
4. `contribuicoes_originais_v1.md`
5. `legado/2026-05-08_pre_reorganizacao/fundamentos/fundamentos.md`
6. `legado/2026-05-08_pre_reorganizacao/fundamentos/algoritmos_classicos.md`
7. `legado/2026-05-08_pre_reorganizacao/teoria_do_vazio.md`
8. `legado/2026-05-08_pre_reorganizacao/cascata_primorial.md`
9. `legado/2026-05-08_pre_reorganizacao/triangulo_primorial.md`
10. `legado/2026-05-08_pre_reorganizacao/analise_linear_dominio.md`
11. `legado/2026-05-08_pre_reorganizacao/impacto_algoritmos.md`

---

## 5. Próxima etapa recomendada

Refazer em versões canônicas separadas, nesta ordem:

1. `teoria_do_vazio_v2.md`: fundir `teoria_do_vazio.md` e `vazio.md`.
2. `cascata_primorial_v2.md`: separar o que é teoria original da parte que converge para crivo conhecido.
3. `triangulo_primorial_v2.md`: consolidar coeficientes, simetrias e função geradora.
4. `teoria_algoritmica_dominio_v1.md`: unir `analise_linear_dominio.md`, `impacto_algoritmos.md` e `sintese_motor_primos.md`, com alertas do LOG.
5. `fundamentos_primos_v1.md`: refazer fundamentos com referências verificáveis e sem duplicidade.

---

## 6. Alertas

- O legado é fonte de consulta, não versão recomendada para continuação.
- Qualquer promoção de ideia algorítmica precisa passar pelo LOG de pesquisa antes de virar implementação.
- As conexões com zeta/RH nos canônicos atuais são hipóteses/ponte teórica, não prova final da Hipótese de Riemann.
- O validador garante integridade editorial, não verdade matemática.

---

## 7. Validação

Execute:

```bash
python3 obsidian/brain/shared/teorias/validar_organizacao_teorias.py
python3 obsidian/brain/shared/teorias/validar_contribuicoes_originais.py
```

O script verifica:

- presença dos documentos canônicos na raiz;
- presença dos documentos legados na pasta `legado/2026-05-08_pre_reorganizacao`;
- duplicidade exata entre `tabela4.md` e `dna_primorial_tabela4.md` dentro do legado;
- cobertura dos marcadores principais nas versões canônicas.
- estrutura e checagens computacionais das contribuições originais extraídas.
