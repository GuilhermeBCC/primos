---
id: STV-subtotal-quartico-48-24-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/subtotal_quartico_48_24_c4_gamma_v1.md`
> - **digest da origem:** `1a6f4c6c6e9439b8…`
> - **o original declara:** *"Status: Resultado experimental/formal local."* · *"Nivel de Rigor: R2 computacional local."* · *"Status: `PASSOU`."*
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_subtotal_quartico_48_24_c4_gamma.py

---
# Subtotal quartico das orbitas de tamanho 48 e 24

## Autor

Guilherme Farias Lima

## Status

Resultado experimental/formal local.

## Nivel de Rigor

R2 computacional local.

## Resumo

Esta nota consolida os dois maiores blocos orbitais do grau 4 de
`M4 = 24*2^14*c_4(Gamma_e)`: as 10 orbitas de tamanho `48` de S1-256 e as 17
orbitas de tamanho `24` de S1-257. A cobertura total e de `888/1001` termos
quarticos.

## Hipotese

Se as formulas de S1-256 e S1-257 foram contabilizadas corretamente, entao a
soma por multiplicidades deve produzir um subtotal polinomial unico.

## Predicao

```txt
S4_48    =  48(p-5)(13p-73)
S4_24    = -24(p-5)(p^2 - 26p + 127)
S4_48_24 = -24(p-5)(p^2 - 52p + 273)
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_subtotal_quartico_48_24_c4_gamma.py`
- Comando: `python validacoes/auditoria_subtotal_quartico_48_24_c4_gamma.py`
- Resultado: `resultados/auditoria_subtotal_quartico_48_24_c4_gamma.txt`
- Status: `PASSOU`.
- Cobertura: `27` orbitas, `888/1001` membros quarticos; subtotal validado em
  `p=5,13,17,29,37,41,53`.

## Red Team

- Contraexemplo simples: cobertura diferente de `27` orbitas ou `888` membros,
  formula de representante falhando em algum primo, ou subtotal divergindo da
  soma direta por multiplicidade.
- Risco de artefato: erro de sinal no subtotal `S4_24`, pois ele muda de sinal
  ja nos primos testados.
- Anomalia capturada: a primeira forma escrita para `S4_48`,
  `48(13p^2-158p+485)`, estava errada. A auditoria de subtotal refutou essa
  forma e forçou a correcao para `48(p-5)(13p-73)`.
- Explicacao alternativa: o subtotal ser polinomial nao implica que o grau 4
  inteiro seja polinomial.
- Conclusao: usar apenas como gate contábil antes de atacar orbitas menores.

## Limitacoes

Restam 13 orbitas quarticas, totalizando 113 termos. Esta nota nao valida
`X_k`, formas modulares ou `W_3`.

## Proximos Testes

1. Derivar as 6 orbitas de tamanho `12`.
2. Auditar as orbitas pequenas `8`, `6`, `3` e `2`.
3. Consolidar o grau 4 completo antes de recomparar com `R_ge4`.
