---
id: STV-mapa-complemento-512-masks-v12-beta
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/mapa_complemento_512_masks_v12_beta.md`
> - **digest da origem:** `856f6e7908c4ca8d…`
> - **o original declara:** *"Status: Resultado experimental / mapa de contabilidade R2, com blocos locais R3."* · *"Nivel de Rigor: R2/R3. A contabilidade global e auditada computacionalmente; as formulas dos"* · *"Status: `PASSOU`"*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_mapa_complemento_512_v12.py

---
# Mapa complemento 512 masks v12

## Autor

Guilherme Farias Lima

## Status

Resultado experimental / mapa de contabilidade R2, com blocos locais R3.

## Nivel de Rigor

R2/R3. A contabilidade global e auditada computacionalmente; as formulas dos
blocos incorporados herdam provas locais R3. O mapa inteiro ainda permanece
beta ate os 11 masks restantes serem fechados.

## Resumo

O mapa v12 incorpora os blocos extremos `(1,0)` e `(5,0)` ao mapa v11. A
cobertura esperada passa de `489/512` para `501/512`.

## Hipotese Central

Os 12 masks dos blocos `(1,0)/(5,0)` sao disjuntos da cobertura v11 e podem ser
somados pela formula agregada:

```txt
S_(1,0) + S_(5,0) = -6p^2 + 48p - 114.
```

## Formula v12

Somando o bloco extremo a v11:

```txt
v11 = 15T5 - 36p^2 + 762p - 3360 + 12up - 222u
extremos = -6p^2 + 48p - 114
v12 = 15T5 - 42p^2 + 810p - 3474 + 12up - 222u
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_mapa_complemento_512_v12.py`
- Resultado: `resultados/auditoria_mapa_complemento_512_v12.txt`
- Status: `PASSOU`
- Cobertura esperada: `501/512`
- Saldo esperado: `11`

## Saldo Restante

O saldo esperado apos v12 fica concentrado em:

```txt
(0,0): 1
(0,1): 3
(0,2): 3
(6,0): 1
(6,1): 3
```

## Red Team

**Possivel contraexemplo:** sobreposicao dos 12 masks extremos com cobertura
v11. A auditoria checa `overlap_ok=True` e `covered_unique=501`.

**Risco de artefato:** medio para o mapa completo, pois ainda e uma soma de
varios blocos importados. Baixo para os blocos novos `(1,0)/(5,0)`, que ja tem
auditoria local e agregada.

**Metrica mede o avanco real?** Sim para reducao de saldo e contabilidade
global; nao mede originalidade historica nem prova dos 11 masks restantes.

**Conclusao:** manter v12 como mapa beta global; usar como base para refinar os
11 masks finais.

## Limitacoes

Ainda nao ha fechamento total dos 512 masks. As assinaturas restantes incluem
casos unitarios e blocos pequenos que podem ser triviais, mas ainda nao foram
provados nesta versao.

## Proximos Testes

1. Refinar `(0,1)`, `(0,2)` e `(6,1)`, com 3 masks cada.
2. Fechar `(0,0)` e `(6,0)`.
3. Criar mapa v13 ou fechamento completo, conforme o saldo restante.
