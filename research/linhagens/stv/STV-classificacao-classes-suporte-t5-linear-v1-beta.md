---
id: STV-classificacao-classes-suporte-t5-linear-v1-beta
tipo_documento: formal.derivacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-15
atualizado_em: 2026-08-15
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/classificacao_classes_suporte_t5_linear_v1_beta.md`
> - **digest da origem:** `e073d46b88d78ce5…`
> - **o original declara:** *"Status: Experimental."* · *"Nivel de Rigor: R1."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `nao_testado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: classificacao_classes_suporte_t5_linear.py

---
# Classificacao das Classes de Suporte de `T5_linear` - Nota Beta

## Autor

Guilherme Farias Lima

## Status

Experimental.

## Nivel de Rigor

R1.

## Resumo

A expansao de `T5_linear` foi reduzida de `894` monomios de caracteres para `31` classes de suporte em 5 vertices. Esta nota testa se as contribuicoes dessas classes se separam em:

```txt
zero
polinomial em p
vertical, isto e, com componente p(p-1)T5/512
residual
```

## Hipotese Testada

Se a coordenada `T5_linear` e a soma de uma parte polinomial com `p(p-1)T5/512`, entao cada classe de suporte, ou ao menos combinacoes pequenas de classes, deve ajustar em uma base:

```txt
1, p, p^2, p^3, p^4, p^5, p(p-1)T5/512.
```

## Validacao Computacional

- Arquivo: `validacoes/classificacao_classes_suporte_t5_linear.py`
- Resultado: `resultados/classificacao_classes_suporte_t5_linear.txt`
- Entrada: `31` classes de suporte e primos `13,17,29,37,41,53,61,73`
- Metodo: ajuste racional em 7 pontos e verificacao no oitavo ponto.

## Resultado

A validacao produziu a seguinte classificacao experimental:

```txt
zero: 16 classes
polinomial: 10 classes
vertical: 1 classe
residual: 4 classes
```

A classe vertical encontrada foi:

```txt
canon=01ef
vertical_coeff=1
```

As quatro classes residuais foram:

```txt
canon=00b7
canon=00bb
canon=00ff
canon=03ff
```

Elas nao ajustaram individualmente na base `1,p,...,p^5,p(p-1)T5/512`, mas aparecem em pares com contribuicoes opostas nos primos testados:

```txt
canon=00b7 + canon=03ff = 0
canon=00bb + canon=00ff = 0
```

Red team posterior mostrou que esse cancelamento **nao** e uma identidade booleana universal nos `2^10` padroes de arestas. Assim, no agregado Paley testado, a parte vertical parece concentrada em uma unica classe de suporte, enquanto as classes residuais cancelam por uma razao ainda nao explicada.

Como ha apenas um ponto fora da amostra para o ajuste individual, o resultado e exploratorio e nao deve ser promovido.

## Red Team

**Risco de overfitting:** alto. A base tem 7 termos e a validacao tem apenas um ponto fora da amostra.

**Risco de base insuficiente:** medio. Uma classe individual pode precisar de outra combinacao aritmetica que cancela apenas na soma total.

**Anomalia:** as quatro classes residuais nao fecham individualmente, mas cancelam em pares nos dados Paley. O red team booleano refutou que isso seja uma identidade universal de padroes; portanto o cancelamento, se real, deve usar estrutura aritmetica de Paley.

**Conclusao:** usar esta classificacao como mapa de ataque para prova simbolica, nao como evidencia final.

## Proximo Passo

1. Testar o cancelamento dos pares residuais `(00b7,03ff)` e `(00bb,00ff)` em mais primos Paley e buscar a simetria aritmetica responsavel.
2. Derivar simbolicamente a classe vertical `01ef` e verificar se ela e exatamente `p(p-1)T5/512` mais polinomio.
3. Somar classes polinomiais e comparar com `P_T(p)`.
