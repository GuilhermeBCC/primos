---
id: RES-T-278
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-278
ator: cientifico-T278-s1
bundle_id: bundle:a3283bbf-d18c-4161-b1ff-3d6fbafed707
criado_em: 2026-10-28
atualizado_em: 2026-10-28
---

# RES-T-278 — Causas das 138 entradas em `bloqueada` (todas as eras)

**Estado de execução: `passou`** (o critério de morte pré-registrado não disparou). `passou` significa só isso: não prova que o conserto seja bom, nem que o bloqueio custe horas. **Rigor: R1** (contagem sob regras fixas, um instrumento, sem modelo nulo, sem validação independente da codificação). Autor intelectual da pergunta: Guilherme Farias Lima.

## 0. Leitura do objetivo

O `## Objetivo` de `tarefa.md` diz "partindo do estrato mais recente (T >= 200)", copiado da OP-946. Isso contradiz o critério de morte e as exigências do planejador. Prevaleceram o critério de morte e as exigências: classificadas as **138 entradas de todas as eras**; o estrato T >= 200 é medida descritiva (§3), não gatilho.

## 1. Denominador (script `classificar_bloqueios_t278.js`, saída `tabelas/resumo_t278.json`)

| quantidade | valor |
|---|--:|
| diretórios `T-*` varridos em `research/tarefas` | 278 |
| eventos `.md` lidos em `*/eventos/` | 3787 |
| eventos ilegíveis | 0 |
| eventos `tipo_evento: tarefa.transicao` | 3495 |
| entradas com `estado_destino: bloqueada` (denominador) | **138** |
| controle: contagem crua de `^estado_destino: bloqueada$` em qualquer tipo de evento | 138 (igual) |
| controle: 138 de `RES-T-272` §3 (outro script, `medir_bloqueios_t272.js`) | confere |
| entradas **sem causa** (SEM_CAUSA) | **5** (3,6%) |
| entradas em que mais de uma regra casa | 32 (23,2%) |

Origem (`estado_anterior`): `montando_contexto` 62, `em_revisao` 46, `reivindicada` 10, `contexto_pendente` 6, `em_conformidade` 4, `executando` 4, `contexto_pronto` 4, `resultado_entregue` 1, `devolvida` 1 (mesmo que `RES-T-272`: 62 e 46).

## 2. Codificação e congelamento

`tabelas/codificacao_causas.json`: 13 regras ordenadas (regex sobre o `motivo` normalizado, `estado_anterior` opcional), desempate = primeira regra da lista que casa, residual = SEM_CAUSA. Cada regra traz, **gravado antes da contagem**, o conserto candidato (tipo, arquivo, mecanismo) ou `nenhum`/`decisao`. `sha256` (LF) = `3056319ac4a0cad20b7c3c9886986a6c16cdb48725eda3ec01999113944e188d`, registrado em `tabelas/pre-registro.txt` antes da primeira execução; o classificador aborta se o hash do arquivo diferir do `--sha256` informado. A execução foi única; não houve v2.

**Limite declarado:** antes de escrever as regras li a lista dos motivos das 138 entradas (script de inspeção, sem contagem por causa, não versionado: só imprimia `tarefa|evento|estado|ator|motivo[:230]`). A codificação, portanto, **não é cega aos dados**: a contagem mostra quantas entradas cada regra fixa captura, não que as 13 categorias sejam a partição natural. Os campos `conserto` são julgamento meu, não medição.

## 3. Resultado (cada linha: contagem exata, `classificar_bloqueios_t278.js`)

