---
id: CCL-resumo
tipo_documento: sintese.relatorio_final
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
> - **origem legada:** `obsidian/brain/concluidas/coordenadas_primoriais/RESUMO.md`
> - **digest da origem:** `389f1367b7d5f133…`
> - **o original declara:** *"Status:** CONCLUÍDO | 58 resultados, 6 teoremas, 13 caminhos | LOG: 202KB"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `interpretacao`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Coordenadas Primoriais — Resumo Final

> **Status:** CONCLUÍDO | 58 resultados, 6 teoremas, 13 caminhos | LOG: 202KB

---

## Principais Descobertas

| # | Descoberta | Tipo |
|---|------------|:----:|
| 1 | **Dual Endereço/Odômetro**: $(c_1,...,c_{k-1})$ = spoke, $c_k$ = giro | Teórico |
| 2 | **48 tuplas vivas = φ(210)**, CV=1.6% (uniforme) | Verificado |
| 3 | **Cascata nos contadores**: $g_0(s,p) = -s \cdot W^{-1} \bmod p$ — zero erros | **Provado** |
| 4 | **Cascata ≡ Eratóstenes+roda30** (isomorfos) — NÃO reimplementar | Teórico |
| 5 | **Entropia**: decai harmonicamente $\sim 1/p$; I(spoke; primo) ≈ 0 bits | Verificado |
| 6 | **Ponteiros**: Pearson(hits, primos) = -0.662, Cohen's d = 3.35 | Verificado |
| 7 | **Hiperplanos lineares**: compostos = soluções de equações mod $p$ | **Provado** |
| 8 | **Resíduos independentes (CRT)**: 8 hipóteses verificadas | Verificado |
| 9 | **Carries mixed-radix**: 99.1% dos primos consecutivos mudam de spoke | Verificado |
| 10 | **J2 REFUTADA**: dispersão 0.752 (subdisperso), Moiré determinístico | Verificado |
| 11 | **6 Teoremas formais** (T1–T6): hiperplano, odômetro, rotação, complemento, cascata | **Provados** |
| 12 | **Previsão exata de gaps impossível** com informação local (H=3.8 bits) | Teórico |

## 13 Caminhos Explorados

| # | Caminho | Resultado | Status |
|---|---------|-----------|:------:|
| C1 | Cascata Acelerada | 98.2% redução vs trial division | ✅ |
| C2 | Entropia do Odômetro | Decaimento harmônico ~1/p | ✅ |
| C3 | Geometria dos Gaps | R²=0.44, ponteiros explicam 44% | ✅ |
| C4 | Motor Cascata | Isomorfo a Eratóstenes — NÃO implementar | ⚠️ |
| C5 | Ponte Zeta-Odômetro | Primos dominam 890×, zeros inconclusivos | ⚠️ |
| C6 | Predição Probabilística | MAE=6.65, impossível exato | ✅ |
| C7 | Lógica dos Coeficientes | 8 hipóteses, 4 confirmadas | ✅ |
| C8 | Ponte Binômio↔Coeficientes | Contagem↔Geometria↔Álgebra unificados | ✅ |
| C9 | Carries Mixed-Radix | Acoplamento entre níveis | ✅ |
| C10 | Assinatura Hiperplanos | load/dead/collision como features | ✅ |
| C11 | Dança dos Hiperplanos | J2 refutada, Moiré determinístico | ✅ |
| C12-13 | Zeta nas Janelas | Sinal instável — inconclusivo | ⚠️ |

## Inovações

1. **Sistema de coordenadas primoriais** como linguagem unificadora dos 6 objetivos
2. **Hiperplanos lineares** — compostos são soluções de equações lineares no espaço de coeficientes
3. **Cascata = Eratóstenes** — prova de isomorfismo que evitou reimplementação desnecessária
4. **Ponteiros no odômetro** — convergência de ponteiros explica massacres e gaps grandes
5. **3 documentos formais** (Doc 1–3) + Preprint v0.2 + Dashboard HTML interativo

## Desafios / Limitações

- **C4 (Motor Cascata)**: isomorfo a Eratóstenes — não há ganho algorítmico real
- **C5 (Ponte Zeta)**: zeros da zeta dominam por 890× sobre primos no sinal — demasiado ruidoso
- **C12-13 (Zeta nas Janelas)**: sinal instável, inconclusivo
- **Previsão exata impossível**: entropia H=3.8 bits impede determinismo local
- **Carries**: acoplamento entre níveis dificulta análise nível-a-nível

## Arquivos-chave
- `LOG_PESQUISA.md` — 202KB, registro exaustivo de 58 resultados
- `caminhos_investigacao.md` — 6 caminhos com priorização
- `derivacao_ponte_multiplicativa_aditiva.md` — tentativa de fechar Lacuna 1
- `prova_assintotica_Ck_tensorial.md` — tentativa de fechar Lacuna 2
- `codigos/` — 27 scripts JS/Python
