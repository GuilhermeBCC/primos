---
id: STV-subtotal-sextico-48-24-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/subtotal_sextico_48_24_c4_gamma_v1.md`
> - **digest da origem:** `8217f47a05715a8c…`
> - **o original declara:** *"Status: Resultado experimental."* · *"Nivel de Rigor: R2 computacional local composicional."* · *"Status: `PASSOU`."*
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
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_subtotal_sextico_48_24_c4_gamma.py

---
# Subtotal sextico acumulado `48+24`

## Autor

Guilherme Farias Lima

## Status

Resultado experimental.

## Nivel de Rigor

R2 computacional local composicional.

## Resumo

Esta nota consolida os dois maiores blocos sexticos ja auditados:

- `S6_48 = 48(9p^2 - 4p u_p - 256p + 54u_p + 1157)`;
- `S6_24 = 24(18p^2 - 10p u_p - 304p + 72u_p + 1136)`.

## Hipotese Central

O subtotal acumulado dos blocos de tamanho `48` e `24` e:

```txt
S6_48_24 = 24(36p^2 - 18p u_p - 816p + 180u_p + 3450).
```

## Validacao Computacional

- Arquivo: `validacoes/auditoria_subtotal_sextico_48_24_c4_gamma.py`
- Comando: `python validacoes/auditoria_subtotal_sextico_48_24_c4_gamma.py`
- Resultado: `resultados/auditoria_subtotal_sextico_48_24_c4_gamma.txt`
- CSV: `resultados/subtotal_sextico_48_24_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: a primeira execucao detectou erro no termo constante esperado
  (`+4600`). A soma correta de `S6_48+S6_24` e
  `24(36p^2 - 18p u_p - 816p + 180u_p + 3450)`, que passou com diff `0` em
  `p=13,17,29,37,41,53`. O residuo parcial acumulado manteve gcd `24` e sinais
  mistos.

## Red Team

- Contraexemplo simples: erro algébrico ao somar `S6_48` e `S6_24`.
- Risco de artefato: a validacao e composicional; depende dos dois subtotais
  anteriores.
- Explicacao alternativa: o acumulado pode estar correto e ainda assim nao
  explicar os blocos menores.
- Conclusao provisoria: usar como controle antes do diagnostico de tamanho
  `12`.

## Evidencia Formal

- Demonstracao: nao.
- Contraexemplos conhecidos: a formula antiga com constante `+4600` falhou por
  diferenca constante `-27600`; a formula corrigida com `+3450` passou nos
  primos auditados.
- Escopo onde a afirmacao vale: composicao dos subtotais S1-277 e S1-279 em
  `p=13,17,29,37,41,53`.

## Limitacoes

Nao fecha o grau `6` total, nao prova formulas orbitais, nao valida `X_k` e nao
valida `W_3`.
