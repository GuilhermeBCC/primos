---
id: RES-T-128
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-128
ator: arquiteto
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# RES-T-128 — `migrar.js promote`, com os quatro portões e a recusa testada em cada um

**Estado de execução: `passou`.** Os três ramos do critério de morte foram medidos e nenhum
disparou. Nenhuma entidade de produção foi promovida.

---

## 0. Declaração de papel

**Executor == montador**, como em `T-126`, por ordem direta e registrado no evento de montagem.
Não é conformidade. O parecer de mérito continua sendo de terceiro.

---

## 1. Ramo (a) do critério de morte: procurei a rota que talvez já existisse

Não existe. Medido: as **três** escritas na coluna `Fase` de `propriedade.md` são todas de
inserção e todas gravam `preparada` —

| arquivo | linha | o que grava |
|---|--:|---|
| `migrar.js` | 106 | `prepare-claim` insere linha nova, fase `preparada` |
| `migrar.js` | 226 | `prepare-retraction`, idem |
| `preparar-linhagem.js` | 329 | linhagem preparada, idem |

Nenhuma **atualiza** a coluna. `grep` por quem atribui `record.fase` devolve só leitores
(`projetar-espinha.js`) e validadores (`propriedade.js`, `validar.js`). **O ramo (a) não
disparou:** não havia duplicata a recusar.

---

## 2. O comando

```
node research/ferramentas/migrar.js promote --entidade C-074 --ator <voce> --motivo "<causa>" [--seco true]
```

**Ele muda DUAS colunas, e isso não é formatação.** `propriedade.js` valida que fase `migrada`
exige `origem_atual: research` (`researchOwned` / `expectedOrigin`); mudar só a fase derrubaria
o validador na linha seguinte. Promover é transferir **autoridade**, e são as duas células
juntas que declaram isso. A terceira mudança é a data.

A reescrita é **por célula, na linha exata** — o padrão que `recertificar.js` já usa. Trocar
`preparada` por regex global atingiria qualquer outra linha com o mesmo valor.

---

## 3. Os quatro portões, e a recusa medida em cada um

| # | portão | código do erro | onde foi exercitado |
|--:|---|---|---|
| 1 | fase de origem é `preparada` ou `validada` | `FASE_NAO_PROMOVIVEL` | teste: tenta com `migrada` e com `legado`, recusa nos dois |
| 2 | `compare-claim` devolve `ok` | `DOSSIE_DIVERGE` | **produção:** `C-073` é recusado com *"enunciado legado diverge"* |
| 3 | nenhum parecer bloqueante aberto | `PARECER_BLOQUEANTE_ABERTO` | teste: parecer `aberta`+`bloqueante` recusa; virando `resolvida`, passa |
| 4 | o `Destino` existe em disco | `DESTINO_AUSENTE` | teste: linha aponta para dossiê inexistente |

Mais duas guardas de chamada, também testadas: sem `--ator` e com `--motivo` abaixo de 30
caracteres o comando recusa. Promover é transferir autoridade; quem e por que não são opcionais.

**O portão 2 é o que mais importa e o que quase não existiu.** Promover um dossiê que já
diverge do legado transferiria autoridade para uma cópia que não bate mais. `C-073`, `C-081` e
`C-108` — as três divergências que `OP-321` registrou — são exatamente as que ele barra hoje.

---

## 4. A guarda depois da escrita

Ao entrar em `migrada` a entidade **sai** de `FASES_ISENTAS` de `validar.js` e as regras plenas
voltam. Por isso, depois de escrever, o comando roda `validateResearch` e **desfaz a escrita**
se o validador reprovar, devolvendo `PROMOCAO_INVALIDA`.

Promover não pode deixar o repositório inválido, e descobrir isso no preflight seguinte seria
tarde — e pior, seria com o ledger canônico já escrito.

---

## 5. Registro

A escrita passa por `appendHistory` sobre `propriedade.md`, como `recertificar.js` já faz. O
`motivo` exigido do chamador entra na entrada, junto com a origem e o destino da autoridade.

Se o histórico companheiro faltar, a promoção **não** é desfeita por isso — `validar.js` reporta
o par faltante, e desfazer um ato canônico correto por causa de um log ausente seria trocar um
defeito por outro.

---

## 6. Veredito, ramo por ramo

| ramo | veredito |
|---|---|
| **(a) DUPLICATA** | **NÃO DISPAROU.** Nenhuma rota existia; as três escritas são de inserção |
| **(b) PORTÃO FROUXO** | **NÃO DISPAROU.** Os quatro portões recusam, e a recusa de cada um é exercitada por teste |
| **(c) REGRESSÃO** | **NÃO DISPAROU.** `npm test` 238 passando, 0 falhando; `validar.js` passa com 4514 documentos |

---

## 7. O que o comando deliberadamente NÃO faz

- **não promove em lote.** Uma entidade por chamada, com motivo próprio. Promoção em massa
  esconderia qual foi conferida;
- **não atribui classificação.** `rigor`, `estado_epistemico` e `originalidade` não são tocados:
  transferir autoridade não é reclassificar;
- **não escreve em `fontes-legadas/`**, e não solta um byte dela — o `hash_legado` continua
  exigindo a origem viva em toda fase, inclusive depois de `migrada`;
- **não decide.** Ele recusa o que não pode passar e escreve o que pode. Quem decide **se** uma
  entidade deve ser promovida é o revisor-integrador, e este comando não substitui o parecer.

---

## 8. Duplicata a resolver, e não é minha para resolver

Enquanto eu executava, o revisor de `T-126` (`agente-2`) confirmou a proposta correspondente e
criou **`T-130`**, com o mesmo objeto desta tarefa. É exatamente o cruzamento que a `tarefa.md`
de `T-128` previu por escrito.

`T-130` está em `criada` e o trabalho está feito aqui. **Não a cancelei:** cancelar tarefa de
outro ator é ato de diretor, e eu já estou acumulando papel nesta rodada. Fica nomeada para
quem tem o papel — e o argumento para recusá-la é este documento.
