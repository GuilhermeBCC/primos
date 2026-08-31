---
id: PSQ-aplicacoes-elevacao-fraccional
tipo_documento: investigacao.proposta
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
> - **origem legada:** `obsidian/brain/pesquisas/teoria_rh/aplicacoes_elevacao_fraccional.md`
> - **digest da origem:** `7bb15f1ea6b18d5c…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `hipotese_experimental`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R0`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `argumento_teorico`
> - **verificação pendente:** nenhum artefato citado no corpo; releitura humana é necessária para nomear o que verificar

---
# Aplicações da Elevação Fraccional

Autoria intelectual da pesquisa: Guilherme Farias Lima, cientista da computação formado na Universidade Federal do Pará.

> Objetivo: usar a Elevação Fraccional como ferramenta em frentes bloqueadas. A estratégia é simples: aplicar a estrutura \(X\to X^s\) onde hoje os métodos existentes tratam o intervalo como massa uniforme, sem explorar que o conhecimento até \(X\) organiza o domínio até \(X^2\).

## 1. Princípio Operacional

A Elevação Fraccional mede a estabilidade do salto

$$
X\to X^s,\qquad 1<s\le2.
$$

O objeto computável é:

$$
E_{q,s}(X,a)
=
\psi(X^s;q,a)-\psi(X;q,a)
-
\frac{X^s-X}{\varphi(q)}.
$$

Se a variância

$$
V_{q,s}(X)=\sum_a^*|E_{q,s}(X,a)|^2
$$

fica controlada, então os spokes não estão apenas distribuindo primos: eles estão mostrando quais regiões do salto são estáveis, instáveis, densas ou anômalas.

Isso pode ser usado como instrumento em pelo menos cinco frentes.

## 2. Frente A — Crivo Adaptativo por Fase

### Problema bloqueado

Os crivos atuais escolhem segmento, roda e bucket de forma quase fixa. Mesmo quando o motor é rápido, ele trata grandes regiões como equivalentes.

### Uso da Elevação

Medir \(V_{q,s}(X)/X^s\) por blocos permite escolher dinamicamente:

- qual primorial \(q\) usar;
- qual tamanho de segmento usar;
- quando trocar de estratégia entre tractor, bucket e bitmap;
- quais spokes merecem mais atenção.

### Produto técnico

Criar um **Phase-Aware Sieve**:

1. Amostrar \(V_{q,s}(X)\) em blocos.
2. Escolher \(q\) e \(s\) que minimizam instabilidade.
3. Executar o crivo principal com parâmetros adaptados.

### Critério de sucesso

Melhorar tempo ou estabilidade do SpokeBit em escalas acima de \(10^{12}\), sem piorar validação contra \(\pi(x)\).

## 3. Frente B — Predição de Densidade Local de Primos

### Problema bloqueado

O PNT fornece densidade média \(1/\log x\), mas em intervalos finitos a variação local importa. Métodos clássicos usam correções globais, não a estabilidade por spoke.

### Uso da Elevação

Para cada bloco elevado \((X,X^s]\), medir:

$$
D_{q,s}(X,a)=
\frac{\psi(X^s;q,a)-\psi(X;q,a)}
{(X^s-X)/\varphi(q)}.
$$

Isso gera um mapa de densidade por spoke.

### Produto técnico

Um **preditor de zonas férteis**:

- escolher intervalos com maior densidade esperada de primos;
- priorizar busca de primos grandes;
- reduzir trabalho em regiões pobres.

### Aplicações

- geração de primos grandes;
- busca de primos com forma especial;
- parametrização de benchmarks do SpokeBit.

## 4. Frente C — Smoothness e Fatoração

### Problema bloqueado

Em fatoração, a coleta de relações depende de encontrar números suaves. Essa busca ainda tem muito desperdício.

### Uso da Elevação

A Elevação organiza quais primos até \(X\) controlam o domínio até \(X^s\). Para smoothness, a pergunta vira:

> dado um limite de suavidade \(B\), qual salto \(X\to X^s\) maximiza a chance de decomposição usando a base conhecida?

### Produto técnico

Um **Smoothness Elevation Scanner**:

