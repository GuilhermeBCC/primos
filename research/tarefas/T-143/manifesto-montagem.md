---
id: montagem:T-143:905d4e83-24f4-4ff5-a740-02fe5ab13004
tipo_documento: operacao.manifesto_contexto
estado_documental: em_revisao
criado_em: 2026-09-07
atualizado_em: 2026-09-07
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-143
papel: agente-cientifico
tarefa_sha256: e5f6e45349029ab2a644a2efab2f200598ca19d029ea17eea83714066650e142
tarefa_contrato_sha256: a9ef02b8ec2e6d461f5bb53c7dce404e221c1fad3a98f37f56cc5aeac3e0a97b
outbox: [resultado.md]
outbox_opcional: [codigo/*.cpp, codigo/*.js, codigo/*.py, codigo/*.sh, propostas.md, tabelas/*.csv, tabelas/*.json, tabelas/*.tsv, tabelas/*.txt]
---

# Plano automático de contexto — T-143

## Instrucoes

ORIGEM: `OP-546`, criada por `RC-PROP-LINGUAGEM-ASERCAO`. Ordem direta do dono em 2026-08-31
para transformar em tarefa.

QUEM NAO DEVE EXECUTAR: o arquiteto. As duas conferencias do driver que criam a ambiguidade —
`conferir_citacoes` (`T-135`) e `conferir_numeros` (`T-138`) — foram escritas por ele, e foi ele
que as pendurou no mesmo objeto do veredito auditado. Julgar a fronteira que ele mesmo borrou e
o acumulo de papel que este fluxo existe para impedir.

O QUE ESTA MEDIDO, e `OP-546` traz o mapa das linhas:

| campo de `resumo.json` | quem produz | quem confere |
|---|---|---|
| `auditor` | o auditor independente | re-derivado de `spec.json` e `report.json`, em SUBPROCESSO |
| `citacoes` | o proprio driver | **ninguem** |
| `numeros` | o proprio driver | **ninguem** |

`audita()` recebe APENAS `spec` e `report`. As conferencias da porta leem o DISCO, que o auditor
nao ve — logo sao auto-relato no sentido estrito: verdadeiras, uteis, e nao verificadas por
ninguem que possa discordar. O comentario do proprio `audita()` diz por que e subprocesso e nao
import: *"o auditor tem de poder discordar do motor, e dividir processo com o codigo sob
auditoria e como isso deixa de ser verdade."*

O QUE FAZER:

1. ESCOLHER A FORMA, e justificar a escolha: (i) um campo por veredito declarando a natureza —
`verificado_por: "auditor" | "driver"` —, ou (ii) separacao estrutural em dois blocos no
`resumo.json`. A (ii) e mais dificil de atravessar por descuido; a (i) e menos invasiva para
quem ja le o artefato. Decida com argumento, nao por gosto.

2. O TESTE QUE CONGELA, e ele e a parte que nao pode faltar. O acervo irmao
(`descobrir-algo-novo`) chama isto de **fronteira honesta** e ja aplica a instrumentacao de
custo: tempo de relogio e contagem de operacoes ficam FORA do relatorio auditavel porque o
auditor nao tem como reconferi-los, e vao para artefato separado — com um teste que congela o
conjunto de chaves do relatorio, para a fronteira nao ser cruzada por descuido. Faca o mesmo:
um teste que falhe quando alguem acrescentar chave nova ao bloco auditado sem decidir de que
lado ela fica.

3. NAO MUDAR NENHUM VALOR. Nenhum veredito se move, nenhuma contagem muda. Se a mudanca fizer
algum numero mudar, o ramo (a) do criterio de morte disparou.

POR QUE AGORA, e a janela e estreita: `PROP-LINGUAGEM-ASERCAO` propoe um QUARTO veredito
(`verdadeiro`/`falso` sobre dados), que tambem le disco e tambem ficaria fora do alcance do
auditor. Nomear a distincao antes de acrescentar o terceiro campo do mesmo tipo custa uma linha;
depois custa uma migracao. `OP-546` diz isso e e a razao de ela ser `registro` e nao `defeito`.

ENTRADAS POR CAMINHO: `research/oportunidades/OP-546-*.md`;
`research/ferramentas/harness/motor.py` (`main()` por volta de :528-:552, e `audita()`);
`research/tarefas/T-135/outbox/resultado.md` e `research/tarefas/T-138/outbox/resultado.md`;
`research/entregas/PROP-LINGUAGEM-ASERCAO.md` §3.1 e §8;
`research/ferramentas/harness/PROVENIENCIA.md`.

O QUE NAO FAZER: nao tocar em `versoes/`; nao mexer na semantica de veredito nenhum; nao
acrescentar conferencia nova — esta tarefa ARRUMA a casa, nao aumenta a casa; nao mexer no
dossie de `C-074`, que e `T-137`.

CRITERIO DE ACEITACAO: a entrega mostra o `resumo.json` antes e depois, a forma escolhida com o
argumento, o teste que congela as chaves com a saida dele falhando ao acrescentar chave nova de
proposito, `npm test`, `validar.js`, e a declaracao de que nenhum valor mudou.

---

## O QUE A MONTAGEM MEDIU, e muda a leitura do item 1

Isto e MEDICAO do disco em 2026-09-07, nao veredito. A escolha do item 1 continua sendo do
executor, e continua exigindo argumento.

**`OP-546` foi ENCERRADA em 2026-09-01, depois de esta tarefa ser criada.** A tarefa nasceu em
`2026-09-01T00:48:29.574Z` (evento `000001`); o encerramento da oportunidade e da mesma data e
esta na secao `## Decisão` do `OP-546` congelado neste bundle, com a entrada 3 do
`OP-546-*.log.md`, tambem congelado: *"conserto real: motor.py agora escreve verificado_por
(auditor|driver) em cada campo de veredito de resumo.json"*.

**Efeito no item 1: a forma (i) JA ESTA NO DISCO.** `grep -c 'verificado_por'` sobre
`research/ferramentas/harness/motor.py` devolveu **4** em 2026-09-07 — uma no comentario que cita
`OP-546` e tres nas atribuicoes. As tres linhas estao no `motor.py` congelado neste bundle, em
`main()`:

```
:614   r["auditor"]  = {"codigo": codigo, "veredito": veredito, "verificado_por": "auditor"}
:621       "verificado_por": "driver",          # dentro de r["citacoes"]
:623   r["numeros"]  = {**numeros, "verificado_por": "driver"}
```

Logo o item 1 NAO e mais "implementar a forma escolhida". E **julgar a forma que ja esta la**:
dizer, com argumento, se (i) basta para o que o ramo (b) do criterio de morte exige, ou se (ii)
— separacao estrutural em dois blocos — e necessaria. As duas respostas continuam abertas, e
nenhuma delas esta decidida aqui. Se a resposta for (ii), a mudanca estrutural move a FORMA e
nao os VALORES, e o ramo (a) do criterio de morte continua valendo com a mesma leitura.

**O item 2 continua inteiro, e e o trabalho novo desta tarefa.** A propria `OP-546` deixou o
teste de fora DE PROPOSITO, e escreveu por que: *"A parte explicitamente 'não decidida' na OP
(se a distinção também vira teste que congela o conjunto de chaves de `resumo.json`) foi deixada
de fora de propósito — é decisão de formato mais ampla que a OP mesma não fechou."* Esse e
exatamente o ramo (b) do criterio de morte de `T-143`: rotulo sem trava reprova.

**Busca registrada, com o denominador correto.** Executada em 2026-09-07 sobre
`research/testes/` e `test/` — os dois diretorios que `test/run.js` enumera, e ambos os arquivos
citados estao congelados neste bundle:

| consulta efetiva | raizes | hits | leitura |
|---|---|--:|---|
| `deepEqual(Object.keys` ou `deepStrictEqual(Object.keys` ou `Object.keys(resumo` | `research/testes/`, `test/` | **1** | `operacao.test.js:5416`, sobre `ITENS_GATILHO` (zeladoria) — **outro objeto**. Nenhum sobre `resumo.json` |
| `fronteira honesta` (case-insensitive) | `research/testes/`, `test/`, `motor.py` | **0** | o idioma nao chegou ao lado deste repositorio que roda; as 3 ocorrencias vivas estao em `versoes/.../solution_graph.py`, que e copia congelada e NAO pode ser tocada (ramo (c)) |
| `resumo.auditor` ou `resumo.citacoes` ou `resumo.numeros` | `research/testes/operacao.test.js` | **10** | os campos ja sao asseridos por VALOR em 4 testes; nenhum por CONJUNTO DE CHAVES |

CONTROLE POSITIVO, e ele reaparece: a linha `5416` prova que o idioma "congelar o conjunto de
chaves com `assert.deepEqual(Object.keys(...).sort(), [...])`" ja e usado neste repositorio, so
que sobre outro objeto. A receita reencontrou um caso conhecido, entao o negativo sobre
`resumo.json` nao e cegueira do instrumento.

DENOMINADOR: o resultado acima e **"zero hits para estas consultas nestas raizes"**, nao "o teste
nao existe em lugar nenhum". `versoes/` foi deliberadamente excluido do bundle e NAO foi varrido
por estas consultas (ver `Exclusoes`); e a busca e por grafia literal, entao um teste equivalente
escrito com outra API (`Set`, `for..in`, `assert.ok`) nao seria alcancado. Se o executor achar tal
teste dentro do bundle, o zero cai — e isso e resultado, nao erro. Refutar o zero dentro do
bundle e trabalho da etapa 1, e o criterio de aceitacao nao pede que ele seja declarado verdade
conferida.

## PERMISSOES DE ESCRITA — esta tarefa e `classe: plataforma`

Alem da `outbox/`, esta tarefa autoriza editar, no repositorio:

- `research/ferramentas/harness/motor.py` — o objeto do item 1, se e somente se a forma escolhida
  exigir mudanca. Se a forma escolhida for (i), que ja esta la, o arquivo pode nao ser tocado, e
  nao toca-lo e resultado legitimo;
- `research/testes/operacao.test.js` — onde mora o teste do item 2, ao lado do teste
  `"OP-546: resumo.json nomeia quem verificou cada veredito, auditor ou driver"` (`:2096`), que ja
  exercita os mesmos campos por valor. Congelado inteiro neste bundle exatamente para que a
  edicao nao precise reabrir o repositorio.

PROIBIDO, e o ramo (c) do criterio de morte mede isso: qualquer arquivo sob
`research/ferramentas/harness/versoes/`. Conferir com
`git status --porcelain research/ferramentas/harness/versoes/`, que tem de devolver zero linhas,
e publicar a saida.

`test/run.js` esta congelado porque e ele que enumera os arquivos da suite: se o teste novo for
para um arquivo NOVO em vez de para `operacao.test.js`, `run.js` precisa listar o arquivo ou o
teste nunca roda — e um teste que nao roda e a mesma trava de mentira que o ramo (b) proibe.
Congelar `run.js` deixa essa rota decidivel dentro do bundle; ele so entra na lista de escrita
autorizada se ela for a escolhida, e a entrega tem de dizer qual rota tomou.

## COMO MEDIR "NENHUM VALOR MUDOU" — o ramo (a) precisa de instrumento, nao de promessa

O criterio de aceitacao pede "a declaracao de que nenhum valor mudou". Declaracao sem instrumento
e a mesma prosa que o ramo (b) recusa para a fronteira. O caminho disponivel dentro do bundle:
rodar o `motor.py` sobre um caso ANTES da mudanca, guardar o `resumo.json`, rodar DEPOIS sobre o
mesmo caso, e comparar os dois. `resumo.json` e escrito com `json.dumps(..., indent=2,
sort_keys=True)` e `newline="\n"` (`main()`, o lambda `escreve`), portanto e byte-determinstico
para a mesma entrada e a comparacao pode ser por `sha256` dos dois arquivos.

RESSALVA que a montagem tem de declarar, porque ela decide como o numero se le: se a forma
escolhida for (ii), os dois `resumo.json` **nao** serao byte-identicos por construcao — a forma
mudou. Nesse caso a comparacao valida e por VALOR por chave (mesmo conjunto de pares
folha/valor, reorganizados), nao por digest do arquivo, e a entrega tem de dizer qual das duas
comparacoes usou. Comparar digest de arquivo depois de mudar a forma faria o ramo (a) disparar
por motivo errado.

`resumo.json` tambem carrega `instrumentacao.tempos_volateis.total_segundos`, que e tempo de
relogio e muda a cada corrida por construcao — o proprio `instrumentacao()` diz isso no
docstring. Ele NAO e "valor que mudou" no sentido do ramo (a), e a comparacao tem de exclui-lo
explicitamente em vez de silenciar a diferenca. Isso e, alias, o mesmo argumento de fronteira que
esta tarefa esta nomeando: o campo ja esta separado e ja vem rotulado de volatil.

## PORTAO DE PRECEDENCIA — nao se aplica, e a razao esta escrita

`T-143` e `classe: plataforma` e nasce de oportunidade `tipo: registro`: nao afirma novidade
cientifica, nao propoe estatistica candidata, nao mede constante e nao toca claim confirmado nem
retratado. O portao de §0.2 do papel e para tarefa que afirma novidade; a busca que ESTA tarefa
precisava era a de precedencia do ARTEFATO — o teste ja existe? —, e ela esta registrada acima
com consulta efetiva, raizes, controle positivo e denominador.

Pelo mesmo motivo, a exigencia de modelo nulo de §0.4 nao se aplica: nao ha estatistica
candidata. O criterio de morte pre-registrado ja existe, esta em `tarefa.md` congelada neste
bundle, e NAO foi reescrito por esta montagem.

## COPIA VERBATIM DE `research/ferramentas/harness/motor.py`

Este arquivo NAO tem cabecalho `research-meta`, entao `montar-contexto.js` nao o resolve por
caminho e ele NAO pode ser congelado em `bundle/arquivos/` — ver a linha dele em `Exclusoes`,
que registra a medicao e o denominador. O bloco abaixo e **copia byte a byte** do arquivo em
2026-09-07, e o digest publicado ao lado e o mesmo que `sha256sum` devolve sobre os bytes
brutos do arquivo no disco:

| arquivo | bytes | sha256 (bytes brutos) |
|---|--:|---|
| `research/ferramentas/harness/motor.py` | 33119 | `4041784f4030f400fc30dbbc0a5801d49d2e1bb2b8112e9684409256f204d95a` |

Nenhuma linha foi editada, cortada ou reordenada. Se o executor conferir o digest e ele
divergir, o arquivo mudou depois da montagem e isso e achado, nao ruido: a etapa 1 trabalha
contra esta copia, e a divergencia tem de ser reportada antes de qualquer edicao.

```python
"""Driver do primos para o motor de grafo de solução.

Substitui o `_harness.py` do repositório de origem, que arrasta `fluxo/` (2,3 MB
de baseline e métricas) e o andaime dos treze experimentos. Aqui fica só o que
este repositório precisa, e fica sob o controle deste repositório.

    python motor.py <entrada.json> --saida <dir> [--versao v001-9d1da09bef44]

A ENTRADA é um JSON com `corpus`, `metodos`, `destino` e `criterio` — ver
`research/schemas/execucao.schema.md`. A SAÍDA é `resumo.json` mais o relatório
inteiro, que é gitignorado por ser regenerável.

**Este arquivo NÃO é versionado, e o motor é.** `motor.py` é código do primos e
vive na raiz do harness; as cópias congeladas do motor externo vivem em
`versoes/<id>/`, lado a lado, e nunca se sobrescrevem. Sem `--versao` vale a
corrente declarada no bloco `atual` de `PROVENIENCIA.md`. Duas versões lado a
lado é o que torna possível re-rodar a entrada de ontem no motor de ontem — sem
isso, atualizar o motor apagaria quem produziu todo veredito já registrado.

O que este arquivo NÃO faz: julgar. Ele produz; quem integra é outro ator
(princípio 8 do MANIFESTO).
"""

from __future__ import annotations

import argparse
import importlib
import json
from pathlib import Path
import re
import subprocess
import sys
import tempfile

RAIZ = Path(__file__).resolve().parent
VERSOES = RAIZ / "versoes"
MANIFESTO = RAIZ / "PROVENIENCIA.md"

# Preenchidos por `carregar()`, e só por ela. São globais porque a versão do
# motor é escolha de LINHA DE COMANDO: o import não pode acontecer no topo do
# arquivo, senão importaria antes de saber de qual pasta.
VERSAO_ID: str | None = None
VERSAO_DIR: Path | None = None
planejador = None
cli = None


# ---------------------------------------------------------------------------
# qual versão do motor
# ---------------------------------------------------------------------------

# O id é `v<ordinal de 3 digitos>-<engine_sha256[:12]>`, e as duas metades
# respondem perguntas DIFERENTES. O digest responde "qual é" — muda em qualquer
# byte e por isso é a identidade. O ordinal responde "qual veio antes", e existe
# porque dois digests sozinhos NÃO SE ORDENAM: olhando `9d1da09bef44` e
# `3f2c8a1b0d55` ninguém sabe qual foi congelado primeiro, e "esta execução
# rodou no motor anterior ao de hoje" é a pergunta que a comparação entre
# versões faz o tempo todo.
PADRAO_ID = re.compile(r"v\d{3}-[0-9a-f]{12}")


def versoes_disponiveis() -> list[str]:
    if not VERSOES.is_dir():
        return []
    return sorted(d.name for d in VERSOES.iterdir()
                  if d.is_dir() and PADRAO_ID.fullmatch(d.name))


def versao_corrente() -> str:
    """A corrente sai do bloco marcado do manifesto, e de nenhum outro lugar.

    Não é symlink de propósito: este repositório roda em Windows, onde criar
    link simbólico exige privilégio, e um clone sem ele deixaria o harness sem
    motor nenhum com uma mensagem que não diz isso.
    """
    if not MANIFESTO.is_file():
        raise SystemExit(f"manifesto ausente: {MANIFESTO}")
    texto = MANIFESTO.read_text(encoding="utf-8")
    a = texto.find("<!-- inicio:atual")
    b = texto.find("<!-- fim:atual -->")
    if a == -1 or b == -1:
        raise SystemExit(
            f"bloco 'atual' ausente em {MANIFESTO}: nao ha versao corrente declarada; "
            "rode 'node research/ferramentas/execucoes.js motor --usar <id>'")
    achado = PADRAO_ID.search(texto[a:b])
    if not achado:
        raise SystemExit(f"bloco 'atual' de {MANIFESTO} nao declara um id v<NNN>-<digest12>")
    return achado.group(0)


def carregar(versao: str | None) -> str:
    """Põe `versoes/<id>` no `sys.path` e importa o motor DE LÁ.

    Recusar com a lista do que existe, e não só com "nao encontrei": a versão
    pedida errada quase sempre é um id truncado ou vindo de outra máquina, e a
    lista responde isso na mesma linha.
    """
    global VERSAO_ID, VERSAO_DIR, planejador, cli
    pedido = versao or versao_corrente()
    alvo = VERSOES / pedido
    if not (alvo / "src" / "solution_graph.py").is_file():
        disponiveis = ", ".join(versoes_disponiveis()) or "nenhuma"
        raise SystemExit(
            f"versao inexistente '{pedido}': nao ha {alvo}/src/solution_graph.py. "
            f"Versoes congeladas: {disponiveis}")
    VERSAO_ID = pedido
    VERSAO_DIR = alvo
    sys.path.insert(0, str(alvo))
    planejador = importlib.import_module("src.solution_graph")
    cli = importlib.import_module("src.discovery_harness")
    return pedido


# ---------------------------------------------------------------------------
# montagem
# ---------------------------------------------------------------------------

def metodo(mid: str, rotulo: str, pre: list, efeitos: list, evidencia: list,
           apaga: list | None = None) -> dict:
    """Um método declarado. ``evidencia`` é posicional e obrigatória.

    O motor recusa evidência vazia (`planning.methods[i].evidence cannot be
    empty`) — a regra 2 do protocolo era convenção escrita e nada a fiscalizava,
    até um corpus com zero citações produzir caminho verificado.
    """
    return {"id": mid, "label": rotulo, "procedure": f"aplicar {rotulo}",
            "preconditions": list(pre), "effects": list(efeitos),
            "delete_effects": list(apaga or []), "evidence": list(evidencia)}


def parametros(*pares: tuple) -> list:
    return [{"name": n, "value": v, "kind": "categorical",
             "unit": None, "tolerance": None} for n, v in pares]


def problema(enunciado: str, corpus: list, metodos: list, criterio: str,
             *, limites: dict | None = None) -> dict:
    return {
        "schema_version": "1.1",
        "problem": {"statement": enunciado, "success_criteria": [criterio]},
        "knowledge": {"claims": [{"statement": s} for s in corpus]},
        "discovery": {"analyzers": [{"type": "model", "model": "primos-offline"}]},
        "planning": {"model": "primos-offline", "methods": metodos,
                     "limits": limites or {"max_rounds": 12, "max_nodes": 400,
                                           "max_transitions": 4000,
                                           "max_model_calls": 24}},
    }


def contrato(prob: dict, destino: str, dimensoes: list, params: list) -> dict:
    """Origem e destino fixados ANTES da busca, e assinados.

    As condições do destino são sempre as `success_criteria` do problema, para
    que a meta publicada e a meta buscada não possam divergir.
    """
    nucleo = {
        "contract_version": "1.0",
        "problem_sha256": planejador.digest(prob["problem"]),
        "origin_assertions": [
            {"id": f"origin-{i}", "statement": c["statement"], "evidence_ref": f"claim:{i}"}
            for i, c in enumerate(prob["knowledge"]["claims"])],
        "destination": {"statement": destino,
                        "conditions": [{"id": f"goal-{i}", "statement": s}
                                       for i, s in enumerate(prob["problem"]["success_criteria"])]},
        "initial_dimensions": list(dimensoes),
        "origin_parameters": list(params),
        "goal_parameters": list(params),
    }
    return planejador.approve_contract(
        {**nucleo, "contract_sha256": planejador.digest(nucleo), "approved": False})


def relatorio_vazio(prob: dict) -> dict:
    """O relatório de descoberta vazio. Nada aqui é descoberto: é tudo declarado."""
    return {"input_sha256": planejador.digest(prob),
            "run_id": f"run-{planejador.digest(prob)[:16]}",
            "discoveries": [], "summary": {"discoveries_returned": 0}}


# ---------------------------------------------------------------------------
# o proponente
# ---------------------------------------------------------------------------

class ProponenteCorpus:
    """Proponente determinístico: só oferece passo que um método declarado sustenta.

    Portado do `CorpusProposer` de `experiments/registry_claims/_harness.py` do
    repositório de origem, com os nomes traduzidos. O teste de aplicabilidade é
    o mesmo: a pré-condição vale no estado, e os efeitos mudariam o estado.

    MEDIDO no piloto de 2026-08-26 e registrado aqui para ninguém redescobrir:
    este proponente **nunca gera obstáculo**, porque nunca propõe passo que um
    método não sustente. Fronteira exaurida sem obstáculo significa "nenhuma rota
    declarada", não "achei o que falta". Nomear o que falta exige um proponente
    que TENTE, e isso hoje quer dizer modelo de linguagem, com custo e com o
    corpus inteiro exposto. Não confunda os dois resultados.
    """

    provider = "primos-offline"
    dimensao = "estado da arte declarado"
    carrega_evidencia = True     # as citações precisam aparecer no caminho

    def __init__(self, params: list | None = None) -> None:
        self.calls = 0
        self._params = params or parametros(("dominio", "primos"))

    def evidence_refs(self, acao: dict) -> list:
        if self.carrega_evidencia:
            return [acao["evidence_ref"]] + acao["evidence"]
        return [acao["evidence_ref"]]

    def structured(self, **kwargs):
        prompt = json.loads(kwargs["input_text"])
        self.calls += 1
        expansoes = []
        for estado in prompt["frontier_states"]:
            afirmado = set(estado["assertions"])
            for acao in prompt["declared_methods"]:
                pre = set(acao["preconditions"])
                eff = set(acao["effects"])
                apaga = set(acao.get("delete_effects", []))
                if not pre <= afirmado:
                    continue
                if (afirmado - apaga) | eff == afirmado:
                    continue
                expansoes.append({
                    "from_state_id": estado["id"], "search_direction": "forward",
                    "dimension": self.dimensao,
                    "step": {"label": acao["label"], "method": acao["procedure"],
                             "kind": "atomic",
                             "preconditions": acao["preconditions"],
                             "effects": acao["effects"],
                             "delete_effects": acao.get("delete_effects", []),
                             "evidence_refs": self.evidence_refs(acao),
                             "subproblem": None},
                    "target": {"label": f"apos {acao['id']}", "assertions": sorted(eff),
                               "parameters": self._params},
                    "obstacles": [], "connection_attempts": []})
        saida = {"expansions": expansoes}
        return saida, {"provider": self.provider,
                       "requested_model": kwargs["model"],
                       "schema_sha256": planejador.digest(kwargs["schema"]),
                       "parsed_output": saida}


# ---------------------------------------------------------------------------
# busca, auditoria e resumo
# ---------------------------------------------------------------------------

def busca(prob: dict, contr: dict, proponente, custo: dict) -> dict:
    """A busca, com o auto-relato de custo despejado em ``custo``.

    ``instrumentation_sink`` é só-de-saída e NÃO entra no relatório auditável: o
    motor mantém fora do relatório o que o auditor independente não consegue
    verificar relendo o relatório. Ele chega aqui porque comparar duas versões
    sem contador é comparar dois vereditos e nada mais — e veredito IGUAL com
    contador DIFERENTE é justamente o caso em que o motor mudou sem mudar o que
    ele enxerga.
    """
    return planejador.solve(prob, relatorio_vazio(prob), contr, [], proponente,
                            instrumentation_sink=custo)


def audita(prob: dict, rel: dict) -> tuple:
    """O auditor independente, em SUBPROCESSO.

    Subprocesso e não import: o auditor tem de poder discordar do motor, e
    dividir processo com o código sob auditoria é como isso deixa de ser verdade.

    O auditor é o DA MESMA VERSÃO que fez a busca. Ele é um dos três
    `ENGINE_SOURCES` — auditar com o de outra versão seria julgar um artefato
    por regra que não é a dele, e o `engine_sha256` gravado deixaria de
    descrever o que produziu o veredito.
    """
    with tempfile.TemporaryDirectory() as tmp:
        p_spec = Path(tmp) / "spec.json"
        p_rel = Path(tmp) / "report.json"
        p_spec.write_text(json.dumps(prob, ensure_ascii=False), encoding="utf-8")
        p_rel.write_text(json.dumps(rel, ensure_ascii=False), encoding="utf-8")
        feito = subprocess.run(
            [sys.executable, str(VERSAO_DIR / "src" / "independent_audit.py"),
             str(p_spec), str(p_rel)],
            capture_output=True, text=True, encoding="utf-8")
    if feito.returncode == 0:
        return 0, json.loads(feito.stdout or "{}")
    return feito.returncode, (feito.stderr or "").strip()


def instrumentacao(custo: dict) -> dict:
    """O custo da busca, com as duas naturezas SEPARADAS — e o motor documenta por quê.

    ``contadores``  DETERMINISTICOS — dependem só da estrutura do grafo, e por
                    isso podem entrar em baseline versionada sem quebrar
                    byte-determinismo. Comparação de contador é EVIDÊNCIA.
    ``tempos``      VOLATEIS — tempo de relógio da máquina. Nunca entram em
                    baseline; servem para dizer ordem de grandeza. Comparação de
                    tempo é INDÍCIO, e só entre corridas da mesma máquina.

    Daí só o TOTAL dos tempos vir para cá, e vir com o rótulo colado no nome da
    chave: número volátil gravado ao lado de números determinísticos, sem dizer
    qual é qual, vira baseline por engano no primeiro que ler a tabela.
    """
    tempos = custo.get("tempos") or {}
    total = (float(tempos.get("expansao_segundos") or 0.0)
             + float(tempos.get("relatorio_segundos") or 0.0))
    return {
        "contadores": dict(custo.get("contadores") or {}),
        "tempos_volateis": {
            "total_segundos": total,
            "aviso": ("VOLATIL: tempo de relogio DESTA maquina nesta corrida. Nunca entra em "
                      "baseline e nao se compara entre maquinas — e indicio de ordem de "
                      "grandeza, nunca evidencia."),
        },
    }


def resumo(rel: dict, custo: dict) -> dict:
    """O resumo compacto MAIS as referências de cada passo do caminho.

    CORREÇÃO medida no piloto: `plan_found` sozinho engana. Uma das execuções
    chegou ao destino por um único passo marcado `conjectural:` — e o motor
    aceita, porque a regra é evidência NÃO-VAZIA, não evidência boa. Quem lesse
    só o status concluiria o contrário do que o corpus sustenta. Por isso o
    caminho sai aqui com as referências à vista, e `toca_conjectural` sai
    calculado.
    """
    compacto = cli.concise_solution_report(rel)
    passos = {n["id"]: n for n in rel["graph"]["nodes"] if n["type"] == "step"}
    otimo = rel.get("optimal_path") or {}
    caminho, refs = [], []
    for sid in otimo.get("step_ids", []):
        p = passos.get(sid, {})
        r = p.get("evidence_refs", [])
        refs += r
        caminho.append({"rotulo": p.get("label"), "referencias": r})
    return {
        **compacto,
        "search_exhaustive": rel["search_exhaustive"],
        "termination_reason": rel["termination_reason"],
        "caminho": caminho,
        "toca_conjectural": any(str(x).startswith("conjectural:") for x in refs),
        "engine_sha256": rel["engine_sha256"],
        # A versão sai daqui, e não da linha de comando de quem chamou, pela
        # mesma razão que o digest sai: valor transcrito por humano é valor que
        # ninguém confere.
        "motor_versao": VERSAO_ID,
        "verdict_epoch": rel["verdict_epoch"],
        "input_sha256": rel["input_sha256"],
        "contract_sha256": rel["contract_sha256"],
        "instrumentacao": instrumentacao(custo),
    }


RAIZ_PROJETO = Path(__file__).resolve().parents[3]
CITACAO = re.compile(r"^citation:(?P<caminho>[^#]+?)(?:#L(?P<ini>\d+)(?:-L(?P<fim>\d+))?)?$")


class CitacaoQuebrada(Exception):
    """Citação que não resolve. Aborta a corrida antes de o motor ver o problema."""


class CampoDesconhecido(Exception):
    """Caso declara campo que este driver não lê. Aborta antes de descartá-lo em silêncio."""


# OP-540: `metodo()` recebe os campos por POSIÇÃO (`m["id"]`, `m["rotulo"]`, ...) — todo campo
# do `caso.json` que não está nessa lista fixa é descartado em silêncio, e do lado de quem
# declarou certo: quem escreve o campo no caso VÊ o campo lá, e o driver o ignora. Foi assim que
# o escape `numeros_nao_conferiveis` quase não funcionou na primeira versão da Camada 1 — só
# funcionou porque `main` passou a extraí-lo também, à parte, direto de `e["metodos"]`. O
# próximo campo novo não tem esse cuidado a menos que alguém lembre de repetir o padrão. A
# lista abaixo é TODO campo que este driver hoje lê de um método declarado, dos dois lugares
# (`metodo()` e a extração de `numeros_nao_conferiveis` em `main`) — nunca a completude do
# schema, que fica em `research/schemas/execucao.schema.md`.
CAMPOS_METODO_CONHECIDOS = frozenset({
    "id", "rotulo", "pre", "efeitos", "evidencia", "apaga", "numeros_nao_conferiveis",
})


def conferir_campos_metodo(metodos_brutos: list) -> None:
    """RECUSA, não aviso — no mesmo espírito de `conferir_citacoes`: campo desconhecido que

    passasse muda produziria exatamente o defeito que este registro existe para impedir
    (declaração ignorada em silêncio). Roda antes de `metodo()` extrair qualquer coisa.
    """
    desconhecidos = []
    for m in metodos_brutos:
        extras = sorted(set(m.keys()) - CAMPOS_METODO_CONHECIDOS)
        if extras:
            desconhecidos.append(f"{m.get('id', '<sem id>')}: campo(s) nao reconhecido(s) e por isso IGNORADO(S): {', '.join(extras)}")
    if desconhecidos:
        raise CampoDesconhecido(
            "metodo(s) com campo desconhecido no caso.json, que seria descartado em silencio:"
            + chr(10) + chr(10).join("  - " + d for d in desconhecidos)
            + chr(10) + "  (campos conhecidos: " + ", ".join(sorted(CAMPOS_METODO_CONHECIDOS)) + ")")


MIN_DIGITOS = 2
NUMERO = re.compile(r"\d+(?:[.,]\d+)?")


def _digitos(token: str) -> str:
    """O token sem separador de milhar. `1.536` e `1536` sao o mesmo numero."""
    return token.replace(".", "").replace(",", "")


def conferir_numeros(metodos: list, trechos: dict, escapes_declarados: dict | None = None) -> dict:
    """Camada 1: todo numero do EFEITO tem de aparecer em alguma citacao do metodo.

    POR QUE, e por que sem modelo. `T-135` fez o driver conferir que a citacao EXISTE.
    Isso nao pega o erro que derrubou o dossie de `C-074`: `RC-T-126` trocou a formula
    fechada por uma inventada dentro de uma citacao que fala do assunto certo, e o motor
    devolveu `plan_found` identico.

    Sonda com os modelos locais, medida em 2026-08-31 antes de escrever isto:

    - `qwen3-embedding:0.6b` separa assunto certo de assunto alheio (0,6956 contra 0,3404)
      e NAO separa formula verdadeira de formula inventada na mesma citacao (0,6956 contra
      0,6530, que e ruido);
    - `qwen3:0.6b` como juiz responde SIM as tres variantes, inclusive `/1537` contra
      `/1536`, em 3 de 3 rodadas com temperatura 0. Zero discriminacao — usa-lo daria ao
      veredito um lastro falso, que e exatamente o defeito que `RC-T-126` mediu.

    Presenca de numero, deterministica, pega os dois casos falsos, inclusive o de um digito.
    Nao precisa de modelo, nao expoe corpus e nao tem variancia entre rodadas.

    LIMIAR, escolhido por medicao e nao por gosto. So numeros com `MIN_DIGITOS` ou mais
    digitos sao conferidos. Com limiar 1, o rotulo da propria asercao (`P4:`, `P5:`)
    entrava como numero e acusava falta em caso legitimo — medido em `c081-caso.json`, que
    acusou `4` e `5` vindos dos rotulos. Com 2, os casos reais do repositorio passam e os
    dois falsos continuam sendo pegos.

    O QUE ISSO DEIXA PASSAR, e esta declarado: adulteracao de um numero de um digito so
    (trocar `4a^2` por `5a^2`). O sinal de um digito e fraco demais para o ruido que traz.

    O QUE ISSO **NAO** GARANTE: que a afirmacao esteja certa. Numero certo em contexto
    errado passa, e negacao passa igual — o efeito que diz "nao de 95" exige que `95` esteja
    citado, e nao que a citacao concorde. O veredito do motor continua invariante a verdade
    do que se declara.

    ESCAPE, e ele e declarado no proprio caso: um metodo pode trazer
    `"numeros_nao_conferiveis": "<motivo>"`, e ai os numeros dele nao sao exigidos. A
    excecao entra na saida com o motivo, para que `grep` ache quem pulou e por que.
    Excecao declarada e auditavel; excecao silenciosa seria o defeito.
    """
    faltas, conferidos, escapes = [], 0, []
    # O escape vem por fora porque `metodo()` monta um dict com chaves fixas e descarta o
    # resto: ler dali daria escape que nunca funciona, e escape que nao funciona e pior que
    # escape nenhum — quem declarasse acharia que declarou.
    declarados = escapes_declarados or {}
    for m in metodos:
        motivo = declarados.get(m["id"])
        if motivo:
            escapes.append({"metodo": m["id"], "motivo": str(motivo)})
            continue
        corpus = trechos.get(m["id"], "")
        for efeito in m.get("effects", []):
            for token in NUMERO.findall(str(efeito)):
                puro = _digitos(token)
                if len(puro) < MIN_DIGITOS:
                    continue
                conferidos += 1
                if token in corpus or puro in corpus:
                    continue
                faltas.append(f"{m['id']}: o numero {token} aparece no efeito e em nenhuma citacao do metodo")
    if faltas:
        raise CitacaoQuebrada(
            "numero(s) do efeito ausente(s) das citacoes do proprio metodo:"
            + chr(10) + chr(10).join("  - " + f for f in faltas)
            + chr(10) + "  (se for legitimo, declare `numeros_nao_conferiveis` no metodo, com motivo)")
    return {"conferidos": conferidos, "escapes": escapes,
            "limiar_digitos": MIN_DIGITOS,
            "nao_garante": "que a afirmacao esteja certa; numero certo em contexto errado passa"}


def conferir_citacoes(metodos: list, raiz: Path | None = None) -> dict:
    """Confere que cada `citation:` resolve, ANTES de entregar o problema ao motor.

    POR QUE ISTO EXISTE. Até 2026-08-31 o driver carregava a citação pelo caminho sem
    abrir o arquivo. Um `caso.json` com citação para linha inexistente, ou para arquivo
    que não existe, devolvia `plan_found` igual — medido em `T-134` e registrado em
    `OP-528`. O veredito ficava sem lastro nenhum: nem a verdade do efeito, nem sequer a
    existência da fonte.

    O QUE ELA GARANTE: que o arquivo citado existe, e que o intervalo de linhas cabe
    dentro dele. Nada além disso.

    O QUE ELA **NÃO** GARANTE, e o limite é o ponto: **não confere que a linha citada
    sustenta o efeito declarado.** O veredito do motor continua invariante à verdade do
    que se declara — `motor.py` compara conjuntos de strings, e trocar a fórmula por uma
    falsa devolve `plan_found` idêntico (reproduzido em `RC-T-126` e em `T-134`). Conferir
    existência move o veredito de "cadeia bem formada" para "cadeia bem formada e
    ancorada". Não o move para "claim sustentado", e ler assim seria trocar um lastro
    falso por outro.

    Julgar sentido é outra coisa: exige leitor, e hoje isso quer dizer modelo de
    linguagem, com custo e com o corpus inteiro exposto. Fica fora de propósito — este
    driver é determinístico e continua sendo.

    RECUSA, não aviso. Avisar e continuar produziria exatamente o `plan_found` sem lastro
    que esta conferência existe para impedir.
    """
    base = Path(raiz) if raiz else RAIZ_PROJETO
    quebradas, conferidas = [], 0
    # OP-554: `citation:<caminho>` SEM `#Lini-Lfim` e ancora de ARQUIVO INTEIRO — o corpus da
    # camada 1 vira o arquivo todo, e um numero de poucos digitos tem chance alta de aparecer
    # como substring nele por acaso (medido: 100% dos numeros de 2 digitos em
    # `research/migracao/propriedade.md`, 193KB). Sem registrar isso em algum lugar da saida,
    # `resumo.json` afirma `"conferidos": N` sobre uma conferencia que, de fato, foi pulada —
    # exatamente o modo de falha que o ramo (c) do criterio de morte de T-138 proibe (pular
    # sem registrar). Nao muda o que e RECUSADO — ancora larga continua sendo aceita, decisao
    # de escopo separada — so torna a aceitacao NAO-SILENCIOSA.
    sem_intervalo = []
    # Os trechos lidos aqui alimentam a camada 1 — ler duas vezes o mesmo arquivo seria
    # desperdicio e, pior, abriria espaco para as duas camadas divergirem sobre o que leram.
    trechos: dict = {}
    for m in metodos:
        for ref in m.get("evidence", []):
            texto = str(ref)
            # `claim:0` e afins são referências que o próprio motor gera; não são citação.
            if not texto.startswith("citation:"):
                continue
            casado = CITACAO.match(texto)
            if not casado:
                quebradas.append(f"{m['id']}: citacao malformada: {texto!r}")
                continue
            caminho = casado.group("caminho").strip()
            alvo = (base / caminho).resolve()
            if not alvo.is_file():
                quebradas.append(f"{m['id']}: arquivo citado nao existe: {caminho}")
                continue
            conferidas += 1
            texto_arquivo = alvo.read_text(encoding="utf-8", errors="replace")
            if casado.group("ini") is None:
                sem_intervalo.append({"metodo": m["id"], "caminho": caminho})
                trechos[m["id"]] = trechos.get(m["id"], "") + texto_arquivo + chr(10)
                continue
            ini = int(casado.group("ini"))
            fim = int(casado.group("fim") or casado.group("ini"))
            linhas_arquivo = texto_arquivo.splitlines()
            total = len(linhas_arquivo)
            if ini < 1:
                quebradas.append(f"{m['id']}: linha inicial invalida ({ini}) em {caminho}")
            elif ini > fim:
                quebradas.append(f"{m['id']}: intervalo invertido L{ini}-L{fim} em {caminho}")
            elif fim > total:
                quebradas.append(f"{m['id']}: intervalo L{ini}-L{fim} passa do fim de {caminho} ({total} linhas)")
            else:
                trechos[m["id"]] = trechos.get(m["id"], "") + chr(10).join(linhas_arquivo[ini - 1:fim]) + chr(10)
    if quebradas:
        raise CitacaoQuebrada(
            "citacao(oes) que nao resolvem, e a corrida NAO roda com elas:"
            + chr(10) + chr(10).join("  - " + q for q in quebradas))
    return {"conferidas": conferidas,
            "garante": "arquivo existe e intervalo de linhas cabe nele",
            "nao_garante": "que a linha citada sustente o efeito declarado",
            "sem_intervalo": sem_intervalo,
            "_trechos": trechos}


def main(argv=None) -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("entrada", help="JSON com corpus, metodos, destino e criterio")
    ap.add_argument("--saida", required=True, help="diretorio da execucao")
    ap.add_argument("--versao", default=None,
                    help="id da versao congelada (v<NNN>-<digest12>); sem ela, a corrente do PROVENIENCIA.md")
    args = ap.parse_args(argv)

    carregar(args.versao)

    e = json.loads(Path(args.entrada).read_text(encoding="utf-8"))
    # Na PORTA, antes de `metodo()` extrair qualquer coisa por posicao e descartar o resto.
    conferir_campos_metodo(e["metodos"])
    metodos = [metodo(m["id"], m["rotulo"], m["pre"], m["efeitos"],
                      m["evidencia"], m.get("apaga")) for m in e["metodos"]]
    # Na PORTA: antes de montar o problema, antes de o motor ver qualquer coisa.
    citacoes = conferir_citacoes(metodos)
    escapes = {m["id"]: m["numeros_nao_conferiveis"] for m in e["metodos"] if m.get("numeros_nao_conferiveis")}
    numeros = conferir_numeros(metodos, citacoes.pop("_trechos"), escapes)
    prob = problema(e["enunciado"], e["corpus"], metodos, e["criterio"],
                    limites=e.get("limites"))
    params = parametros(*[tuple(p) for p in e.get("parametros", [["dominio", "primos"]])])
    contr = contrato(prob, e["destino"], e.get("dimensoes", ["estado da arte declarado"]), params)

    custo: dict = {}
    rel = busca(prob, contr, ProponenteCorpus(params), custo)
    codigo, veredito = audita(prob, rel)

    saida = Path(args.saida)
    (saida / "entrada").mkdir(parents=True, exist_ok=True)
    (saida / "saida").mkdir(parents=True, exist_ok=True)
    escreve = lambda p, o: p.write_text(
        json.dumps(o, ensure_ascii=False, indent=2, sort_keys=True), encoding="utf-8", newline="\n")
    escreve(saida / "entrada" / "problema.json", prob)
    escreve(saida / "entrada" / "contrato.json", contr)
    r = resumo(rel, custo)
    # OP-553: `citacoes['conferidas']` conta sobre a ENTRADA (todo metodo declarado em
    # `caso.json`), mas o veredito e sobre o CAMINHO OTIMO — que costuma usar so um
    # subconjunto dos metodos declarados. As duas grandezas nunca tinham sido comparadas:
    # media-se "cadeia bem formada e ancorada" com o numero errado, e o numero da entrada e
    # inflacionavel de fora sem custo (basta declarar metodo inalcancavel com citacao valida).
    # `r["caminho"]` (de `resumo()`, linha ~335) ja tem so as referencias dos passos do
    # caminho certificado; contar aqui quantas comecam com `citation:` da a grandeza que o
    # veredito de fato carrega.
    citacoes_no_caminho = sum(
        1 for passo in r["caminho"] for ref in (passo.get("referencias") or [])
        if str(ref).startswith("citation:")
    )
    # OP-546: tres campos de veredito, duas naturezas. `auditor` roda em SUBPROCESSO e re-deriva
    # do spec/relatorio (`audita()`, sem ver disco); `citacoes`/`numeros` rodam na porta, leem o
    # disco e ninguem os re-confere — sao auto-relato do proprio driver, verdadeiro e util, mas
    # nao verificado por quem poderia discordar. `verificado_por` nomeia a diferenca no proprio
    # artefato para que um leitor nao precise ler `motor.py` para saber qual e qual.
    r["auditor"] = {"codigo": codigo, "veredito": veredito, "verificado_por": "auditor"}
    # O veredito CARREGA o fato: um `plan_found` que nao diz que as citacoes foram
    # conferidas nao vale mais que o de ontem.
    r["citacoes"] = {
        **citacoes,
        "no_caminho": citacoes_no_caminho,
        "nao_garante_no_caminho": "que a linha citada sustente o efeito declarado; e que numero de citacoes no caminho seja o mesmo que na entrada — a entrada pode declarar metodo que o caminho otimo nao usa",
        "verificado_por": "driver",
    }
    r["numeros"] = {**numeros, "verificado_por": "driver"}
    escreve(saida / "saida" / "resumo.json", r)
    (saida / "relatorio.json").write_text(
        json.dumps(rel, ensure_ascii=False, separators=(",", ":")), encoding="utf-8", newline="\n")

    inst = r["instrumentacao"]
    print(f"status            {r['status']}")
    print(f"search_exhaustive {r['search_exhaustive']}   {r['termination_reason']}")
    print(f"passos            {r.get('atomic_steps')}")
    print(f"toca_conjectural  {r['toca_conjectural']}")
    ancora_larga = f", {len(citacoes['sem_intervalo'])} citacao(oes) sem #L (ARQUIVO INTEIRO como corpus, camada 1 nao confia)" if citacoes["sem_intervalo"] else ""
    print(f"citacoes          {citacoes['conferidas']} conferida(s) na ENTRADA, {citacoes_no_caminho} no CAMINHO certificado{ancora_larga} — {citacoes['nao_garante']} NAO e conferido")
    escapado = f", {len(numeros['escapes'])} metodo(s) com escape declarado" if numeros["escapes"] else ""
    print(f"numeros           {numeros['conferidos']} conferido(s) (>= {numeros['limiar_digitos']} digitos){escapado}")
    print(f"obstaculos        {len(r.get('blocking_frontier') or [])}")
    print(f"auditor           {codigo} {veredito if codigo else 'verificado'}")
    print(f"motor             {VERSAO_ID}  {r['engine_sha256'][:12]}  epoca {r['verdict_epoch']}")
    print(f"contadores        {len(inst['contadores'])} chave(s) DETERMINISTICAS")
    print(f"tempo total       {inst['tempos_volateis']['total_segundos']:.4f}s  (VOLATIL)")
    return 0 if codigo == 0 else 1


if __name__ == "__main__":
    # Citacao quebrada sai como erro nomeado e codigo 2, no formato das outras ferramentas
    # do repositorio — traceback nu faria a recusa parecer defeito do driver em vez do
    # veredito que ela e.
    try:
        sys.exit(main())
    except CitacaoQuebrada as erro:
        print(f"[CITACAO_QUEBRADA] {erro}", file=sys.stderr)
        sys.exit(2)
    except CampoDesconhecido as erro:
        print(f"[CAMPO_DESCONHECIDO] {erro}", file=sys.stderr)
        sys.exit(2)

```

## Arquivos

| entidade | caminho | sha256 | finalidade | origem_estado |
|---|---|---|---|---|
| SRC-BRAIN-REGISTRY | fontes-legadas/brain/REGISTRY.md | c11f467aa6b202896c0e98fabcc194c3334f7157416689329385ae68a0085c26 | fonte cientifica autoritativa |  |
| SRC-BRAIN-STATE | fontes-legadas/brain/.research/STATE.md | 1abcb23d25b020939d75ddcf6ea497a8451f168bea10069d5873b6b5168127ab | fonte cientifica autoritativa |  |
| SRC-BRAIN-RETRACTIONS | fontes-legadas/brain/.research/RETRACTIONS.md | 662e222bdca8dd60c6e7493c003e7a18c0b2a4b24e7710212c0568f8ecda902d | fonte cientifica autoritativa |  |
| research.manifesto | research/MANIFESTO.md | 66d0a5a69e26451cc32d4a24c953225d34ff1dce0eabb32ab04adc03531dc977 | perfil normativo e papel |  |
| research.taxonomia.documentos.v1 | research/taxonomia/documentos.md | 159494c95a1e0de09d5c7c468a56f044f43bead4f0f3f6bff76cde63f8c451ee | perfil normativo e papel |  |
| research.taxonomia.enunciados.v1 | research/taxonomia/enunciados.md | eb92e1a59d4ee065a4e08f24e63271ca8ce96f67a45a2b1a7d3d295a8cd3210c | perfil normativo e papel |  |
| research.taxonomia.estados.v1 | research/taxonomia/estados.md | af9cbfbd5f4f155f7db1a2098c2529d8ea3c1a74e13080ac0d62ae01b15c66ac | perfil normativo e papel |  |
| research.taxonomia.relacoes.v1 | research/taxonomia/relacoes.md | e97e3c7038b3bac52e6f7b52d653bcfa08c91837ff4c35f91cb02d192a76eed0 | perfil normativo e papel |  |
| research.taxonomia.aliases-legado.v1 | research/taxonomia/aliases-legado.md | fa2e0cb893cc49b3bd1b2c8c2f1202a60eb7698bd6fa26a39e4f9e0fa0b95114 | perfil normativo e papel |  |
| research.schemas.documento.v1 | research/schemas/documento.schema.md | 6a351f2c87d4677e57329ac098f52cbcfba8f50e31fb9e6243ac3643566ec5db | perfil normativo e papel |  |
| research.schemas.evidencia.v1 | research/schemas/evidencia.schema.md | dca455f26d0c59936bca9f323a85f9a82078dc536f747cd3150ee95cc4d7b2df | perfil normativo e papel |  |
| research.schemas.estudo.v1 | research/schemas/estudo.schema.md | 6a48d2ff5f1cf73eb07ba4deffa6176d664dc450f84aee7c0ad2821b49546269 | perfil normativo e papel |  |
| research.schemas.tarefa.v1 | research/schemas/tarefa.schema.md | 4ebcee17dc83f3446babc44bb23a8d2cf368997779e077b897c8eda85250b437 | perfil normativo e papel |  |
| research.schemas.evento.v1 | research/schemas/evento.schema.md | 8ba5231b6fd861ea7424c57090a602b02635fc97d68a241a0a985d12ecb2b93e | perfil normativo e papel |  |
| research.protocolo.isolamento-aplicacao.v1 | research/governanca/protocolos/isolamento-aplicacao.md | a268d3d96c19c9f2d8c8f7bf14ccc591f69f98e2ffab45ac672be7cf4f470512 | perfil normativo e papel |  |
| research.protocolo.ciclo-tarefa.v1 | research/governanca/protocolos/ciclo-tarefa.md | c380b052e2785bee61685512b1e33c6a30d60532f33c81b9d20b04ec4bab0e45 | perfil normativo e papel |  |
| research.papel.agente-cientifico.v1 | research/governanca/papeis/agente-cientifico.md | 1926a3d00a022fe9f5412e0716cde1942bb2780e8ead31800b3f1bd99bd3f112 | perfil normativo e papel |  |
| research.ferramenta.extrair-declaracao-js | research/ferramentas/extrair-declaracao-js.js | 27e435d6635d5f4032562c69d9a041bfb0a195bfe56e284fba1550b06c88414f | perfil normativo e papel |  |
| research.governanca.papeis.v1 | research/governanca/PAPEIS.md | a29dadf6408b456db895fa289c860dbb88066f60ae88150a8cc4929e96d024dd | Wikilink normativo de research/MANIFESTO.md |  |
| research.migracao.mapeamento-legado.v1 | research/migracao/MAPEAMENTO-LEGADO.md | 3c51b382ffb5fbdbce2559028de845971b2eb274181decf066c92c0175485676 | Wikilink normativo de research/taxonomia/aliases-legado.md |  |
| research.schemas.cabecalho.v1 | research/schemas/cabecalho.schema.md | f4e630890d712030ce7eb4b884cd37664283f1fd76d288ccb8b13fddfffca08f | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.schemas.historico.v1 | research/schemas/historico.schema.md | 4dc09a98a34fcaca9bd6d306fa14da0057b45887eb3e7ba76873282daeeda17e | Wikilink normativo de research/schemas/documento.schema.md |  |
| research.papel.montador-contexto.v1 | research/governanca/papeis/aposentados/montador-contexto.md | db6bd782fd478eff2fe55a2062dfe9bb6c2c2f21bdfe51eaa40afe64c84a7875 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.migracao.propriedade.v1 | research/migracao/propriedade.md | 00803c02c0673bac7eb48fd8d07ee2f078b16f350cf082ac80a9cfc8bf21bfa6 | Wikilink normativo de research/governanca/papeis/agente-cientifico.md |  |
| research.papel.planejador.v1 | research/governanca/papeis/planejador.md | 189578670f0e19216dd0b7d56378123d5b61a98ee9fb157caec1dc43f63060cc | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.curador.v1 | research/governanca/papeis/curador.md | 827d9bb2cf592a38cdf112dcd6cd6db8c253a1ed02a20b6004b0cc8bfbb33041 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.diretor.v1 | research/governanca/papeis/diretor.md | cd2927f3022bee9123543b79d53080a8186b017242e4ebd87836cdb5395dd857 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-critico.v1 | research/governanca/papeis/revisor-critico.md | d8c4d5ab825478315f2c1feba9b6a46f5c66c0e2652bade1c200c5b31548de69 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.revisor-integrador.v1 | research/governanca/papeis/revisor-integrador.md | b688137baad8a4b9521353845070149b6cc1137e5425b75cc25a58924a2f0e76 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.melhoria-continua.v1 | research/governanca/protocolos/melhoria-continua.md | 2d7584ef7c6326e928dc0ef783c33dd8b89ed29597c8b4f4965a4a187a639754 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.protocolo.pulso-da-pesquisa.v1 | research/governanca/protocolos/pulso-da-pesquisa.md | 032aace14e8c19780a13b265accfb86f6ff6f6dc2d5d640040b458ae3a69c456 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.papel.zelador.v1 | research/governanca/papeis/zelador.md | b05a40715a870ab759a85ba8079c4ab80660a45a37aa1b3c77be18a9c2002bd5 | Wikilink normativo de research/governanca/PAPEIS.md |  |
| research.governanca.convivencia.v1 | research/governanca/PROTOCOLO-DE-CONVIVENCIA.md | cfa35552cf89b04158d670a0fbb3f70cc14e8de4ba589c0956889e6040e831e5 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.migracao.equivalencias.v1 | research/migracao/equivalencias.md | 600d138d7d3830c0dace000c5d6614c02a750ad0f242611bc05a9b5874b78e35 | Wikilink normativo de research/migracao/MAPEAMENTO-LEGADO.md |  |
| research.protocolo.historico-arquivo.v1 | research/governanca/protocolos/historico-de-arquivo.md | 2b74778742f47b73031fd2ca5a3b8669ba4fa77a61ba21bbb3a82fa409c8c3fd | Wikilink normativo de research/schemas/historico.schema.md |  |
| research.protocolo.oportunidades.v1 | research/governanca/protocolos/oportunidades.md | 9135522ec8d956e52b2f947d0500f6d2f598752de7ecad85ba17ae57aa4011cd | Wikilink normativo de research/governanca/protocolos/melhoria-continua.md |  |
| research.schemas.oportunidade.v1 | research/schemas/oportunidade.schema.md | c412fbae2aa2b488a563782fb6af705e2d6c0737a97d6a3b9c6f9a804bd3bd79 | Wikilink normativo de research/governanca/protocolos/oportunidades.md |  |
| OP-546 | research/oportunidades/OP-546-resumo-json-publica-veredito-re-derivado-e-auto-relato-lado-.md | 6325652300b6a318369be611344f7f7af40e67432aba7aaaaa5614c9d1fdd689 | a oportunidade de origem: o mapa de linhas do `main()`, a secao `## Decisão` que ENCERRA a OP em 2026-09-01 com o conserto da forma (i) ja aplicado, e a frase que deixou o teste de fora DE PROPOSITO — que e o item 2 desta tarefa |  |
| research.historico.oportunidades-op-546-resumo-json-publica-veredito-re-derivado-e-auto-relato-lado- | research/oportunidades/OP-546-resumo-json-publica-veredito-re-derivado-e-auto-relato-lado-.log.md | 7573dc683348f530881d9c464148d9d9b7a4c56fa6dd65bb0de16e6862bdfff2 | o ledger da OP: a entrada 3, datada de 2026-09-01, e o que autentica que o conserto da forma (i) entrou DEPOIS de T-143 nascer (2026-09-01T00:48:29Z) |  |
| research.ferramenta.harness.proveniencia | research/ferramentas/harness/PROVENIENCIA.md | ff42d342f919a38689b716b74fc62bd3273386d34d3a2cbb68f00d1396c0bebb | por que `versoes/` e copia congelada por digest e por que o conserto e sempre no driver: o lastro documental do ramo (c) do criterio de morte |  |
| research.historico.ferramentas-harness-proveniencia | research/ferramentas/harness/PROVENIENCIA.log.md | c28eee9c2a6f9572f65e0cab6c0c5b012af79c4ec069542d085f8dff6b1e543a | o ledger da copia congelada: diz quando a versao corrente foi tomada, sem o que 'nao tocar em versoes/' fica sem data |  |
| research.testes.operacao | research/testes/operacao.test.js | 5ee15a9ac511a33a5ae8cea5ac09bee87a48a861c29f8f23280d296ecc39edd6 | ONDE O TESTE DO ITEM 2 VAI MORAR. Congelado inteiro para a edicao da etapa 1 nao precisar reabrir o repositorio: o teste de `OP-546` (:2096) exercita os mesmos campos por VALOR, os tres vizinhos de harness (:1921, :2052, :2138) dao a receita de rodar `motor.py` por `spawnSync`, e :5416 e o unico congelamento de conjunto de chaves ja praticado aqui — sobre outro objeto |  |
| RES-T-135 | research/tarefas/T-135/outbox/resultado.md | 5ec570d27bfdf686aa2410b3e7f7a0af7889ac26d9285003a24b6bf351c2b011 | a entrega que criou `conferir_citacoes`, uma das duas conferencias do driver cuja natureza esta em causa. Fotografia congelada de tarefa VIVA, decisao registrada | contexto_pendente |
| RES-T-138 | research/tarefas/T-138/outbox/resultado.md | 44175cf8226938052594578b818915c0fe0e2fab2976177109990151fcba331c | a entrega que criou `conferir_numeros`, a outra conferencia do driver; a §7 dela declara o que o veredito NAO garante, que e a metade da frase que `OP-546` diz faltar. Fotografia congelada de tarefa VIVA | contexto_pendente |
| PROP-LINGUAGEM-ASERCAO | research/entregas/PROP-LINGUAGEM-ASERCAO.md | 9f7af14d68e4fcb2cb4ed46f45064d2afacd1471792f167543fc4d0b2feae985 | a janela que torna a tarefa urgente: o QUARTO veredito proposto (`verdadeiro`/`falso` sobre dados), que tambem le disco e tambem ficaria fora do alcance do auditor. Entrada nomeada pela tarefa (§3.1 e §8) |  |

## Exclusoes

| caminho | motivo |
|---|---|
| research/ferramentas/harness/motor.py | NOMEADO EM `ENTRADAS POR CAMINHO` DA TAREFA, E FICA DE FORA DE `bundle/arquivos/` POR LIMITE DA FERRAMENTA, NAO POR ESCOLHA. `montar-contexto.js` so resolve fonte sob `research/` cujo `id` de front matter (ou de cabecalho `research-meta`) case com a entidade do manifesto — `researchFrameworkSource`, :180-:190. Medido em 2026-09-07: `motor.py` NAO tem cabecalho `research-meta`, e por isso nenhum bundle consegue congela-lo por caminho, hoje. O CONTEUDO NAO SE PERDE: o arquivo esta transcrito BYTE A BYTE na secao `## COPIA VERBATIM` de `instrucoes.md`, com `sha256` dos bytes brutos (`4041784f4030f400fc30dbbc0a5801d49d2e1bb2b8112e9684409256f204d95a`, 33.119 B) publicado ao lado — mesmo padrao declarado de `T-077`. LIMITE DECLARADO: a copia e prova de conteudo, nao de caminho; se `motor.py` mudar no disco depois desta montagem, o digest divergente e a unica coisa que avisa, e a etapa 1 tem de conferi-lo antes de editar. ACHADO A PROPOR na etapa 1: 35 de 35 ferramentas `.js` na raiz de `research/ferramentas/` tem o cabecalho `research-meta` (medido por `grep -l` em 2026-09-07) e `motor.py` nao tem — e ele e o objeto de `T-135`, `T-138` e `T-143`. |
| research/ferramentas/harness/versoes/ | SERIE INTEIRA, EXCLUSAO EM BLOCO: os 10 arquivos sob `versoes/v001-9d1da09bef44/` (359.836 B legiveis mais 299.849 B de `__pycache__/*.pyc` binarios). E copia congelada com proveniencia, e o ramo (c) do criterio de morte FALHA a tarefa se qualquer um deles mudar — o conserto e sempre no driver. Nao entram por tres razoes somadas: sozinhos estouram o teto; nao podem ser editados; e o argumento de fronteira que esta tarefa nomeia e derivavel da assinatura de `audita()` e do docstring de `instrumentacao()`, ambos dentro de `motor.py`, que esta transcrito integralmente. LIMITE DECLARADO: a entrega nao afirma nada sobre o interior do motor congelado — em especial, as 3 ocorrencias de 'fronteira honesta' em `src/solution_graph.py` (:1238, :3356, :3487) foram medidas por contagem e NAO foram lidas; o que a tarefa usa do idioma e a descricao que `OP-546` faz dele, e `OP-546` esta congelada aqui. |
| research/ferramentas/harness/__pycache__/motor.cpython-314.pyc | artefato de build do Python, binario e regeneravel, gerado por rodar o proprio `motor.py`. Nao e fonte e nao se edita. |
| test/run.js | existe no disco e NAO entra, e a exclusao fecha uma rota de proposito: `run.js` enumera os arquivos da suite, e so seria necessario se o teste do item 2 fosse para um arquivo NOVO. A montagem decide que ele vai para `research/testes/operacao.test.js`, que ja esta na lista de `run.js` (conferido por leitura em 2026-09-07: a constante `ARQUIVOS` traz `research/testes/operacao.test.js` como segundo item) e ja esta congelado inteiro. Fechar a rota do arquivo novo evita que a etapa 1 crie um teste que nunca roda — que e a mesma trava de mentira que o ramo (b) do criterio de morte proibe. LIMITE DECLARADO: se a etapa 1 concluir que o teste PRECISA de arquivo proprio, isso e devolucao por falta de contexto (§9 do papel), nao licenca para abrir `run.js` fora do bundle. |
| research/testes/nucleo.test.js | os outros seis arquivos da suite (`nucleo`, `zeladoria`, `planejar`, `painel`, `rag-piloto`, `busca-literal`, 153.646 B somados) rodam em `npm test` mas nao sao lidos nem editados por esta tarefa: o teste novo mora em `operacao.test.js`, ao lado do teste de `OP-546` que ja exercita os mesmos campos. EXCLUSAO EM BLOCO da serie `research/testes/*.test.js` exceto `operacao.test.js`. LIMITE DECLARADO: a busca por teste pre-existente que congela chaves varreu estes arquivos por `grep` (resultado registrado em `instrucoes.md`), mas eles nao foram lidos; a entrega nao afirma nada sobre o conteudo deles alem do que a consulta literal devolveu. |
| research/testes/zeladoria.test.js | idem: serie `research/testes/*.test.js` exceto `operacao.test.js`, excluida em bloco pelo motivo da linha acima. |
| research/testes/planejar.test.js | idem: serie `research/testes/*.test.js` exceto `operacao.test.js`, excluida em bloco pelo motivo da linha acima. |
| research/testes/painel.test.js | idem: serie `research/testes/*.test.js` exceto `operacao.test.js`, excluida em bloco pelo motivo da linha acima. |
| research/testes/rag-piloto.test.js | idem: serie `research/testes/*.test.js` exceto `operacao.test.js`, excluida em bloco pelo motivo da linha acima. |
| research/testes/busca-literal.test.js | idem: serie `research/testes/*.test.js` exceto `operacao.test.js`, excluida em bloco pelo motivo da linha acima. |
| research/revisoes/RC-PROP-LINGUAGEM-ASERCAO-o-numero-que-sustenta-a-proposta-esta-errado-em-duas-direcoe.md | o parecer que ORIGINOU `OP-546` (11.497 B, mais 1.180 B de `.log.md`, excluido junto). Fica de fora porque o que dele importa para esta tarefa ja esta dentro de `OP-546`, que e congelada aqui: a `OP-546` nasce como 'oportunidade 3' desse parecer e transcreve o argumento da fronteira. LIMITE DECLARADO: nao foi lido nesta montagem; a entrega nao afirma nada sobre os outros achados dele. |
| research/entregas/PROP-LINGUAGEM-ASERCAO.log.md | o ledger da entrega, nao a entrega. A tarefa nomeia §3.1 e §8 do documento, que esta congelado; o log registra revisoes de estado documental e nao carrega o texto das secoes. |
| research/tarefas/T-135/outbox/propostas.md | as propostas de `T-135` e `T-138` (3.446 B + 3.670 B) ja foram decididas e nao sao o objeto: o que esta tarefa precisa das duas entregas e a descricao do que cada conferencia do driver garante e nao garante, que esta no `resultado.md` de cada uma, congelado. EXCLUSAO EM BLOCO das duas `propostas.md`. |
| research/tarefas/T-138/outbox/propostas.md | idem: par da linha acima, excluida em bloco pelo mesmo motivo. |
| research/tarefas/T-135/tarefa.md | os contratos de `T-135` e `T-138` (as tarefas produtoras das duas conferencias) ficam de fora: as duas estao em `contexto_pendente`, o que ja esta registrado na coluna `origem_estado` das duas linhas de `Arquivos`, e o que a montagem precisava delas era o ESTADO (para declarar a fotografia mutavel) e a ENTREGA (congelada). EXCLUSAO EM BLOCO dos dois `tarefa.md`. |
| research/tarefas/T-138/tarefa.md | idem: par da linha acima, excluida em bloco pelo mesmo motivo. |
| lib/legado.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/ferramentas/despertar.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/ferramentas/evidencia.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/ferramentas/historico.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/ferramentas/labs.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/ferramentas/lease.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/ferramentas/montar-contexto.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/ferramentas/oportunidades.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/ferramentas/papeis.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/ferramentas/planejar.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/ferramentas/portao-precedencia.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/ferramentas/preparar-linhagem.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/ferramentas/projetar.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/ferramentas/propor.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/ferramentas/propriedade.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/ferramentas/retrospectiva.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/ferramentas/revisao-critica.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/ferramentas/tarefas.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/ferramentas/validar.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/ferramentas/zeladoria.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |
| research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js | dependencia estatica APENAS de `research/testes/operacao.test.js`, que foi congelado como O LUGAR onde o teste do item 2 vai morar, nao como objeto de leitura integral. A etapa 1 edita UM bloco de teste e nao le nem muda estas ferramentas. Congela-las custaria 635.846 B somadas — mais da metade do teto de 1.000.000 B — e nenhuma decisao desta tarefa depende do interior delas. LIMITE DECLARADO: por nao le-las, a entrega nao afirma nada sobre o que estes arquivos fazem por dentro; o que ela pode afirmar e o que `npm test` observar rodando a suite inteira. |

## Referencias nao resolvidas

| referencia | motivo |
|---|---|
