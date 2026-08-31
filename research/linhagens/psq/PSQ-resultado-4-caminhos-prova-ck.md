---
id: PSQ-resultado-4-caminhos-prova-ck
tipo_documento: estudo.relatorio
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
> - **origem legada:** `obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/resultado_4_caminhos_prova_Ck.md`
> - **digest da origem:** `4f7a5f6c59936ddb…`
> - **o original declara:** *"Status:** PARCIALMENTE VIÁVEL — requer decomposição de Vaughan"* · *"Status:** PROMISSOR — precisa do "método de dispersão" de Linnik"* · *"Status:** MELHOR CANDIDATO — incondicional, framework existente (MR-Tao 2019)"* · *"Status:** GAP TÉCNICO — refinamento via esparsidade pode funcionar"*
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
# Resultado: 4 Caminhos Teóricos para C_k = O(k log k)
## Pesquisa de Guilherme Farias Lima
## Data: 14 de Maio de 2026 | Nível de Rigor: R2 (Teórico-Exploratório)

---

## Resumo dos 4 Caminhos

### Caminho 1: Harper / Halász (Distância Pretentiosa)
- **Mecanismo:** Todo chi != chi_0 mod P_k# tem D(Lambda, chi) >= c * sqrt(log log N)
- **Resultado potencial:** C_k = O(polylog N) — muito forte
- **Obstáculo:** Lambda(n) não é bounded; Halász exige |f| <= 1
- **Status:** PARCIALMENTE VIÁVEL — requer decomposição de Vaughan

### Caminho 2: Montgomery-Vaughan (Large Sieve + Vaughan)
- **Mecanismo:** Decompor Lambda em somas tipo I + tipo II, explorar CRT
- **Resultado potencial:** C_k = O(k log k)
- **Obstáculo:** Cauchy-Schwarz ingênuo recupera apenas o bound trivial
- **Status:** PROMISSOR — precisa do "método de dispersão" de Linnik

### Caminho 3: Matomäki-Radziwiłł (Cancelamento Típico)
- **Mecanismo:** Funções multiplicativas bounded cancelam em quase todos os intervalos
- **Resultado potencial:** C_k = o(phi(q)) incondicional
- **Obstáculo:** Adaptação de "intervalos curtos" para "progressões aritméticas"
- **Status:** MELHOR CANDIDATO — incondicional, framework existente (MR-Tao 2019)

### Caminho 4: Decomposição Tensorial Direta (CRT + Bonami-Beckner)
- **Mecanismo:** Se Lambda tem grau 1 no grupo produto, C_k <= 9
- **Resultado potencial:** C_k = O(1) (se grau 1)
- **Obstáculo:** Grau real de Lambda é k, dando bound 9^k (inútil)
- **Status:** GAP TÉCNICO — refinamento via esparsidade pode funcionar

## Recomendação: Caminho Híbrido 2+4

Combinar:
1. Decomposição de Vaughan (Caminho 2) para separar Lambda
2. Bonami-Beckner (Caminho 4) para termos tipo I (grau 1 → C <= 9)
3. Large Sieve + CRT (Caminho 2) para termos tipo II (bilineares)

## Próximo Passo Concreto

Implementar computacionalmente a decomposição de Vaughan para S(chi) mod P_k#:
- Verificar se termos tipo I dominam (validaria caminho híbrido)
- Medir C_k^(tipo I) vs C_k^(tipo II) separadamente

## Referências-Chave

1. Granville, Soundararajan. "Pretentious multiplicative functions and an inequality for the zeta-function" (CRM, 2007)
2. Harper, Granville, Soundararajan. "A new proof of Halász's theorem" (Compositio, 2019)
3. Matomäki, Radziwiłł. "Multiplicative functions in short intervals" (Annals, 2016)
4. Matomäki, Radziwiłł, Tao. "Fourier uniformity..." (Inventiones, 2019)
5. O'Donnell. "Analysis of Boolean Functions" (Cambridge, 2014) — Thm 9.22 (Bonami-Beckner)
6. Montgomery, Vaughan. "Multiplicative Number Theory I" (Cambridge, 2007)