| causa (regra) | n | T<100 | 100-199 | T>=200 | conserto pré-registrado | n >= 20 e conta |
|---|--:|--:|--:|--:|---|---|
| R05 parecer bloqueante sem aresta de devolução | **42** | 16 | 22 | 4 | ferramenta: `tarefas.js`, aresta `em_revisao -> devolvida` | **sim** |
| R02 cancelamento sem aresta direta | 17 | 16 | 1 | 0 | ferramenta: `tarefas.js`, arestas `montando_contexto/contexto_pendente -> cancelada` | não (17) |
| R07 montagem: fonte não resolvida/não congelável | 16 | 8 | 6 | 2 | ferramenta: `montar-contexto.js` | não (16) |
| R01 congelamento de pesquisa (OP-378) | 13 | 7 | 6 | 0 | decisão, sem conserto de ferramenta/norma | não |
| R04 separação de atores impede a ordem servida | 12 | 12 | 0 | 0 | ferramenta: `despertar.js` | não (12) |
| R08 contrato da tarefa defeituoso/duplicado | 9 | 3 | 3 | 3 | ferramenta: `tarefas.js` (validação na criação) | não |
| R10 ato fora do papel/ambiente | 6 | 3 | 3 | 0 | norma: `PAPEIS.md` | não |
| R03 teto de bytes do bundle | 5 | 3 | 2 | 0 | nenhum (teto deliberado) | não |
| SEM_CAUSA | 5 | 4 | 0 | 1 | — | — |
| R13 devolução/entrega sem destino | 4 | 3 | 1 | 0 | ferramenta: `tarefas.js` | não |
| R12 lease/proveniência do bundle | 4 | 1 | 2 | 1 | ferramenta: `tarefas.js` | não |
| R11 bundle incompleto detectado depois de congelar | 4 | 0 | 2 | 2 | ferramenta: `montar-contexto.js` | não |
| R09 objeto removido | 1 | 0 | 1 | 0 | nenhum | não |
| **soma** | **138** | 76 | 49 | 13 | | |

(R06 conformidade não atestada: 0 como causa primária; casa em 2 entradas que R05 captura antes pela ordem.)

**Critério de morte: não disparou.** Uma causa, R05, tem >= 20 entradas (42) com conserto de ferramenta nomeado (arquivo `research/ferramentas/tarefas.js`, mecanismo: acrescentar `devolvida` a `NEXT.em_revisao`; é a candidata A de `RES-T-272`). Nenhuma outra causa chega a 20 como causa primária. Contagem máxima por qualquer regra que case (inclui ambiguidade): R05 45, R08 18, R02 17, R07 17, R11 17; também nenhuma outra chega a 20.

**Estrato T >= 200 (descritivo):** 13 entradas: R05 4, R08 3, R11 2, R07 2, R12 1, SEM_CAUSA 1 (T-200 evento 000010). Nenhuma causa com >= 20 nesse estrato (e com 13 entradas no total isso não é possível).

## 4. Robustez e ressalvas da causa R05

