---
id: bundle:ce1d6a86-3aa1-4cac-ba0a-75bae629d599:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:ce1d6a86-3aa1-4cac-ba0a-75bae629d599
---

# Instrucoes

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

### O QUE A MONTAGEM MEDIU, e muda a leitura do item 1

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

### PERMISSOES DE ESCRITA — esta tarefa e `classe: plataforma`

Alem da `outbox/`, esta tarefa autoriza editar, no repositorio:

- `research/ferramentas/harness/motor.py` — o objeto do item 1, e SO se a forma escolhida exigir
  mudanca. Se a forma escolhida for (i), que ja esta la, o arquivo pode nao ser tocado, e nao
  toca-lo e resultado legitimo, nao omissao;
- `research/testes/operacao.test.js` — onde mora o teste do item 2, imediatamente APOS o teste
  `"OP-546: resumo.json nomeia quem verificou cada veredito, auditor ou driver"`, que ja exercita
  os mesmos tres campos por valor.

PROIBIDO, e o ramo (c) do criterio de morte mede isso: qualquer arquivo sob
`research/ferramentas/harness/versoes/`. Conferir com
`git status --porcelain research/ferramentas/harness/versoes/`, que tem de devolver zero linhas,
e publicar a saida na entrega.

DECISAO DE ESCOPO DA MONTAGEM, e ela fecha uma rota: **o teste vai para `operacao.test.js`, nao
para arquivo novo.** `test/run.js` enumera a suite por lista explicita, e um arquivo novo que
nao seja acrescentado a essa lista nunca roda — que e a mesma trava de mentira que o ramo (b)
proibe. `run.js` NAO esta no bundle (ver `Exclusoes`), entao a rota do arquivo novo esta fora do
alcance desta rodada por construcao. Conferido por leitura em 2026-09-07: a constante `ARQUIVOS`
de `test/run.js` traz `research/testes/operacao.test.js` como segundo item, portanto um teste
acrescentado la roda em `npm test` sem tocar em `run.js`. Se a etapa 1 concluir que o teste
PRECISA de arquivo proprio, isso e devolucao por falta de contexto (§9 do papel), nao licenca
para abrir `run.js` fora do bundle.

### COMO MEDIR "NENHUM VALOR MUDOU" — o ramo (a) precisa de instrumento, nao de promessa

O criterio de aceitacao pede "a declaracao de que nenhum valor mudou". Declaracao sem instrumento
e a mesma prosa que o ramo (b) recusa para a fronteira. O caminho disponivel dentro do bundle:
rodar o `motor.py` sobre um caso ANTES da mudanca, guardar o `resumo.json`, rodar DEPOIS sobre o
mesmo caso, e comparar os dois. `resumo.json` e escrito com `json.dumps(..., indent=2,
sort_keys=True)` e `newline="\n"` (o lambda `escreve` em `main()`), portanto e byte-determinstico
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
esta tarefa esta nomeando: aquele campo ja esta separado e ja vem rotulado de volatil.

### PORTAO DE PRECEDENCIA — nao se aplica, e a razao esta escrita

`T-143` e `classe: plataforma` e nasce de oportunidade `tipo: registro`: nao afirma novidade
cientifica, nao propoe estatistica candidata, nao mede constante e nao toca claim confirmado nem
retratado. O portao de §0.2 do papel e para tarefa que afirma novidade; a busca que ESTA tarefa
precisava era a de precedencia do ARTEFATO — o teste ja existe? —, e ela esta registrada acima
com consulta efetiva, raizes, controle positivo e denominador.

Pelo mesmo motivo, a exigencia de modelo nulo de §0.4 nao se aplica: nao ha estatistica
candidata. O criterio de morte pre-registrado ja existe, esta em `tarefa.md` congelada neste
bundle, e NAO foi reescrito por esta montagem.

### COPIA VERBATIM 1 — `research/ferramentas/harness/motor.py`, INTEGRAL

Este arquivo NAO tem cabecalho `research-meta`, e `montar-contexto.js` so resolve fonte sob
`research/` cujo `id` case com a entidade do manifesto (`researchFrameworkSource`, :180-:190).
Por isso ele nao pode ser congelado em `bundle/arquivos/` — a linha dele em `Exclusoes` registra
a medicao. O bloco abaixo e o arquivo INTEIRO, byte a byte, sem corte, sem reordenacao e sem
edicao. Nao ha truncamento: os bytes do bloco batem com o digest publicado.

| arquivo | bytes | sha256 (bytes brutos, LF) |
|---|--:|---|
| `research/ferramentas/harness/motor.py` | 33119 | `4041784f4030f400fc30dbbc0a5801d49d2e1bb2b8112e9684409256f204d95a` |

