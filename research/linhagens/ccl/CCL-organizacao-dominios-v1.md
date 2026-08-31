---
id: CCL-organizacao-dominios-v1
tipo_documento: governanca.decisao
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

> **Documento migrado — fase `preparada`.** O legado continua autoritativo até a fase
> `migrada`. O corpo abaixo é o original **verbatim**: nada foi reescrito ou
> reclassificado. Nenhum campo epistemológico foi atribuído — a preparação transcreve,
> não atribui (`research/governanca/protocolos/migracao-entidade.md`).
>
> - **origem legada:** `obsidian/brain/concluidas/dominios_primoriais_amplos/documentos/90_decisoes/organizacao_dominios_v1.md`
> - **digest da origem:** `dbe864a170e45141…`
> - **o original declara:** nada sobre status ou rigor
>
> **Classificação proposta — pendente de confirmação do revisor.** Inserida em 2026-08-31 pelo
> arquiteto, por ordem direta do dono: ler o que o corpo abaixo já transcreve e atribuir o
> nível de verificação que ele sustenta hoje, sem rodar nada. `migracao-entidade.md` reserva
> a atribuição ao revisor — este bloco é proposta para confirmação, não atribuição final.
>
> - **tipo_enunciado:** `observacao`
> - **estado_epistemico:** `apoiado_parcialmente`
> - **rigor:** `R1`
> - **originalidade:** `nao_avaliada`
> - **modo_sustentacao:** `evidencia_computacional`
> - **verificação pendente:** documento processual/de governança — não carrega afirmação científica testável; classificação aqui é só para consistência de schema

---
# Organizacao da Pasta Dominios Primoriais Amplos

> Autoria da pesquisa: Guilherme Farias Lima.  
> Assistencia tecnica: Codex, apenas organizando, validando e documentando a estrutura.  
> Versao: `v1`  
> Data: `2026-05-09`

---

## Validacao computacional

Arquivo de validacao:

```text
../../codigos/validar_organizacao_dominios.py
```

Relatorio gerado:

```text
../../resultados/organizacao_dominios_2026-05-09.md
```

Comando:

```bash
python3 obsidian/brain/pesquisas/dominios_primoriais_amplos/codigos/validar_organizacao_dominios.py
```

---

## Decisao de organizacao

A raiz da pesquisa fica reservada para:

```text
PESQUISA.md
LOG_PESQUISA.md
INDICE_PESQUISA.md
codigos/
resultados/
documentos/
```

Os documentos versionados foram movidos para `documentos/`, agrupados por funcao:

| pasta | funcao |
|---|---|
| `00_taxonomia` | taxonomias e separacao conceitual |
| `10_elevacoes_zeta` | topo, camadas e Elevação |
| `20_comparativos_validacoes` | comparativos, k-folds e extrapolacoes |
| `30_fronteira_cofactor` | fronteira quadratica do cofactor |
| `90_decisoes` | prioridades e organizacao |

---

## Regra de uso

- `PESQUISA.md` continua sendo a sintese cronologica.
- `LOG_PESQUISA.md` continua sendo o registro obrigatorio antes e depois de cada sessao.
- `INDICE_PESQUISA.md` vira o mapa rapido para localizar documentos.
- `codigos/` permanece estavel para nao quebrar comandos existentes.
- `resultados/` permanece estavel porque os scripts geram relatorios nessa pasta.

---

## Resultado esperado

Esta organizacao reduz a mistura entre:

- documentos de teoria;
- validacoes comparativas;
- decisoes de prioridade;
- codigo executavel;
- relatorios gerados.

Assim, a proxima etapa da pesquisa pode localizar rapidamente:

```text
o que foi decidido,
qual codigo validou,
qual relatorio numerico sustenta,
e qual frente deve continuar.
```
