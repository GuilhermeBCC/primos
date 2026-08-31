---
id: STV-auditoria-selberg-dixon-lema-j
tipo_documento: avaliacao.auditoria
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/referencias/AUDITORIA_SELBERG_DIXON_LEMA_J.md`
> - **digest da origem:** `2e4adf20763a3f37…`
> - **o original declara:** *"Status: Auditoria R1/R2-beta. Nao usar como prova direta."* · *"status: FALHOU_COMO_PROVA_DIRETA"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `inconclusivo`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: red_team_selberg_split_vs_full.py, validacao_decomposicao_split_irred_selberg_j.py

---
# Auditoria de Precedencia: Selberg/Dixon e o Lema Global de J

## Autor

Guilherme Farias Lima

## Status

Auditoria R1/R2-beta. Nao usar como prova direta.

## Objetivo

Verificar se a avaliacao candidata

```txt
S(chi,chi,chi)=J(rho,rho)^2+J(rho^-1,rho^-1)^2
```

pode ser citada diretamente como uma soma de Selberg/Dixon finita conhecida.

## Referencia Externa Verificada

Samuel J. Patterson, "Selberg sums - a new perspective", arXiv:1411.7600.

URL: https://arxiv.org/abs/1411.7600

Pontos relevantes da fonte:

- Patterson descreve Selberg sums como analogos sobre corpos finitos de integrais de Selberg.
- A introducao atribui as versoes originais a R. J. Evans em 1981.
- A fonte informa que Anderson, Evans e van Wamelen avaliaram essas somas.
- A formulacao e sobre polinomios monicos de grau fixo, com fator envolvendo o discriminante.
- A secao de notacao usa resultantes, discriminante, funcao de Mobius em `F_q[x]`, somas de Gauss e somas de Jacobi.

## Mapeamento Estrutural com o Lema do Lab

Para polinomio monico quadratico:

```txt
c(T)=(T-x)(T-y),
D(c)=(x-y)^2,
c(0)=xy,
c(1)=(1-x)(1-y).
```

Se `rho^2=chi`, entao:

```txt
rho(D(c)) = rho((x-y)^2) = chi(x-y).
```

Assim, no locus split:

```txt
chi(c(0)c(1))rho(D(c))
= chi(xy(1-x)(1-y)(x-y)).
```

Isto explica por que o lema do lab tem forma Selberg: o fator `x-y` e a raiz quartica do discriminante.

## Red Team Computacional

Arquivo:

```txt
validacoes/red_team_selberg_split_vs_full.py
```

Resultado:

```txt
resultados/red_team_selberg_split_vs_full.txt
```

Conclusao do teste:

```txt
status: FALHOU_COMO_PROVA_DIRETA
conclusao: Selberg total nao e prova direta; usar apenas como precedencia estrutural ate controlar o locus split
```

O teste comparou:

```txt
J_ordered = sum_{x,y} chi(x(1-x)y(1-y)(x-y))
```

com:

```txt
Se_full = sum_{c monico deg 2} mu(c) chi(c(0)c(1)) rho(D(c)).
```

Resultado observado para todos os primos testados:

```txt
Se_full != J_ordered,
2 Se_split_unordered = J_ordered.
```

Ou seja: a referencia Selberg controla a familia correta de objetos, mas nao substitui a prova do lema do lab sem uma etapa adicional que separe o locus split dos quadraticos irredutiveis.

## Avaliacao Critica

**O que funciona:** a interpretacao Selberg e estruturalmente correta no locus split. O discriminante explica exatamente o fator `x-y` quando se escolhe um caractere quartico `rho`.

**Ponto fragil:** as Selberg sums padrao somam sobre todos os polinomios monicos de grau fixo. O lema do lab soma apenas sobre pares `x,y in F_p`.

**Evidencia do problema:** `Se_full` tem parte imaginaria nao nula na amostra, enquanto `J_ordered` e real e igual a `2Se_split_unordered`.

**Isso invalida tudo?** Nao. Invalida apenas o uso da Selberg sum total como prova direta.

**Correcao possivel:** formular uma identidade split-Selberg separada, ou decompor `Se_full = Se_split + Se_irred` e provar a contribuicao do locus split.

**Proximo teste:** derivar algebricamente `Se_split_unordered=Re(J(rho,rho)^2)` por projetores de fatoracao split.

## Atualizacao: Decomposicao Split/Irredutivel

Foi criada a validacao:

```txt
validacoes/validacao_decomposicao_split_irred_selberg_j.py
resultados/validacao_decomposicao_split_irred_selberg_j.txt
```

Resultado:

```txt
status: PASSOU
```

A validacao confirmou para 16 primos:

```txt
Se_full  = conjugado(J(rho,rho)^2)
Se_split = Re(J(rho,rho)^2)
Se_irred = Se_full-Se_split e puramente imaginaria
J_ordered = 2Se_split.
```

Isto refina a auditoria: a Selberg total nao e `J` diretamente, mas sua parte real e exatamente o locus split que produz `J/2`.

Documento teorico associado:

```txt
teorias/prova_beta_split_selberg_j_v1.md
```

## Status de Precedencia

Precedencia verificada:

- Selberg sums finitas sobre polinomios monicos;
- avaliacao geral por Anderson/Evans/van Wamelen segundo Patterson;
- papel de resultantes e discriminantes.

Precedencia ainda nao verificada:

- avaliacao explicita do locus split:

```txt
sum_{x<y} chi(x(1-x)y(1-y))rho((x-y)^2)
= Re(J(rho,rho)^2).
```

Portanto, nao chamar o lema do lab de "conhecido" sem essa etapa.

## Proximo Passo

Buscar uma referencia especifica para Selberg sums restritas ao locus split, ou provar internamente:

```txt
2 Se_split_unordered
= J(rho,rho)^2+J(rho^-1,rho^-1)^2.
```
