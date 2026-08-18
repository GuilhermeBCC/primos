# Plano de pesquisa

## Visão central

O objeto de estudo é a curva `total_inf(p)`: a fração exata dos números
naturais divisíveis por pelo menos um primo até `p`.

Cada número primo inaugura um novo infinito de múltiplos. Porém, esse infinito
está contido dentro dos 100% dos números naturais, e parte dele já foi coberta
por primos anteriores. A contribuição líquida de cada primo é `inf(p)`, e
`total_inf(p)` é a soma acumulada dessas contribuições.

A pesquisa investiga a **geometria dessa curva de acumulação**: como os infinitos
vão preenchendo o espaço, a que ritmo, com que regularidade, e que padrões
emergem nessa progressão.

Nota: a curva `total_inf` coincide matematicamente com `1 - restante(p)`, onde
`restante(p)` é o produto de Mertens. Resultados da teoria analítica de números
sobre o produto de Mertens podem ser úteis como ferramentas, mas o objeto de
interesse é a curva em si, não o erro de uma aproximação.

---

## Fase 1 — Consolidação da sequência

- Gerar versões numéricas grandes da tabela.
- Confirmar invariantes exatos (recorrência, monotonicidade).
- Medir a forma da curva em diferentes escalas.

**Status: concluída.** Dados gerados até 1B, invariantes confirmados em 95+
verificações. Fase 2 aberta em paralelo.

---

## Fase 2 — Geometria da curva

- Estudar a taxa de crescimento de `total_inf` e de decaimento de `inf(p)`.
- Investigar como os gaps entre primos afetam a contribuição local `inf(p)`.
- Buscar padrões na suavidade/rugosidade da curva em diferentes escalas.
- Comparar a curva real com modelos teóricos conhecidos.
- Mapear a fronteira do conhecimento: o que a teoria já sabe e onde nossos
  dados mostram algo além.

**Status: substancialmente em andamento.** Achados:
- Microestrutura local confirmada (A-012 a A-015) — potencialmente novo.
- Textura logarítmica de c2 identificada (A-020) — potencialmente novo.
- Identidades exatas da Tabela 2 (A-021) — confirmadas.
- PA-003 bloqueada após 4 hipóteses consecutivas refutadas (H024–H027).
- PA-001 (zeros de zeta) aguardando reformulação local.

---

## Fase 3 — Síntese e formalização

O projeto entra agora nesta fase em paralelo com a Fase 2.

Objetivos:
1. **Separar trivial de potencialmente novo**: o que decorre diretamente das
   definições (A-001, A-021) vs. o que precisaria ser provado/publicado
   (A-012–A-015, A-020).
2. **Para cada achado potencialmente novo**: verificar se existe na literatura
   (busca sistemática) e, se não existe, descrever com precisão suficiente
   para comunicação externa.
3. **Encerrar as frentes bloqueadas**: PA-003 sem hip. ativa há 4 ciclos —
   decidir entre nova tentativa com ângulo radicalmente diferente ou síntese
   do que se sabe sobre A-020.

**Critério de conclusão da Fase 3**: cada achado em A-012–A-015 e A-020 deve
ter um documento de síntese com: (a) definição precisa, (b) evidência empírica
reprodutível, (c) comparação explícita com literatura, (d) classificação
"conhecido / potencialmente novo / refutado por literatura".

---

## Critério de qualidade

Todo novo resultado precisa vir com:
- Fórmula ou regra explícita.
- Script que reproduza o cálculo.
- Relatório curto.
- Decisão clara: confirmado, refutado ou inconclusivo.
