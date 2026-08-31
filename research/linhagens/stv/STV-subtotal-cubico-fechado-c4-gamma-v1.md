---
id: STV-subtotal-cubico-fechado-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/subtotal_cubico_fechado_c4_gamma_v1.md`
> - **digest da origem:** `46a2a6d98f258251…`
> - **o original declara:** *"Status: Resultado experimental/formal local para o subtotal das orbitas cubicas ja"* · *"Nivel de Rigor: R2 computacional/formal local."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_subtotal_cubico_fechado_c4_gamma.py

---
# Subtotal Cubico Fechado de `c_4(Gamma_e)`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental/formal local para o subtotal das orbitas cubicas ja
fechadas.

## Nivel de Rigor

R2 computacional/formal local.

## Objetivo

Consolidar as orbitas cubicas fechadas em S1-248 e S1-249 antes de procurar
conteudo aritmetico nas orbitas restantes. Esta nota nao usa `X_k`, `W_3`,
regressao, `3F2` ou formas modulares.

## Hipotese

As oito orbitas cubicas ja fechadas somam um subtotal polinomial:

```txt
S3_fechado(p)=24(15p^2 - 156p + 405).
```

## Blocos Usados

Orbitas de tamanho 48:

```txt
C3_07=(p-5)(p-7)
C3_10=2(p-4)(p-5)
C3_13=2(p-4)(p-5)
```

Logo:

```txt
S3_48=48(C3_07+C3_10+C3_13)=48(p-5)(5p-23).
```

Orbitas de tamanho 24:

```txt
C3_01=2(p-4)(p-5)
C3_05=(p-5)(p-7)
C3_12=(p-5)(p-7)
C3_14=-6(p-5)
C3_15=(p-5)(p-7)
```

Logo:

```txt
S3_24=24(C3_01+C3_05+C3_12+C3_14+C3_15)
     =24(5p^2-60p+175).
```

Somando:

```txt
S3_fechado=S3_48+S3_24
          =24(15p^2 - 156p + 405).
```

Este bloco cobre:

```txt
3*48 + 5*24 = 264
```

dos `364` termos cubicos. Restam `100` termos nas orbitas de tamanho `12`, `8`
e `4`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_subtotal_cubico_fechado_c4_gamma.py`
- Resultado: `resultados/auditoria_subtotal_cubico_fechado_c4_gamma.txt`
- Status esperado: `PASSOU`

## Red Team

**Possivel contraexemplo:** uma formula de classe correta mas multiplicidade
errada mudaria o subtotal sem aparecer nas auditorias por representante.

**Risco de artefato:** medio-baixo. A auditoria recomputa cada representante
por soma direta em `D4`, multiplica pelas orbitas `48/24` e compara contra a
formula agregada.

**Metrica mede o avanco real?** Sim para consolidar 264 termos cubicos como
polinomiais. Nao mede o grau 3 total e nao valida `W_3`.

**Explicacao alternativa:** as orbitas de maior impacto podem ser puramente de
borda; se houver conteudo aritmetico no grau 3, ele deve estar entre as orbitas
menores ainda abertas.

**Conclusao:** manter como subtotal fechado R2 e usar como controle antes de
derivar as classes restantes.

## Limitacoes

1. Nao fecha as orbitas de tamanho `12`, `8` e `4`.
2. Nao calcula o bloco cubico total.
3. Nao valida `X_k`, `W_3` ou qualquer interpretacao modular.

## Proximo Passo

Derivar as orbitas cubicas restantes por tamanho crescente ou por repeticao de
valores na classificacao S1-247.
