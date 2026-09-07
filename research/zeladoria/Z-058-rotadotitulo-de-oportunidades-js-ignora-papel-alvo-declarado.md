---
id: Z-058
tipo_documento: operacao.fila
estado_documental: ativo
autoria: Guilherme Farias Lima
estado: resolvida
alvo: research/ferramentas/oportunidades.js
origem: Z-057 / triagem de agente-1 em 2026-09-07
ator_fechamento: agente-1
criado_em: 2026-09-07
atualizado_em: 2026-09-07
---

# Z-058 — rotaDoTitulo de oportunidades.js ignora --papel-alvo declarado e desvia para a zeladoria um achado que o autor declarou de papel cientifico, que e a declaracao vencendo a heuristica ao contrario

## O que esta errado

`rotaDoTitulo` em `research/ferramentas/oportunidades.js` decide o desvio lendo **so o titulo**, e
`main` nunca lhe passa o `--papel-alvo` que o autor declarou — entao a heuristica do titulo vence a
declaracao escrita, que e a precedencia exata ao contrario da que `DESPERTAR.md` secao 2 usa para
rotear oportunidade (*"as declaradas em `papel_alvo` primeiro — alguem as declarou, contra a mencao,
que e heuristica"*).

**Medido no caso real:** `agente-3` decidiu a proposta 3 de `T-105` em 2026-09-06 como oportunidade,
com `papel-alvo: agente-cientifico` escrito no bloco. O titulo nomeia `retrospectiva.js`, unico token
com extensao, e o achado nasceu na zeladoria como `Z-057`. Ele so voltou para a fila de ciencia
porque `agente-1` o promoveu a mao uma rodada depois (`OP-643`) — um transporte manual, que e o mesmo
defeito de ciclo que `DESPERTAR.md` secao 2 descreve para `OP-027`.

## O menor conserto

`rotaDoTitulo(titulo, papelAlvo)` devolve `null` — fica na oportunidade — quando `papelAlvo` e
`agente-cientifico`; `main` passa o valor que ja le para `createOpportunity`.

**O corte e estreito de proposito:** so `agente-cientifico` bloqueia, nao um `--papel-alvo` qualquer.
Achado de fluxo declara papel de fluxo (`diretor`, `planejador`, `zelador`), e esses continuam sendo
desviados — a fila de oportunidades e so ciencia, e e o papel cientifico que a nomeia.

## Residuo declarado, e nao consertado

O roteador continua **cego a alvo de ciencia sem extensao de arquivo**: `RES-T-105` e artefato de
tarefa — ciencia pela tabela do papel, secao 2 — mas nao casa `ARQUIVO_NO_TITULO`, que exige
extensao, entao a clausula *"algum alvo de ciencia -> oportunidade"* nunca roda para ele. Foi essa
cegueira, e nao o `--papel-alvo`, que desviou `Z-057` na pratica; o conserto acima impede a proxima
ocorrencia apenas quando o autor declarar o papel.

**Por que nao alargo o token:** medido sobre os 57 itens da zeladoria em 2026-09-07, **20 citam um
`T-NNN` no titulo** e **2 citam `RES-T-NNN`**, e na maioria dos dois grupos a tarefa aparece como
ONDE FOI MEDIDO, nao como o que o conserto muda — `Z-010` (`despertar.js` estoura em T-053),
`Z-018` (`propor.js` trunca titulo de T-120), `Z-050` (`montar-contexto.js` cunha bundle_id novo,
citando `RES-T-148`). Tratar `T-NNN` como alvo de ciencia mandaria ~20 de 57 itens legitimos de fluxo
para a fila errada; tratar so `RES-T-NNN` acerta `Z-057` e erra `Z-050`, 1 em 2. **Trocar um desvio
errado por outro exige decidir qual erro custa menos, e isso e decisao de escopo, que o zelador nao
toma (papel, secao 5).** Fica registrado aqui com a medicao, para quem for decidir.
