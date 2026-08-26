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