Se o executor conferir o digest e ele divergir, o arquivo mudou no disco depois desta montagem:
isso e achado, nao ruido, e tem de ser reportado ANTES de qualquer edicao. A etapa 1 trabalha
contra esta copia.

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

### COPIA VERBATIM 2 — trechos de `research/testes/operacao.test.js`

O arquivo tem **5.872 linhas e 374.075 B** e NAO entra congelado: sozinho ele custa 37,4% do teto
de 1.000.000 B, e a etapa 1 acrescenta UM bloco de teste a ele, nao le os outros 5.800 e poucos.
A exclusao esta declarada com motivo e limite em `Exclusoes`. O que entra sao os trechos abaixo,
**byte a byte**, com a faixa de linhas nomeada em cada um. ISTO E RECORTE DECLARADO, NAO O
ARQUIVO: a etapa 1 nao pode afirmar nada sobre as linhas que nao estao aqui, alem do que as
buscas registradas em `O QUE A MONTAGEM MEDIU` devolveram.

| arquivo | linhas | bytes | sha256 (bytes brutos, LF) |
|---|--:|--:|---|
| `research/testes/operacao.test.js` | 5872 | 374075 | `5ee15a9ac511a33a5ae8cea5ac09bee87a48a861c29f8f23280d296ecc39edd6` |

**Linhas 1-32** — cabecalho `research-meta` e TODOS os `require` do arquivo: e daqui que sai o que ja esta em escopo (`assert`, `spawnSync`, `fs`, `os`, `path`, `test`) para um teste novo nao reimportar nada.

```js
// research-meta
// id: research.testes.operacao
// tipo_documento: evidencia.codigo
// estado_documental: ativo
// autoria: Guilherme Farias Lima
// criado_em: 2026-08-04
// atualizado_em: 2026-09-03
"use strict";

const assert = require("node:assert/strict");
const { spawn, spawnSync } = require("node:child_process");
const fs = require("node:fs");
const os = require("node:os");
const path = require("node:path");
const test = require("node:test");
const { acquireLease, readLease, releaseLease, renewLease } = require("../ferramentas/lease.js");
const { atoresDe, bloqueiosAbertos, createTask, estadoDaOportunidade, oportunidadeDoUltimoBloqueio, ESTADOS_VIVOS, EXECUCAO_CLAIM_TTL_MS, leaseAtiva, listTasks, parseFlags, readTask, recoverTask, reescoparTask, taskContractDigest, transitionTask, validateDeliveryReady } = require("../ferramentas/tarefas.js");
const { despertar, nomearSubator, prioridadeEfetiva, selecionar, servirReavaliacaoCondicional } = require("../ferramentas/despertar.js");
const { classeDaOportunidade, planejar, triar } = require("../ferramentas/planejar.js");
const { aferir, digestDe, formatarDeclaracao, resumo } = require("../ferramentas/evidencia.js");
const { caminhoLegado, raizLegada } = require("../../lib/legado.js");
const { createHistory } = require("../ferramentas/historico.js");
const { semTarefaViva } = require("../ferramentas/labs.js");
const { confirmar, iniciar, ler: lerPropostas, propostasPendentes, raizDeTarefas, recusasCondicionaisSuperadas, registrarReavaliacao } = require("../ferramentas/propor.js");
const { achados: achadosRetro, medirPulso, medirVazao } = require("../ferramentas/retrospectiva.js");
const { mountContext, planContext, requireRelativos, sha256, validateOutboxWrite } = require("../ferramentas/montar-contexto.js");
const { PENDENTE, aplicar, escreverPendente, lerPendente } = require("../ferramentas/preparar-linhagem.js");
const { historyExistsAfterBriefRetry } = require("../ferramentas/validar.js");
const { buscar: buscarPrecedencia, normalizar: normalizarPrecedencia } = require("../ferramentas/portao-precedencia.js");
const { extrairDeclaracaoJs, listarDeclaracoesJs } = require("../ferramentas/extrair-declaracao-js.js");
const { PHASES, validateOwnership } = require("../ferramentas/propriedade.js");
const { avaliarCandidata: avaliarCandidataT101, parseCandidate: parseCandidateT101 } = require("../tarefas/T-101/outbox/codigo/gate-tautologia-cli.js");
```

**Linhas 116-121** — o helper `temporaryRoot(t)`, que os quatro testes de harness usam para criar e limpar o diretorio da corrida.

