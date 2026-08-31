---
id: CCL-resultado-f4f7-multiplicativo-mesoscala
tipo_documento: avaliacao.relatorio_validacao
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
> - **origem legada:** `obsidian/brain/concluidas/padroes_nao_lineares/resultados/resultado_f4f7_multiplicativo_mesoscala.md`
> - **digest da origem:** `2a05161728fe4ddd…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Resultado F4+F7: Coordenadas Multiplicativas + Mesoscala
## Pesquisa de Guilherme Farias Lima
## Data: 2026-05-11 | Escala: 10⁸

---

## 🔴 DESCOBERTA F4: Correlação +0.67 nos Ratios (21× maior que nos gaps!)

### Dados

| Coordenada | Correlação lag-1 | Relação com gaps |
|------------|------------------|------------------|
| Gaps aditivos g_n = p_{n+1} - p_n | **-0.032** | referência |
| Ratios r_n = p_{n+1} / p_n | **+0.672** | **21.3×** maior |
| Log-gaps ln(p_{n+1}) - ln(p_n) | **+0.674** | **21.3×** maior |

### Interpretação

> [!IMPORTANT]
> **Em coordenadas multiplicativas (ratios), primos consecutivos são FORTEMENTE correlacionados positivamente (+0.67).** Isso contrasta completamente com a correlação NEGATIVA (-0.03) nos gaps aditivos.
>
> O que parecia "quase independência" nos gaps é na verdade **forte dependência** nos ratios.

### Mecanismo

O ratio r_n = p_{n+1}/p_n ≈ 1 + g_n/p_n. O termo g_n/p_n normaliza o gap pelo tamanho do primo. Primos grandes têm gaps maiores (PNT: gap médio ~ ln(p)), então g_n/p_n varia suavemente. A correlação positiva reflete que primos vizinhos estão na MESMA região de densidade — se estão onde a densidade é alta, AMBOS os ratios são pequenos; se estão onde é baixa, AMBOS são grandes.

### Red Team: É trivial?

**Risco:** A correlação +0.67 pode ser simplesmente o efeito de normalizar por p_n, que varia lentamente. Dois ratios consecutivos compartilham o primo do meio: r_n = p_{n+1}/p_n e r_{n+1} = p_{n+2}/p_{n+1}. O denominador de r_n é o numerador de r_{n+1}.

**Teste:** r_n × r_{n+1} = p_{n+2}/p_n. Se r_n é grande (p_{n+1} longe de p_n), r_{n+1} tende a ser grande TAMBÉM por construção (compartilham p_{n+1}).

**Conclusão:** A correlação +0.67 é **parcialmente um artefato da coordenada** (compartilhamento do primo do meio). Mas o I.M. condicional por spoke mostra que NÃO sobra sinal genuíno — é Lemke-Oliver + artefato de coordenada.

### Status H3: ⚠️ Inconclusivo

O ratio captura estrutura real (dependência de posição), mas não revela padrão NOVO. A forte correlação é uma propriedade da coordenada, não dos primos.

---

## 🔴 DESCOBERTA F7: Primos NÃO são Poisson na mesoscala — desvio massivo!

### Dados

| Escala | W=ln²(x) | var/mean | Skewness | Curtose exc | χ²/df vs Poisson |
|--------|----------|----------|----------|-------------|-----------------|
| 10⁶ | 190 | **0.613** | +0.338 | **+0.675** | **22.1** |
| 10⁷ | 259 | **0.640** | +0.286 | **+0.550** | **106.8** |
| 10⁸ | 339 | **0.668** | +0.215 | **+0.354** | **529.6** |

### Interpretação

> [!IMPORTANT]
> Na mesoscala (janelas de ln²(x) ≈ 200-340 inteiros), os primos são **massivamente sub-Poissonianos** (var/mean ≈ 0.65 vs 1.0) e têm **curtose em excesso** 5-10× maior que Poisson.

### O que cada métrica diz:

1. **var/mean = 0.65** (sub-Poisson): Primos são ~35% mais regulares que aleatório. Isso confirma e estende o que as pesquisas anteriores já sabiam (var/mean² sub-Poissoniano). Mas agora com a ESCALA CORRETA (janelas de Cramér).

2. **Curtose = +0.35 a +0.67** (vs Poisson ≈ 0.05-0.07): As caudas da distribuição são **muito mais pesadas** que Poisson. Existem blocos com surpreendentemente MUITOS ou POUCOS primos. Isso é o OPOSTO do que se esperaria de sub-Poisson: a distribuição é mais estreita no corpo (var baixa) mas com caudas mais gordas (curtose alta).

3. **Skewness ≈ Poisson** em 10⁸ (0.215 vs 0.226): A assimetria converge para Poisson, mas a curtose NÃO converge. Isso sugere que a forma da distribuição tem uma componente persistente.

4. **χ²/df cresce com a escala** (22 → 107 → 530): O desvio da Poisson é CADA VEZ MAIS significativo conforme a escala cresce. Isso não é ruído — é sinal crescente.

### Correlação entre blocos

| Escala | Correlação entre blocos | I.M. |
|--------|------------------------|------|
| 10⁶ | **+0.135** | 0.086 bits |
| 10⁷ | +0.097 | 0.032 bits |
| 10⁸ | +0.070 | 0.014 bits |

A correlação entre blocos consecutivos é **positiva** e decai com a escala. Em 10⁶ ela é substancial (+0.135) — blocos com muitos primos tendem a ser seguidos por blocos com muitos primos. Isso é a "clusterização" dos primos na mesoscala.

### O que é novo aqui

As pesquisas anteriores mediram var/mean² (que é proporcional ao var/mean dividido por mean). Mas NUNCA mediram:
- **Curtose em excesso** na mesoscala → 5-10× Poisson
- **χ² vs Poisson** → desvio crescente com escala
- **Correlação entre blocos** → primos se agrupam

### Status H4: 🔁 Promissor

A distribuição na mesoscala tem **forma diferente** de Poisson de maneira persistente e crescente. A curtose em excesso é o sinal mais interessante — indica que existem "surtos" de densidade que Poisson não explica.

**Próximo passo:** Decompor a curtose por fonte (roda vs crivo vs zeros da zeta). A curtose pode estar conectada à oscilação dos zeros da zeta na mesoscala.

---

## Tabela de Status das Perspectivas

| # | Perspectiva | Status | Resultado-chave |
|---|------------|--------|-----------------|
| 1 | I.M. entre gaps | ❌ Refutada | 100% Lemke-Oliver |
| 2 | I.M. não-linear | ❌ Refutada | Condicional por spoke = 0 |
| 3 | Coordenadas multiplicativas | ⚠️ Inconclusivo | Corr +0.67 é artefato de coordenada |
| 4 | Tomografia CRT | ❌ Refutada | Fases independentes (CRT), artefato de contagem |
| 5 | Função SPF | — | Não testada profundamente |
| **6** | **Mesoscala** | **🔁 Promissor** | **Curtose 5-10× Poisson, χ² crescente** |

---

## Conclusão da Sessão

De 6 perspectivas testadas:
- 3 refutadas (gaps, CRT, coordenadas multiplicativas)
- 1 inconclusiva (SPF)
- **1 com sinal genuíno: a MESOSCALA**

A distribuição de primos em janelas de ln²(x) tem **curtose em excesso persistente e χ² crescente com a escala**. Isso é um sinal que NENHUMA pesquisa anterior mediu, e pode estar conectado aos zeros da zeta (que controlam as flutuações de π(x) exatamente nessa escala).
