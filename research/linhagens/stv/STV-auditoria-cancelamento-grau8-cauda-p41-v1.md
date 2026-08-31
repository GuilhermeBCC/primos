---
id: STV-auditoria-cancelamento-grau8-cauda-p41-v1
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
> - **origem legada:** `obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_cancelamento_grau8_cauda_p41_v1.md`
> - **digest da origem:** `ca3fdd9e01c88d9e…`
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
> - **verificação pendente:** rodar/conferir o(s) artefato(s) citado(s) no corpo: auditoria_cancelamento_grau8_cauda_p41.py

---
# Auditoria de cancelamento do residuo p=41 por grau 8+

## Autor

Guilherme Farias Lima

## Status

Resultado experimental local

## Nivel de Rigor

R2 computacional local

## Resumo

A S1-297 confirmou que o subtotal de grau `7` tem residuo `24 mod 36` em
`p=41` e que essa falha nao vem de erro de representante, CSV, tamanho orbital
ou constancia orbital. Esta auditoria mede diretamente os totais por grau dos
`14` fatores em `p=41`, para testar se o grau `8` ou a cauda `8..14` cancela
o residuo setimo.

## Hipotese

Se a falha do grau `7` for apenas um corte artificial por grau, entao a cauda
`8+` deve carregar o complemento modulo `p-5`, cancelando o residuo
`24 mod 36`.

## Predicao

Em `p=41`, esperamos:

- reproduzir o total de grau `7` com residuo `24 mod 36`;
- medir o grau `8` isolado;
- medir a cauda `8..14`;
- verificar se `grau7 + grau8` ou `grau7 + cauda8_14` e divisivel por `36`.

## Criterio de Sucesso

A auditoria passa se os totais por grau forem computados diretamente por
polinomios elementares dos `14` sinais e se a decisao de cancelamento for
registrada sem interpolacao.

## Criterio de Fracasso

Falhar se o sanity check de Legendre falhar, se o total de grau `7` nao
reproduzir o residuo `24 mod 36`, ou se o metodo depender dos CSVs setimos.

## Validacao Computacional

- Arquivo: `validacoes/auditoria_cancelamento_grau8_cauda_p41.py`
- Entrada: definicoes locais dos `14` fatores e dominio `D_4`
- Saida: `resultados/auditoria_cancelamento_grau8_cauda_p41.txt` e
  `resultados/cancelamento_por_grau_p41.csv`
- Status: `PASSOU`.

## Resultado da Auditoria

A validacao computou diretamente os polinomios elementares por grau em `p=41`,
sem usar os CSVs setimos:

- sanity Legendre: `1` zero, `20` residuos, `20` nao-residuos, soma `0`;
- `|D_4|=1974024`, igual ao esperado;
- `grau7=-147648`, residuo `24 mod 36`;
- `grau8=-129192`, residuo `12 mod 36`;
- `grau7+grau8=-276840`, residuo `0 mod 36`;
- `cauda8_14=-437856`, residuo `12 mod 36`;
- `grau7+cauda8_14=-585504`, residuo `0 mod 36`;
- todos os graus positivos somam `-1974024`, residuo `0 mod 36`.

Conclusao conservadora: em `p=41`, o residuo do grau `7` e cancelado ja pelo
grau `8` isolado. Isso apoia a leitura de que a falha era um corte por grau,
nao erro de orbitas setimas. Ainda e apenas evidencia local em um primo; nao
autoriza formula, `X_k` ou `W_3`.

## Red Team

- Risco remanescente: um fechamento modulo `36` em `p=41` nao prova padrao
  geral.
- Risco semantico: soma por grau dos fatores nao deve ser confundida com
  formula para `c_6` ou `W_3`.
- Conclusao: houve cancelamento local por grau `8` em `p=41`, mas `X_k` e
  `W_3` continuam bloqueados ate validacao em mais primos e com significado
  estrutural.