- Ler os primeiros 100 caracteres dos 42 motivos (comando `awk` sobre `entradas_t278.tsv` + `grep -c "bloqueante|reprovado"`): 35 trazem a palavra; os 7 restantes foram lidos e 5 são pareceres bloqueantes (T-105#16, T-112#30, T-126#9, T-155#17, T-159#9). **Dois são recusas de conformidade do integrador, não parecer bloqueante** (T-040#24 e T-077#63, `em_conformidade`), que a ordem das regras levou a R05 em vez de R06. Sem eles R05 = 40; mesmo se se descartassem os 7 não confirmados pela leitura de 100 caracteres, R05 >= 35. Não muda o veredito.
- **A saída por `bloqueada` é deliberada, não esquecimento.** O comentário de `tarefas.js` (cópia do bundle, linhas 102-108) diz que `em_revisao` entrou em `BLOQUEAVEIS` por OP-081 para o parecer bloqueante não ficar preso no topo da fila, e que `DESPERTAR.md` §5 já prescrevia a saída com `--oportunidade`. O "conserto identificável" que satisfaz o critério é a mudança de um desenho que o próprio arquivo defende; se esse desenho é erro ou escolha é pergunta de mérito do `revisor-critico` (e da candidata A, já parecerizada em `RES-T-272` com a guarda das quatro condições), não desta contagem.
- **Contagem não é custo.** Esta tarefa conta entradas, não horas nem rodadas. Que 42 entradas tenham um conserto nomeado não mostra que ele reduza horas de bloqueio. A coincidência numérica 42 (R05 aqui) com 42 (elegíveis da candidata A em `RES-T-272`) é de quantidades **diferentes** (entradas em `bloqueada` por parecer × devoluções do crítico sem bloqueante e sem repasse); não as tomo como a mesma medida.
- **Verificação de R02:** `tarefas.js` (comentário, linhas 111-124) recusou a aresta direta `contexto_pendente -> cancelada` por deliberação do planejador (`cancelada` fora de `EXIGEM_ATOR`; cancelar é ato do diretor). R02 tem 17 (< 20) e 16 delas são de T<100, antes de `OP-714`; esta contagem não mostra que haja demanda atual dessa aresta.
- **Poder de resolução:** 13 regras com regex em português ASCII; 5 entradas ficaram sem causa (T-058#4, T-076#15, T-082#10, T-099#4, T-200#10). T-099#4 (duplicidade com T-097) escapou de R08 porque o motivo grafa `objetivo_identico=true`, não `objetivo identico`: erro de regex que não corrijo (v2 não foi feita; causa atribuída: R08 teria 10, sem efeito no veredito). Isto é afirmação de leitura do motivo, não de comando.
- **Não medido:** horas em `bloqueada`; saída de cada entrada (volta a `contexto_pendente` ou `cancelada`); se o motivo textual é a causa real (o texto é de quem bloqueou, não verificado contra o parecer ou a OP citada); era por data de calendário (usei o número da tarefa, `T<100/100-199/>=200`).

## 5. Reprodução

```
node research/tarefas/T-278/outbox/codigo/classificar_bloqueios_t278.js --sha256 3056319ac4a0cad20b7c3c9886986a6c16cdb48725eda3ec01999113944e188d
```

| artefato | sha256 (LF) |
|---|---|
| `outbox/codigo/classificar_bloqueios_t278.js` | `f019ef01ac80c64db9c717df04c6317775c98291688fb63ecb94dd215a2bc12f` |
| `outbox/tabelas/codificacao_causas.json` | `3056319ac4a0cad20b7c3c9886986a6c16cdb48725eda3ec01999113944e188d` |
| `outbox/tabelas/resumo_t278.json` (= `saida_classificacao.txt`) | `f119056208d09e2daa493a2490b46c1a8f1a8bcbfb9814e48e2483fe73c92308` |
| `outbox/tabelas/entradas_t278.tsv` | `02d418a01e28372325dcf60e7a826f60e4d0da9376d5b57021902da30d47e149` |
| `outbox/tabelas/pre-registro.txt` | `da5c3020af010445a26bb9ed8e8e2df620c30a5d61e3ff503b8af0569d6b30ec` |

Máquina/runtime: Node local, Windows 11; leitura de 3787 arquivos, sem benchmark de tempo.

## 6. Proposta registrada

`outbox/propostas.md`: uma oportunidade (tipo `pesquisa`) para medir o tempo em `bloqueada` das 42 entradas R05 antes de decidir a aresta. Nenhum conserto foi feito; nenhuma oportunidade foi criada diretamente (papel §9.5).

## 7. Transferência

A estrutura abstrata (classificar por causa os eventos de saída lateral de uma máquina de estados e perguntar quais têm conserto nomeável) se aplica a outra frente? **Sim**: às entradas em `devolvida` (RES-T-272 candidata A/B) e às saídas de `bloqueada`; custo de testar: reutilizar o classificador com outra codificação (< 1 h); risco de falsa analogia: o motivo textual de `devolvida` é gravado por quem devolve, com viés próprio, e a contagem de entradas não mede horas.
