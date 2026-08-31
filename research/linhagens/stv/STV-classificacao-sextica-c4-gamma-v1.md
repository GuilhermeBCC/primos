---
id: STV-classificacao-sextica-c4-gamma-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/classificacao_sextica_c4_gamma_v1.md`
> - **digest da origem:** `e3ff569c540ed590…`
> - **o original declara:** *"Status: Diagnostico computacional."* · *"Nivel de Rigor: R1/R2 computacional."* · *"Status: `PASSOU`."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `identidade`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`, `demonstracao_formal`
> - **verificação pendente:** conferir a demonstração linha a linha; nenhum marcador de conclusão (∎/QED) foi encontrado no corpo; rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_classificacao_sextica_c4_gamma.py

---
# Classificacao sextica de `M4`

## Autor

Guilherme Farias Lima

## Status

Diagnostico computacional.

## Nivel de Rigor

R1/R2 computacional.

## Resumo

Esta nota classifica os termos de grau `6` na expansao de `M4` usando a mesma
acao aplicada aos graus `3`, `4` e `5`: permutacoes das quatro variaveis por
`S4` e troca global `0<->1`. O objetivo e criar a tabela orbital antes de
qualquer tentativa de ajuste aritmetico ou interpretacao por `X_k`/`W_3`.

## Hipotese

Os `binom(14,6)=3003` termos sexticos se particionam em orbitas sob `S4` e
troca global `0<->1`, e cada orbita tem valor constante por representante para
primos pequenos.

## Predicao

A auditoria deve obter:

- exatamente `3003` termos sexticos;
- orbitas completas sob a acao do grupo;
- constancia de valor por classe em `p=5,13`;
- CSV com representante, tamanho e valores por primo.

## Criterio de Sucesso

O teste passa se a contagem total for `3003`, todas as classes coincidirem com
suas orbitas completas e os valores forem constantes dentro de cada classe nos
primos auditados.

## Criterio de Fracasso

Falhar se alguma classe nao for uma orbita completa, se a contagem total nao
for `3003`, ou se dois membros da mesma classe tiverem valores diferentes em
`p=5` ou `p=13`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_classificacao_sextica_c4_gamma.py`
- Comando: `python validacoes/auditoria_classificacao_sextica_c4_gamma.py`
- Resultado: `resultados/auditoria_classificacao_sextica_c4_gamma.txt`
- CSV: `resultados/classificacao_sextica_c4_gamma.csv`
- Status: `PASSOU`.
- Resultado: `3003` termos sexticos particionados em `96` orbitas; histograma
  de tamanhos `{1: 1, 4: 1, 6: 3, 8: 2, 12: 11, 24: 38, 48: 40}`. As orbitas
  completas e a constancia por classe foram auditadas em `p=5,13`.

## Red Team

- Contraexemplo simples: classe agrupada por canonicidade, mas menor que a
  orbita real.
- Risco de artefato: constancia em `p=5,13` nao implica formula para todos os
  primos.
- Explicacao alternativa: a classificacao pode ser correta, mas as formulas
  sexticas podem exigir novos invariantes.
- Conclusao provisoria: usar apenas como mapa de trabalho; nao validar `X_k` ou
  `W_3`.

## Evidencia Formal

- Demonstracao: nao.
- Contraexemplos conhecidos: nenhum na auditoria `p=5,13`.
- Escopo onde a afirmacao vale: classificacao combinatoria dos `3003` termos e
  constancia experimental por classe nos primos auditados.

## Limitacoes

Nao deriva formulas de grau `6`, nao consolida `B6`, nao valida `X_k` e nao
valida `W_3`.
