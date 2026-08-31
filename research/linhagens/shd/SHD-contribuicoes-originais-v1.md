---
id: SHD-contribuicoes-originais-v1
tipo_documento: evidencia.dossie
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
> - **origem legada:** `obsidian/brain/shared/teorias/contribuicoes_originais_v1.md`
> - **digest da origem:** `fefd8dadbd8ac7ce…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: validar_contribuicoes_originais.py, zq4_mertens_bits.cpp, ponte_mat_cs.cpp, pnt_fita.cpp, cruzamento_completo.cpp

---
# Contribuições Originais da Pesquisa — v1

> Autoria da pesquisa: Guilherme Farias Lima, cientista da computação formado pela Universidade Federal do Pará.
> Este documento extrai contribuições registradas nos documentos canônicos e no legado de `obsidian/brain/shared/teorias`.
> Validação computacional: `validar_contribuicoes_originais.py`.

---

## Nota de escopo

Este arquivo não afirma ineditismo global. Como a regra ativa desta sessão é não usar browser, a classificação honesta é:

> **Contribuições originais dentro da pesquisa do Guilherme, com precedência externa ainda não verificada.**

Quando uma ideia toca técnicas conhecidas de crivos ou território do primesieve, isso é marcado como risco. A promoção de qualquer contribuição algorítmica para implementação deve consultar o `LOG_PESQUISA.md`.

---

## C01 — Sistema de coordenadas primorial mista

### Formulação limpa

Todo inteiro pode ser representado por uma decomposição greedy em bases primoriais:

$$N = c_mP_m\# + c_{m-1}P_{m-1}\# + \cdots + c_1 \cdot 2 + s$$

Na Tabela 4, para primos maiores que 2, a pesquisa registra a cauda:

$$P = c_mP_m\# + \cdots + c_2 \cdot 6 + c_1 \cdot 2 + 1$$

### O que é do projeto

A pesquisa do Guilherme usa essa decomposição como "DNA primorial": os coeficientes deixam de ser apenas representação numérica e passam a codificar restrições de coprimalidade, spoke e cauda modular.

### Validação computacional

- `validar_contribuicoes_originais.py`: verifica, em primos dentro de uma janela finita, que a semente final da decomposição por bases `[210, 30, 6, 2]` é 1.
- Fonte canônica: `dna_primorial_tabela4_v2.md`.

### Status

Validado em janela finita pelo validador desta versão; precisa de formalização geral se virar teorema.

### Risco de precedência

Representações em bases mistas são conhecidas em matemática. O ponto original da pesquisa é a aplicação sistemática às bases primoriais como coordenadas para spokes, portais e fatoração. Precedência externa específica não verificada nesta sessão.

### Aplicações

Objetivo 2, Objetivo 3, Objetivo 6.

---

## C02 — Portais de conjugação modular para compostos `30k+1`

### Formulação limpa

Se $N \equiv 1 \pmod{30}$ e $N = ab$, então:

$$
(a \bmod 30)(b \bmod 30) \equiv 1 \pmod{30}
$$

Nos spokes coprimos de 30, os pares não ordenados possíveis são:

```text
(1,1), (7,13), (11,11), (17,23), (19,19), (29,29)
```

### O que é do projeto

A pesquisa do Guilherme interpreta esses pares como portais de conjugação da Tabela 4: a cauda primorial dos fatores determina quais combinações podem gerar um composto no spoke 1 da Base 30.

### Validação computacional

- `validar_contribuicoes_originais.py`: enumera os units módulo 30 e confirma que os seis pares acima são exatamente os pares não ordenados cujo produto é 1.
- Fonte canônica: `dna_primorial_tabela4_v2.md`.

### Status

Validado para Base 30; generalização hierárquica para bases maiores é hipótese de trabalho documentada.

### Risco de precedência

A congruência multiplicativa módulo 30 é teoria modular padrão. A contribuição do projeto é a organização em portais de cauda da Tabela 4 e sua aplicação como restrição de busca. Precedência externa dessa linguagem não verificada.

### Aplicações

Objetivo 3, Objetivo 4.

---

## C03 — Anatomia dos domínios primoriais por intrusos

### Formulação limpa

Em um domínio $P_k\#$, depois de remover os múltiplos da base, restam:

- primos reais;
- compostos intra-vazio;
- intrusos, definidos por:

$$
P_k < p \leq \sqrt{P_{k+1}\#}
$$

Quantidade registrada:

$$
\#\text{intrusos} = \pi(\sqrt{P_{k+1}\#}) - \pi(P_k)
$$

### O que é do projeto

A pesquisa do Guilherme separa o domínio primorial em zona segura, ponte e lixo gerado por intrusos, criando uma taxonomia operacional para o DP.

### Validação computacional

- `validar_contribuicoes_originais.py`: recalcula candidatos, primos, lixo e intrusos para domínios pequenos e compara com a tabela canônica.
- Fonte canônica: `dominios_primoriais_v2.md`.

### Status

Validado para domínios pequenos; a fórmula dos intrusos é uma definição computável.

### Risco de precedência

Rodas primoriais e coprimalidade são conhecidas. A estrutura "domínio + intrusos + lixo intra-vazio" é a organização própria da pesquisa. Precedência externa não verificada.

### Aplicações

Objetivo 1, Objetivo 2, Objetivo 3.

---

## C04 — Zona segura e estratégia Bridge

### Formulação limpa

No domínio com base até $P_k$, qualquer candidato coprimo à base e menor que $P_{k+1}^2$ é primo. A razão é:

1. se um candidato composto $n$ tem $n < P_{k+1}^2$, então algum fator primo de $n$ é menor que $P_{k+1}$;
2. esses fatores já pertencem à base e foram removidos pela roda;
3. logo um candidato sobrevivente nessa faixa não pode ser composto.

A Bridge trata o intervalo entre $P_{k+1}^2$ e $P_k\#$ usando apenas intrusos.

### O que é do projeto

A pesquisa do Guilherme usa a zona segura como região de zero divisões e a Bridge como região de teste mínimo contra intrusos já conhecidos.

### Validação computacional

- `validar_contribuicoes_originais.py`: verifica a propriedade da zona segura em domínios pequenos.
- Fonte canônica: `dominios_primoriais_v2.md`.

### Status

Validado em janela finita; a demonstração acima cobre a propriedade da zona segura.

### Risco de precedência

A ideia de testar divisores até a raiz é clássica. A contribuição do projeto é encaixar isso na geometria dos domínios primoriais e na Bridge com intrusos. Precedência externa específica não verificada.

### Aplicações

Objetivo 1, Objetivo 2, Objetivo 3.

---

## C05 — Bootstrap auto-suficiente dos intrusos

### Formulação limpa

Para filtrar $P_{k+1}\#$, são necessários primos até:

$$
\sqrt{P_{k+1}\#}
$$

Como $P_{k+1}\# = P_k\#P_{k+1}$ e, para os níveis usados pela cascata, $P_{k+1} < P_k\#$, segue:

$$
\sqrt{P_{k+1}\#} < P_k\#
$$

Portanto os intrusos necessários para o próximo nível já estão abaixo do domínio anterior.

### O que é do projeto

A pesquisa do Guilherme usa essa desigualdade como mecanismo de auto-abastecimento da cascata: cada nível gera os primos necessários para filtrar o próximo.

### Validação computacional

- `validar_contribuicoes_originais.py`: verifica a desigualdade para os primeiros níveis primoriais.
- Fonte canônica: `dominios_primoriais_v2.md`.

### Status

Validado computacionalmente em níveis iniciais e apoiado pela desigualdade acima para os níveis em que $P_{k+1} < P_k\#$.

### Risco de precedência

O uso de raiz como limite de fatoração é clássico. O empacotamento como cadeia de bootstrap primorial é contribuição do projeto. Precedência externa não verificada.

### Aplicações

Objetivo 1, Objetivo 2.

---

## C06 — Construção recursiva por translação

### Formulação limpa

Se $Q$ é coprimo a $P_{k-1}\#$, então:

$$
Q + cP_{k-1}\# \equiv Q \pmod r
$$

para todo primo $r$ da base anterior. Assim, transladar spokes por múltiplos do primorial anterior preserva a coprimalidade contra a base anterior. O novo filtro local é o próximo primo incorporado.

### O que é do projeto

A pesquisa do Guilherme formula a geração do próximo domínio como replicação/translação de spokes, em vez de recomeçar testes de coprimalidade do zero.

### Validação computacional

- `validar_contribuicoes_originais.py`: reconstrói os spokes de 30 a partir dos spokes de 6 e confirma a igualdade com os residues coprimos a 30.
- Fonte canônica: `dominios_primoriais_v2.md`.

### Status

Validado para a transição 6 -> 30 no script desta versão; a fórmula é geral para coprimalidade contra a base anterior.

### Risco de precedência

Construção de rodas por replicação é uma técnica conhecida em crivos. A contribuição do projeto está na integração com DP, intrusos e Tabela 4. Precisa de revisão externa antes de ser classificada como inédita.

### Aplicações

Objetivo 1, Objetivo 2.

---

## C07 — Dualidade filtro × anti-filtro

### Formulação limpa

A cascata primorial mede a sobrevivência:

$$
\prod_{p \leq P_k}\left(1-\frac{1}{p}\right)=\frac{\varphi(P_k\#)}{P_k\#}
$$

O produto das séries geométricas mede o inverso:

$$
\prod_{p \leq P_k}\left(1+\frac{1}{p}+\frac{1}{p^2}+\cdots\right)=\frac{P_k\#}{\varphi(P_k\#)}
$$

Logo:

$$
\text{filtro}\times\text{anti-filtro}=1
$$

### O que é do projeto

A pesquisa do Guilherme conecta a Tabela 4, a cascata primorial e o Produto de Euler por uma leitura finita: o lado da roda é filtro; o lado da zeta é anti-filtro.

### Validação computacional

- `validar_contribuicoes_originais.py`: confirma a identidade para os primeiros produtos primoriais.
- Fonte canônica: `serie_geometrica_primorial_v3.md`.

### Status

Validado computacionalmente em níveis finitos; a identidade algébrica segue da definição de $\varphi(P_k\#)$.

### Risco de precedência

Produto de Euler e função totiente são clássicos. A contribuição do projeto é a leitura operacional como filtro/anti-filtro da Tabela 4. Precedência externa dessa interpretação não verificada.

### Aplicações

Objetivo 5, Objetivo 6.

---

## C08 — Dependência entre colunas do DNA primorial

### Formulação limpa

Na decomposição por bases `30 -> 6 -> 2`, se a Base 6 fica vazia para um primo maior que 5, então o resto que veio da Base 30 é menor que 6 e coprimo a 30. Entre `1,2,3,4,5`, apenas `1` é coprimo a 30. Portanto o resto é 1, e a Base 2 também fica vazia.

### O que é do projeto

A pesquisa do Guilherme registra que as colunas do DNA primorial não são independentes: uma coluna menor pode ser bloqueada pela ausência de uma coluna intermediária.

### Validação computacional

- `validar_contribuicoes_originais.py`: verifica a implicação em primos de uma janela finita.
- Fonte canônica: `dominios_primoriais_v2.md` e `dna_primorial_tabela4_v2.md`.

### Status

Validado em janela finita e demonstrado para o caso Base 30 -> Base 6 -> Base 2.

### Risco de precedência

É uma consequência de coprimalidade modular, mas a leitura como dependência de colunas do DNA primorial é própria da pesquisa. Precedência externa não verificada.

### Aplicações

Objetivo 2, Objetivo 3.

---

## C09 — Regimes do primeiro lixo

### Formulação limpa

A pesquisa separa três regimes observados:

| Regime | Bases | Primeiro lixo |
|---|---|---|
| Zona segura cobre | 2, 6, 30 | $P_{next}^2$ longe |
| Transição | 210, 2310 | $P\# + P_{next}$ |
| $P\#+1$ composto | 30030+ | $P\#+1$ |

### O que é do projeto

A pesquisa do Guilherme registra que $P\#+1$ e $P\#+P_{next}$ não seguem uma regra única em todos os níveis; eles mudam de papel conforme a zona segura encolhe.

### Validação computacional

- `validar_contribuicoes_originais.py`: confere os exemplos preservados para $P\#+1$ e $P\#+P_{next}$.
- Fonte canônica: `dominios_primoriais_v2.md`.

### Status

Validado nos exemplos registrados; tratado como taxonomia empírica, não como lei geral fechada.

### Risco de precedência

Primoriais mais 1 são objetos conhecidos. A contribuição aqui é a classificação operacional por regimes dentro dos domínios primoriais. Precedência externa não verificada.

### Aplicações

Objetivo 1, Objetivo 2.

---

## C10 — Vazio como objeto combinatório de sobrevivência

### Formulação limpa

O vazio do domínio $P_k\#$ é:

$$
V(P_k\#)=\{n \in [1,P_k\#]: \gcd(n,P_k\#)=1\}
$$

Sua fração é:

$$
\frac{|V(P_k\#)|}{P_k\#}=\frac{\varphi(P_k\#)}{P_k\#}=\prod_{p \leq P_k}\left(1-\frac{1}{p}\right)
$$

### O que é do projeto

A pesquisa do Guilherme trata o vazio como uma estrutura operacional: nele vivem primos e compostos intra-vazio, e os intrusos explicam o acúmulo de lixo.

### Validação computacional

- `validar_contribuicoes_originais.py`: confirma a igualdade entre contagem por gcd, $\varphi(P_k\#)$ e produto de sobrevivência para bases pequenas.
- Fontes: `serie_geometrica_primorial_v3.md`, `dominios_primoriais_v2.md` e legado `teoria_do_vazio.md`.

### Status

Validado para bases pequenas; identidade combinatória padrão aplicada ao framework do projeto.

### Risco de precedência

A função totiente e o produto de sobrevivência são clássicos. A contribuição do projeto é a semântica operacional do vazio dentro do motor primorial. Precedência externa da formulação não verificada.

### Aplicações

Objetivo 1, Objetivo 5, Objetivo 6.

---

## C11 — Linhas originais ainda não exploradas do Motor Primorial

### Formulação limpa

O LOG registra quatro frentes não exploradas:

1. Motor binário puro: `memcpy + AND`, com molde primorial e carimbos binários.
2. Matriz 2D Giro × Casa: compostos como diagonais.
3. Escalabilidade fractal: $P_k$ como clonagem de $P_{k-1}$ crivada.
4. Pre-sieving por projeção combinada: tiles AND de múltiplos primos.

### O que é do projeto

Essas linhas foram registradas como direções originais da pesquisa do Guilherme e separadas das técnicas marcadas como território do primesieve.

### Validação computacional

- `validar_contribuicoes_originais.py`: confirma que o LOG contém as quatro frentes.
- Fonte: `obsidian/brain/pesquisas/matriz_binaria/LOG_PESQUISA.md`.

### Status

Não explorado ou parcialmente validado em provas JS antigas, conforme o LOG. Não deve ser tratado como resultado concluído.

### Risco de precedência

As frentes precisam de revisão técnica antes de qualquer afirmação externa. O LOG já marca o que não deve ser clonado do primesieve.

### Aplicações

Objetivo 1 e, se houver avanço real, Objetivos 2 e 3.

---

## C12 — Restrições de fatoração por alinhamento de coordenadas

### Formulação limpa

Se $N=pq$, então os residues e caudas primoriais de $p$ e $q$ precisam multiplicar para a cauda de $N$ em cada base:

$$
(p \bmod P_k\#)(q \bmod P_k\#) \equiv N \pmod{P_k\#}
$$

Na linguagem da Tabela 4, isso vira uma restrição sobre os coeficientes menores dos fatores.

### O que é do projeto

A pesquisa do Guilherme propõe usar o DNA primorial como filtro de alinhamentos possíveis em fatoração, especialmente para semiprimos.

### Validação computacional

- `validar_contribuicoes_originais.py`: valida a forma módulo 30 usando os portais de C02.
- Fonte canônica: `dna_primorial_tabela4_v2.md`.

### Status

Hipótese algorítmica. A restrição modular é validada, mas a utilidade prática para fatoração precisa de benchmark no Objetivo 3.

### Risco de precedência

Restrições modulares em fatoração são conhecidas. A contribuição do projeto é a organização por cauda primorial e portais. Precedência externa não verificada.

### Aplicações

Objetivo 3, Objetivo 4.

---

## C13 — A Fita Binária como Objeto Fundamental (Inversão PNT)

### Formulação limpa

A fita binária do Motor Binário não é uma aproximação — é o **objeto
exato** de que o PNT, Mertens e Chebyshev são projeções assintóticas.

$$\text{popcount}(\text{fita}_k) = \varphi(P_k\#) \quad \text{(inteiro exato, sem erro)}$$

$$\frac{\text{popcount}}{\text{len} \times 30} = \prod_{p \leq P_k}\left(1-\frac{1}{p}\right) \quad \text{(racional exato)}$$

A identidade de Mertens, o PNT e a função θ de Chebyshev são **aproximações**
deste valor exato:

$$e^{-\gamma}/\ln P \approx \frac{\text{popcount}}{\text{len} \times 30} \quad \text{(Mertens, erro } O(1/\ln^2 P)\text{)}$$

### O que é do projeto

A inversão de perspectiva: em vez de usar a teoria analítica para descrever
primos "de fora", usar a fita binária como objeto fundamental e derivar a
teoria analítica como sua sombra assintótica. A fita dá a resposta completa;
PNT é o que sobra quando jogamos fora os detalhes.

### Dicionário verificado (16 traduções)

| Teoria | Fita |
|--------|------|
| π(x) | popcount(sieve) |
| ∏(1-1/p) | sieve &= mask (AND chain) |
| e^(-γ)/ln(x) | popcount/(len×30) |
| γ | -ln(popcount/total) - ln(ln(P)) |
| θ(x) = Σ ln(p) | Σ ln(posição dos bits 1) |
| H(fita) → 1.0 | PNT codificado em entropia |

### Validação computacional

- `codigo/scratch/zq4_mertens_bits.cpp`: popcount = φ(P#) com 15 dígitos de precisão
- `codigo/scratch/ponte_mat_cs.cpp`: dicionário + entropia + γ estimado
- `codigo/scratch/pnt_fita.cpp`: convergência de γ (erro rel. 0.75%, abs. |γ̂−γ|=0.0043, em P₁₆₈)
- `codigo/scratch/cruzamento_completo.cpp`: portais, gaps, primeiro lixo
- Fonte: `pesquisas/motor_binario/resultado_pnt_fita.md`,
  `pesquisas/teorias/fita_binaria_objeto_fundamental_v1.md`

### Resultados-chave

1. **γ medível via popcount:** erro relativo do estimador decresce de 40.4% (P=7) a 0.75% (P=997)
   [erro absoluto |γ̂−γ| 0.233→0.0043], com erro×ln(P) → 0 (converge mais rápido que O(1/ln P))
2. **Entropia → 1.0:** a fita se torna cada vez mais "aleatória" (PNT)
3. **φ(P_k#)/φ(P_{k-1}#) = P-1:** verificado EXATO via popcount
4. **Twin ratio → 0.946:** repulsão entre primos medível via gaps
5. **Mertens prevê popcount:** previsão de ~8-10% sem executar o crivo

### Insight central

γ não é criada pela fita — está embutida na estrutura dos primos.
A fita é o microscópio; o popcount é a lente. Cada AND carrega ln(1-1/p);
a soma tende a -γ - ln(ln P). A constante γ é a "pegada digital" da
taxa com que primos removem múltiplos.

### Status

Validado computacionalmente em todos os níveis até P₁₆₈ (primo 997).
Todas as 16 traduções do dicionário verificadas.

### Risco de precedência

A relação entre crivos e Produto de Euler é implícita na literatura.
O que é original é: (a) a formalização explícita da fita como objeto
mais fundamental que o PNT, (b) a medição de constantes via popcount
sem aritmética float, (c) o dicionário completo de 16 traduções.

### Aplicações

Objetivo 1 (geração), Objetivo 3 (fatoração), Objetivo 5 (física),
Objetivo 6 (Riemann).

---

## Síntese por prioridade

| Prioridade | Contribuição | Motivo |
|---:|---|---|
| 1 | C03, C04, C05, C06 | Base operacional para geração/verificação de primos. |
| 2 | C01, C02, C08, C12 | Base estrutural para fatoração e restrição de busca. |
| 3 | C07, C10, **C13** | Ponte teórica para vazio, Mertens, zeta, RH e PNT. |
| 4 | C09, C11 | Registros estratégicos para pesquisa futura. |

---

## Alertas finais

- Não usar este documento para afirmar "ineditismo mundial".
- Não transformar hipótese em resultado sem prova computacional e registro no LOG.
- Não retomar técnicas marcadas como território do primesieve.
- Toda versão futura deve manter validação por código e referência explícita à pesquisa do Guilherme.

