---
id: STV-formulas-quarticas-tamanho48-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/formulas_quarticas_tamanho48_c4_gamma_v1.md`
> - **digest da origem:** `18c59c1e35471969…`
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_formulas_quarticas_tamanho48_c4_gamma.py

---
# Formulas quarticas das orbitas de tamanho 48 em `M4`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental/formal local.

## Nivel de Rigor

R2 computacional local.

## Resumo

Esta nota registra a primeira derivacao operacional da camada quartica de
`M4 = 24*2^14*c_4(Gamma_e)`: as dez orbitas quarticas de tamanho `48`,
identificadas em S1-255, colapsam em tres formulas de borda.

## Hipotese

Se as orbitas quarticas de tamanho maximo ainda representam termos de borda e
nao conteudo modular, entao seus valores devem repetir polinomios simples ja
vistos nos graus menores.

## Predicao

As dez orbitas de tamanho `48` devem se separar em:

```txt
3 orbitas: (p-5)(p-7)
5 orbitas: 2(p-4)(p-5)
2 orbitas: -6(p-5)
```

## Formulas Candidatas

```txt
C4_05 = (p-5)(p-7)
C4_06 = 2(p-4)(p-5)
C4_18 = 2(p-4)(p-5)
C4_19 = -6(p-5)
C4_21 = 2(p-4)(p-5)
C4_26 = 2(p-4)(p-5)
C4_27 = (p-5)(p-7)
C4_32 = -6(p-5)
C4_35 = (p-5)(p-7)
C4_37 = 2(p-4)(p-5)
```

O subtotal das dez orbitas, incluindo multiplicidade `48`, e:

```txt
S4_48 = 48(p-5)(13p-73).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_formulas_quarticas_tamanho48_c4_gamma.py`
- Comando: `python validacoes/auditoria_formulas_quarticas_tamanho48_c4_gamma.py`
- Resultado: `resultados/auditoria_formulas_quarticas_tamanho48_c4_gamma.txt`
- Status: `PASSOU`.
- Cobertura: 10 orbitas, 480 membros; constancia orbital em `p=5,13,17`;
  formulas dos representantes e subtotal em `p=5,13,17,29,37,41,53`.

## Red Team

- Contraexemplo simples: qualquer membro de uma orbita de tamanho 48 com valor
  diferente do representante em `p=5,13,17`, ou qualquer representante que
  falhe a formula em um dos sete primos auditados.
- Risco de artefato: as formulas foram inferidas de `p=13,17`; por isso a
  auditoria testa representantes em mais primos antes de registrar o subtotal.
- Explicacao alternativa: as formulas podem ser apenas camada de borda, sem
  relacao com `X_k` ou `W_3`.
- Conclusao: manter como fechamento parcial do grau 4, nao como evidencia
  modular.

## Limitacoes

Esta nota fecha apenas `480` dos `1001` termos quarticos. As outras `30`
orbitas seguem abertas. O resultado nao valida `X_k`, formas modulares ou
`W_3`.

## Proximos Testes

1. Atacar as orbitas quarticas de tamanho `24`.
2. Consolidar subtotal parcial `48+24`.
3. Recomparar o prefixo quartico parcial contra `R_ge4` somente depois de
   fechar blocos suficientes.
