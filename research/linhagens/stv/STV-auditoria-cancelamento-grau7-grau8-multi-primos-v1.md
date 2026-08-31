---
id: STV-auditoria-cancelamento-grau7-grau8-multi-primos-v1
tipo_documento: avaliacao.relatorio_validacao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-18
atualizado_em: 2026-08-18
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **`criado_em`/`atualizado_em` datam esta preparação, não a origem legada** — a datação original, se existir, está no corpo verbatim abaixo (ou no bloco `o original declara`, quando reconhecida).
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau7_grau8_multi_primos_v1.md`
> - **digest da origem:** `c9a23bec0d426f66…`
> - **o original declara:** *"Status: Resultado experimental local"* · *"Nivel de Rigor: R2 computacional local"* · *"Status: `PASSOU`."*
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `veredito`
> - **estado_epistemico:** `apoiado`
> - **rigor:** `R2`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_cancelamento_grau7_grau8_multi_primos.py

---
# Auditoria multi-primo do cancelamento grau 7 + grau 8

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R2 computacional local

## Resumo

A S1-298 mostrou que, em `p=41`, o residuo modulo `p-5` do grau `7` e
cancelado pelo grau `8`. Esta nota repete a decomposicao direta por grau nos
seis primos auditados `13,17,29,37,41,53`, sem usar CSVs setimos, para testar
se o fechamento `grau7+grau8` e padrao.

## Hipotese

Se o residuo setimo e um corte artificial por grau, entao `grau7+grau8` ou
`grau7+cauda8_14` deve ser divisivel por `p-5` em todos os primos auditados.

## Predicao

Para cada primo `p`, a auditoria deve medir:

- `grau7 mod (p-5)`;
- `grau8 mod (p-5)`;
- `(grau7+grau8) mod (p-5)`;
- `cauda8_14 mod (p-5)`;
- `(grau7+cauda8_14) mod (p-5)`;
- soma de todos os graus positivos.

## Criterio de Sucesso

A auditoria passa se os sanity checks de Legendre e tamanho de `D_4` passarem
em todos os primos e se a decisao de fechamento for registrada sem
interpolacao.

## Criterio de Fracasso

Falhar se algum sanity check falhar ou se o metodo depender dos CSVs de grau
`7`.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_cancelamento_grau7_grau8_multi_primos.py`
- Entrada: definicoes locais dos `14` fatores e dominio `D_4`
- Saida: `resultados/auditoria_cancelamento_grau7_grau8_multi_primos.txt` e
  `resultados/cancelamento_grau7_grau8_multi_primos.csv`
- Status: `PASSOU`.

## Resultado da Auditoria

A validacao direta passou nos seis primos `13,17,29,37,41,53`:

- `sanity_all=True`;
- `grau7_plus_8_all=True`;
- `grau7_plus_cauda8_14_all=True`;
- `todos_graus_positivos_all=True`.

Tabela de residuos:

```txt
p=13 mod=8  g7=0  g8=0  g7+g8=0
p=17 mod=12 g7=0  g8=0  g7+g8=0
p=29 mod=24 g7=0  g8=0  g7+g8=0
p=37 mod=32 g7=0  g8=0  g7+g8=0
p=41 mod=36 g7=24 g8=12 g7+g8=0
p=53 mod=48 g7=0  g8=0  g7+g8=0
```

Conclusao conservadora: `grau7+grau8` fecha modulo `p-5` em todos os seis
primos auditados. Em cinco deles cada grau ja fecha isoladamente; em `p=41`,
o grau `8` cancela a falha do grau `7`. Isso apoia a leitura de corte por grau,
mas ainda nao prova formula nem objeto modular.

## Red Team

- Risco semantico: divisibilidade modular multi-primo ainda nao e formula.
- Risco de interpretacao: fechamento de `grau7+grau8` pode vir de identidade
  elementar dos `14` fatores, nao de objeto modular novo.
- Conclusao: `X_k` e `W_3` continuam bloqueados ate haver explicacao
  estrutural e validacao alem de seis primos.