```js
function temporaryRoot(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), "research-operacao-"));
  t.after(() => { assert.ok(path.resolve(root).startsWith(path.resolve(os.tmpdir()))); fs.rmSync(root, { recursive: true, force: true }); });
  return root;
}
function hashFile(file) { return sha256(fs.readFileSync(file)); }
```

**Linhas 2096-2137** — O ANCORA DA INSERCAO: o teste de `OP-546` inteiro. O teste do item 2 vai IMEDIATAMENTE DEPOIS deste bloco. Ele tambem e a receita completa de rodar `motor.py` por `spawnSync` e ler `saida/resumo.json`.

```js
test("OP-546: resumo.json nomeia quem verificou cada veredito, auditor ou driver", (t) => {
  // `citacoes`/`numeros` leem disco na PORTA e ninguem re-confere; `auditor` roda em SUBPROCESSO
  // e re-deriva do spec/relatorio. Duas naturezas com a mesma aparencia no artefato ate este
  // conserto — `verificado_por` nomeia a diferenca para quem le resumo.json sem abrir motor.py.
  const { spawnSync } = require("node:child_process");
  const raiz = path.resolve(__dirname, "..", "..");
  const motor = path.join(raiz, "research", "ferramentas", "harness", "motor.py");
  const dir = temporaryRoot(t);

  const sonda = spawnSync("python", ["--version"], { encoding: "utf8" });
  if (sonda.status !== 0) {
    t.diagnostic("python indisponivel: OP-546 nao exercitada nesta maquina");
    return;
  }

  const caso = {
    enunciado: "teste de verificado_por",
    corpus: ["P0: origem declarada."],
    metodos: [{
      id: "passo_unico", rotulo: "passo unico",
      pre: ["P0: origem declarada."],
      efeitos: ["P1: destino alcancado."],
      evidencia: ["citation:AGENTS.md#L1-L5"],
    }],
    destino: "Alcancar o destino.",
    criterio: "P1: destino alcancado.",
    dimensoes: ["teste"],
  };
  const arquivo = path.join(dir, "caso.json");
  fs.writeFileSync(arquivo, JSON.stringify(caso), "utf8");
  const r = spawnSync("python", [motor, arquivo, "--saida", path.join(dir, "out")], { encoding: "utf8" });
  assert.equal(r.status, 0, `${r.stdout || ""}${r.stderr || ""}`);

  const resumo = JSON.parse(fs.readFileSync(path.join(dir, "out", "saida", "resumo.json"), "utf8"));
  assert.equal(resumo.auditor.verificado_por, "auditor", "auditor roda em subprocesso e re-deriva");
  assert.equal(resumo.citacoes.verificado_por, "driver", "citacoes le disco na porta, sem re-conferencia");
  assert.equal(resumo.numeros.verificado_por, "driver", "numeros le disco na porta, sem re-conferencia");
  // O campo novo nao pode apagar o que ja existia
  assert.equal(resumo.citacoes.conferidas, 1);
  assert.equal(resumo.auditor.codigo, 0);
});

```

**Linhas 5409-5419** — O IDIOMA A COPIAR: o unico congelamento de conjunto de chaves ja praticado neste repositorio (`Z-005`, sobre `ITENS_GATILHO`). E a forma que o item 2 pede, aplicada a outro objeto.

```js

// Z-005 (migrado de OP-188). `main()` escrevia a projecao incondicionalmente: o gatilho da secao
// 1 de `melhoria-continua.md` nunca era consultado, e a projecao nunca dizia qual item disparou.
test("Z-005: o gatilho da retrospectiva e medido, e os itens manuais nao se inferem sozinhos", (t) => {
  const { ITENS_GATILHO, gatilho } = require("../ferramentas/retrospectiva.js");

  // os quatro itens da secao 1, e so dois sao mecanicos
  assert.deepEqual(Object.keys(ITENS_GATILHO).sort(),
    ["bloqueante_reincidente", "defeito_de_fluxo", "devolucoes", "terminais"]);
  assert.equal(ITENS_GATILHO.terminais.limiar, 10);
  assert.equal(ITENS_GATILHO.devolucoes.limiar, 3);
```

**Linhas 5866-5872** — as ultimas linhas do arquivo, para o executor saber onde ele termina sem precisar abri-lo.

```js
    "",
  ].join("\n"));
  r = await despertar({ root, ator: "ator-limpo" });
  assert.equal(r.ordem.tarefa, "T-810", "historico nao substitui a ordem atualmente elegivel");
  assert.deepEqual(r.ordem.tentativas_sem_progresso, ["ator-a", "ator-b"]);
  assert.ok(!r.recusadas.some((x) => x.id === "T-810"));
});
```



Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
