---
id: IPR-h5b-null-grau-preservado-beta
tipo_documento: investigacao.hipoteses
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-10
atualizado_em: 2026-08-10
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/hipoteses/H5b_null_grau_preservado_beta.md`
> - **digest da origem:** `7593e6b015bacd2e…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `hipotese_experimental`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: exp04_null_grau_preservado.js

---
# H5b — Null grau-preservado separa efeito de graus de efeito k-ádico (beta)

## Autor

Guilherme Farias Lima

## Status

~~Hipótese (predição falseável registrada ANTES do experimento — §33)~~
**REFUTADA (2026-07-17), com reversão de sinal** — ver desfecho no fim deste arquivo
e `validacoes/exp04_null_grau_preservado_resultado.md`.

## Nível de Rigor

R1 (teste exploratório com controle grau-preservado + 20 realizações)

## Contexto

O Exp02 mostrou excesso de cliques do TCG_n vs G(n,p_edge), mas o modelo nulo
G(n,p) só preserva **densidade de arestas**, não a **sequência de graus**. O Exp03
derivou analiticamente que o excesso vem da restrição k-ádica "no máximo 1 elemento
por primo" (dependência positiva entre as C(k,2) arestas), e **previu** o comportamento
sob um null grau-preservado.

## Hipótese Central

Se o excesso de cliques do TCG_n fosse apenas heterogeneidade de graus (hubs: o
vértice 1 universal e primos de grau alto), **então** um grafo aleatório com a **mesma
sequência de graus** reproduziria o perfil de cliques do TCG_n em todo k. **Porque**
a restrição "1 por primo" é k-ádica e não é redutível a graus (função de 2 vértices),
espera-se que o null grau-preservado **absorva** o excesso em k=2,3 mas **não** em k≥5.

## Predição (registrada antes do experimento — do Exp03 §5)

Ao rodar o null grau-preservado (double-edge swap, 20 realizações) para n=30,40,50:

- **k=2,3:** razão N_k(TCG)/⟨N_k(null)⟩ ≈ 1 (o cone do vértice 1 e os hubs são
  reproduzidos pela sequência de graus). z-score pequeno.
- **k≥5:** razão > 1 com significância (z > 2) — o excesso k-ádico **sobrevive**.

## Critério de Sucesso

A hipótese H5-aritmética é **apoiada** se, para k≥5 (onde ⟨N_k(null)⟩ > 0), a razão
for > 1 com z > 2 na maioria das escalas, **e** a razão em k=2,3 for próxima de 1
(absorção). Isto separa positivamente o efeito aritmético do efeito de graus.

## Critério de Morte da Hipótese

**Hipótese:** o excesso de cliques do TCG_n é de origem aritmética (k-ádica), não de graus.
**Critério de morte:** abandonar/rebaixar a interpretação aritmética do H5 se o null
grau-preservado **eliminar** o excesso em k≥5 (razão ≈ 1, z < 2). Nesse caso o excesso
seria explicado inteiramente pela sequência de graus.
**Número máximo de tentativas antes de pivotar:** 1 (o teste é decisivo por construção).
**Sinal mínimo para continuar:** razão > 1 e z > 2 em k≥5 em pelo menos 1 escala.
**Custo estimado de continuar:** baixo (<10s de compute).

## Validação Computacional

- Arquivo: `codigo/exp04_null_grau_preservado.js`
- Método nulo: double-edge swap (Maslov–Sneppen) preservando exatamente a sequência de graus.
- Controle interno (§30): sequência de graus do null == TCG_n (ordenada); K4=[1,4,6,4,1]; ω(TCG_n)=π(n)+1.
- Estatística (§28): 20 realizações, ⟨N_k⟩ ± σ, min/max, z-score por k.
- Resultado: `validacoes/exp04_null_grau_preservado_resultado.md`

## Red Team (antecipado)

- **Risco de artefato:** double-edge swap mal-misturado poderia não randomizar o suficiente.
  Mitigação: 20·m tentativas de swap por realização + verificação de que a sequência de
  graus é idêntica e as arestas foram efetivamente reconfiguradas (contar swaps aceitos).
- **Risco de benchmark injusto:** agora o null é MAIS forte que o TCG (mesmos graus),
  então qualquer excesso remanescente é conservador, não inflado.
- **Explicação alternativa a descartar:** se k≥5 sobrevive, ainda poderia ser correlação
  de graus de 2ª ordem (assortatividade). Nota para follow-up, não para esta rodada.

## Limitações

- n ≤ 50 (enumeração exata). Não testa regime assintótico.
- Double-edge swap amostra o espaço de grafos com dada sequência de graus de forma
  aproximadamente uniforme, não exatamente uniforme.

## Próximos Testes

- Se sobreviver: medir se a razão em k≥5 cresce com n (assinatura de irredutibilidade k-ádica).
- Controle de 2ª ordem: null que preserve graus **e** assortatividade, para descartar
  a explicação alternativa acima.

---

## Desfecho (2026-07-17) — REFUTADA com reversão de sinal

O experimento (`codigo/exp04_null_grau_preservado.js`, 20 realizações, alvo de 20·m swaps
aceitos, ground truth PASSOU, graus verificados idênticos em todas as realizações) produziu
o **oposto** da predição: o null grau-preservado tem **MAIS** cliques que o TCG_n em todo
k≥3, em 3/3 escalas (n=30,40,50):

- Razão total N(TCG)/⟨N(null)⟩ = 0.454 (n=30), 0.273 (n=40), 0.168 (n=50) — **caindo com n**.
- Por k: razão decresce monotonicamente de ~0.95 (k=3) até <0.01 (k≥12); z até −24.
- Não é sub-mistura: razão estável (~0.45–0.51 em n=30) de 0.5m a 250m swaps aceitos (§32).

**Critério de morte atingido.** A interpretação aritmética do H5 ("a restrição k-ádica
gera excesso de cliques") está rebaixada: o excesso do Exp01/02 vs G(n,p) é atribuível à
**sequência de graus** do TCG_n. Condicionada aos graus, a restrição "no máximo 1 elemento
por primo" age como **déficit** de cliques — o oposto do que a predição do Exp03 §5 esperava.

**Reenquadramento honesto:** a sequência de graus do TCG_n é ela própria aritmética
(grau(v) ≈ n·φ-fração dos coprimos a v), então "graus explicam o excesso" não expulsa a
aritmética do quadro — mas move o objeto de interesse: (a) o déficit
δ_graus(k,n) = N_k(TCG)/⟨N_k(null)⟩ < 1 e sua escala com n; (b) por que a predição
qualitativa do Exp03 falhou (o modelo iid de Euler ignora que os hubs do null empilham
cliques livremente, enquanto a coprimalidade proíbe combinações entre múltiplos do mesmo primo).
