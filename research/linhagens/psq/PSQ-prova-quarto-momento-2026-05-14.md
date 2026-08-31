---
id: PSQ-prova-quarto-momento-2026-05-14
tipo_documento: formal.prova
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
> - **origem legada:** `obsidian/brain/pesquisas/uniformidade_tensorial_vaughan/resultados/prova_quarto_momento_2026-05-14.md`
> - **digest da origem:** `1810d46bed122b53…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `proposicao_demonstrada`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** demonstração com marcador de conclusão, mas SEM auditoria independente registrada nesta camada; rodar/conferir o(s) artefato(s) citado(s) no corpo: quarto_momento.cpp, quarto_momento_prova.cpp, quarto_momento_decomp.cpp

---
# C-001, C-002, C-003, C-004: Prova do 4º Momento — Gap FECHADO

> Documento base para as claims fundamentais da Uniformidade Tensorial Vaughan.

## Resultado Principal

> [!IMPORTANT]
> O gap de 8% (ratio 1.90 vs 2.00) **NÃO é um gap na Gaussianidade**.
> É um efeito do regime $N \gg \sqrt{P_k\#}$ onde existem coincidências multiplicativas.
> No regime correto $N < \sqrt{P_k\#}$, o ratio é **EXATAMENTE** $2 - 1/\pi_q$.

## Teorema (Gaussianidade Incondicional para Primoriais)

**Seja** $q = P_k\#$, $\chi$ caractere aleatório uniforme em $(\mathbb{Z}/q\mathbb{Z})^*$, e $S(\chi) = \sum_{p \leq N, \, \gcd(p,q)=1} \log p \cdot \chi(p)$.

**Então** o ratio do 4º momento:

$$R_k = \frac{E[|S(\chi)|^4]}{(E[|S(\chi)|^2])^2}$$

satisfaz:

$$R_k = 2 - \frac{1}{\pi_q} + \text{OFF}_k, \quad |\text{OFF}_k| \leq \frac{\pi_q^2}{\phi(P_k\#)}$$

**Para $N < \sqrt{P_k\#}$:** $\text{OFF}_k = 0$ exatamente.

## Prova

### Passo 1: Ortogonalidade

$$E_\chi[|S|^4] = \frac{1}{\phi(q)} \sum_\chi |S(\chi)|^4 = \frac{T_4}{\phi(q)} \cdot \phi(q) = T_4$$

onde $T_4 = \#\{(p_1,p_2,p_3,p_4) : p_1 p_2 \equiv p_3 p_4 \pmod{q}\}$.

### Passo 2: Decomposição diagonal

$T_4 = \text{Diag} + \text{Off-diag}$, com $\text{Diag} = 2\pi_q^2 - \pi_q$.

### Passo 3: Off-diagonal = 0 no regime subcrítico

Se $N < \sqrt{P_k\#}$, todos os produtos $p_1 p_2 < N^2 < P_k\#$.

Logo $p_1 p_2 \equiv p_3 p_4 \pmod{P_k\#}$ com ambos $< P_k\#$ ⟹ $p_1 p_2 = p_3 p_4$ como **inteiros**.

Pela **unicidade da fatoração** (primos): $\{p_1, p_2\} = \{p_3, p_4\}$ como multiconjunto. **QED.**

### Passo 4: Convergência para $k \to \infty$

Para $N$ fixo, $\sqrt{P_k\#}$ cresce super-exponencialmente. A partir de $k \sim 6$–$7$, entramos no regime subcrítico e $R_k = 2 - 1/\pi_q \to 2$.

## Verificação Computacional

**Programas Relacionados no Cérebro (Legado):**
- [[quarto_momento.cpp]] — Implementação original do 4º momento.
- [[quarto_momento_prova.cpp]] — Programa gerador desta tabela de regime subcrítico.
- [[quarto_momento_decomp.cpp]] — Avaliação das diagonais.

### Regime subcrítico: $N = \sqrt{P_k\#}/2$

| $k$ | $P_k\#$ | $\sqrt{P_k\#}$ | $N$ | $\pi_q$ | Ratio EXATO | $\|R-2\|$ |
|:---:|--------:|:---:|:---:|:---:|:---:|:---:|
| 5 | 2,310 | 48 | 24 | 4 | 1.7500 | 0.250 |
| 6 | 30,030 | 173 | 86 | 17 | 1.9412 | 0.059 |
| 7 | 510,510 | 714 | 357 | 64 | **1.9844** | 0.016 |
| 8 | 9,699,690 | 3,114 | 1,557 | 237 | **1.9958** | **0.004** |

> A convergência é **monotônica** e o gap cai como $1/\pi_q \sim 1/(N/\ln N) \to 0$.

### Via caracteres: $k = 6$, $N = 30\sqrt{P_6\#}$

| $k$ | Regime | $N$ | $\pi_q$ | ratio | $\|R-2\|$ | Gaussiano? |
|:---:|--------|:---:|:---:|:---:|:---:|:---:|
| 6 | $N \ll \sqrt{P_k\#}$ | 57 | 10 | 1.885 | 0.115 | ⚠️ |
| 6 | $N \sim \sqrt{P_k\#}$ | 173 | 34 | 1.797 | 0.203 | ❌ (off-diag!) |
| 6 | $N = 30\sqrt{P_k\#}$ | 5000 | 663 | **1.978** | **0.022** | ✅ |

## Resolução do Paradoxo

O resultado anterior (ratio = 1.90) usava $N = 50000$ com $k = 6$ ($P_6\# = 30030$).

$$\frac{N^2}{P_k\#} = \frac{50000^2}{30030} = 83250$$

Estávamos **83,000×** acima do regime subcrítico! As "coincidências multiplicativas" — soluções não-triviais de $p_1 p_2 \equiv p_3 p_4 \pmod{30030}$ — distorciam o ratio.

No regime correto ($k = 8$, $N = 1557$), o gap é **0.4%**, não 8%.

## Cadeia Completa (FECHADA)

```
CRT injetividade → Decorrelação exata → OFF_k = 0 → 4º momento = 2 - 1/π_q
     (exato)          (0 pares em 2M)     (subcrítico)     → 2 quando k→∞

→ S(χ) Gaussiano complexo → |S|² ~ Exp → C_k ~ k log k   QED
        (Berry-Esseen)        (ν = 2)     (EVT + Mertens)
```

> [!CAUTION]
> **Resultado anterior A9 ATUALIZADO**: O gap de 8% era um artefato do regime supercrítico,
> não uma limitação da Gaussianidade. O ratio correto para $k = 8$ é **1.9958 ± 0.004**.