1. Fixar base de fatores até \(X\).
2. Avaliar candidatos em \((X,X^s]\).
3. Medir por spoke a taxa de resíduos \(B\)-smooth.
4. Usar os melhores spokes para alimentar Quadratic Sieve, ECM-like filters ou pipelines híbridos.

### Critério de sucesso

Aumentar a taxa de relações por segundo em alvos sem aumentar memória.

## 5. Frente D — ECDLP / Index Calculus

### Problema bloqueado

No ECDLP, especialmente em index calculus experimental, o gargalo é coletar relações úteis. A escolha da factor base e do espaço de busca ainda é muito cara.

### Uso da Elevação

A Elevação pode guiar a expansão da factor base:

$$
B\to B^s.
$$

Em vez de aumentar a base de forma uniforme, usar \(V_{q,s}\) para identificar regiões onde a estrutura primorial dá maior taxa de relações.

### Produto técnico

Um **Relation Collector por Elevação**:

- factor base inicial até \(B\);
- expansão fraccional \(B^s\);
- score por spoke;
- coleta apenas nas classes com maior retorno.

### Critério de sucesso

Melhorar relações/s em protótipos Semaev/Index Calculus de baixa escala.

## 6. Frente E — Termômetro de Anomalias Aritméticas

### Problema bloqueado

Muitas conjecturas sobre primos falham em escalas finitas por oscilações locais difíceis de separar de ruído.

### Uso da Elevação

Usar:

$$
\frac{V_{q,s}(X)}{X^s}
$$

como termômetro de estabilidade. Regiões com desvio grande podem indicar:

- viés local por classes residuais;
- falha de uma heurística;
- mudança de regime;
- bom ponto para procurar contraexemplos finitos.

### Produto técnico

Um painel de anomalias:

- entrada: \(q,s,X\);
- saída: ranking de spokes por excesso ou déficit;
- comparação contra \(1/\log x\), \(\psi\), \(\theta\), \(\pi\).

## 7. Frente F — RH como Aplicação Final

### Problema bloqueado

O critério condicional para RH exige provar estabilidade no ponto crítico:

$$
V_{q,2}(X)\ll X^2(\log X)^B.
$$

### Uso da Elevação

Em vez de tentar provar diretamente \(\psi(x)-x=O(\sqrt x\operatorname{polylog}x)\), provar estabilidade dos saltos:

$$
\Delta_2(X)=\Delta(X^2)-\Delta(X).
$$

Depois usar telescopagem.

### Produto matemático

Teorema-alvo:

> Se a Elevação Quadrática é \(L^2\)-estável em um primorial fixo, então RH.

Esse já está formalizado. A lacuna é provar a estabilidade.

## 8. Priorização

| Prioridade | Frente | Motivo |
|-----------:|--------|--------|
| 1 | Predição de densidade local | mais simples de medir e validar |
| 2 | Crivo adaptativo por fase | conecta direto com performance real |
| 3 | Smoothness/fatoração | pode gerar ganho prático fora de primos puros |
| 4 | ECDLP/relations | alto potencial, mas maior risco |
| 5 | Termômetro de anomalias | útil para pesquisa exploratória |
| 6 | RH | aplicação final, exige prova assintótica |

## 9. Próximo Experimento

Implementar um **mapa de densidade por spoke** para \(q=210\):

$$
D_{210,s}(X,a)=
\frac{\psi(X^s;210,a)-\psi(X;210,a)}
{(X^s-X)/48}.
$$

Para cada \(s\in\{1.25,1.50,1.75,1.90,2.00\}\), gerar:

- top 10 spokes mais férteis;
- top 10 spokes mais pobres;
- variância \(V_{210,s}(X)\);
- comparação com contagem real de primos, não apenas \(\psi\).

Se os mesmos spokes aparecem consistentemente como férteis em múltiplos \(X\), isso vira uma heurística aplicável para busca de primos, smoothness e coleta de relações.

## 10. Síntese

A Elevação Fraccional deve ser usada como instrumento:

$$
\boxed{
\text{medir estabilidade}
\to
\text{identificar regiões férteis}
\to
\text{aplicar em crivo, fatoração e relações}
\to
\text{voltar para RH com uma teoria mais forte}.
}
$$

O próximo avanço provavelmente não virá de olhar mais para RH diretamente. Virá de fazer a Elevação trabalhar em problemas onde existe gargalo concreto.
