---
id: RES-T-126
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-126
ator: arquiteto
lab: LAB-SATO-TATE-VERTICAL-CLIQUES
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# RES-T-126 — o dossiê de `C-074` completo às 7 seções, e o que isso custou

**Estado de execução: `passou`.** Os quatro ramos do critério de morte foram medidos e nenhum
disparou. Não promovo nada, não classifico nada, não mudei fase.

---

## 0. Declaração de papel, antes de qualquer número

**Executor == montador nesta tarefa.** Eu, arquiteto, montei o bundle e executei, contra
`DESPERTAR.md` §1. Está registrado nos eventos 000003 e 000005, foi ordem direta do dono, e a
alternativa medida era o impasse de `T-050` — onze dias parada por não haver segundo ator.

**Isto não é conformidade e não pode ser lido como tal.** O parecer de mérito e o atestado de
rito continuam sendo de terceiros, e esta tarefa para em `resultado_entregue`.

---

## 1. O que mudou no dossiê

`research/evidencias/brain/C-074/evidencia.md` saiu de **4 seções** para **9** (7 do schema
mais as 2 de transcrição legada, que foram preservadas).

| seção | antes | depois |
|---|---|---|
| `Enunciado-alvo` | ausente | **nova** — aponta a âncora e explicita a leitura, declarando que a leitura é do dossiê e não do legado |
| `Escopo` | ausente | **nova** — domínio afirmado (`p ≡ 1 mod 4`) contra domínio medido (39 primos), e o que fica fora (`c₅`, `c₆`) |
| `Estado legado` | presente | **intocada** |
| `Evidência registrada no legado` | presente | **intocada** |
| `Evidências` | ausente | **nova** — as duas pernas, referência primária e medição própria |
| `Controles e ground truth` | ausente | **nova** — ground truth de instrumento, robustez, controle positivo e o harness |
| `Resultado esperado e obtido` | ausente | **nova** — e o que o resultado *não* é |
| `Limitações` | presente | **acrescida**, sem apagar o que a preparação escreveu |
| `Proveniência e reprodução` | presente | **acrescida** com o como-regenerar das duas pernas |

**Não toquei:** o enunciado transcrito, o bloco `[!afirmacao]`, nem os três digests legados
(`legado_claim_sha256`, `legado_evidencia_sha256`, `legado_registry_sha256`). Único campo de
front matter alterado: `atualizado_em`.

---

## 2. O harness, rodado com o claim como destino

Motor `research/ferramentas/harness/motor.py`, versão `v001-9d1da09bef44`.

| corrida | corpus | status | término | passos | `toca_conjectural` | obstáculos |
|---|---|---|---|--:|---|--:|
| caso | estado da arte **com** `a` | **`plan_found`** | `first_verified_solution` | 3 | não | 0 |
| controle | mesmo, **sem** a coordenada `a` | **`no_verified_path`** | `frontier_exhausted` | — | não | 0 |

**O controle é o que dá conteúdo ao caso.** Removendo `a` do corpus, o destino deixa de ser
alcançável — e a resposta era sabida de antemão por fonte independente (`T-095` mediu que `c₄`
não fecha sobre base só-`p`). Um harness que só soubesse dizer sim não teria dito não aqui.

**As duas cautelas de `execucao.schema.md`, aplicadas e não recitadas:**

- `plan_found` sozinho engana, porque a regra do motor é evidência **não-vazia** e não evidência
  boa. Aqui `toca_conjectural` é **falso** e cada um dos 3 passos cita linha de
  `T-095/outbox/resultado.md`;
- `blocking_frontier` vazio no controle **não** é "achei o que falta". O proponente é
  determinístico e nunca gera obstáculo. Zero obstáculos era o esperado, não um achado.

### 2.1 `caso.json` — transcrito para ser regenerável

```json
{
  "enunciado": "c_4(P_p)/(p(p-1)) admite forma fechada polinomial em (p, a), com p = a^2 + b^2?",
  "corpus": [
    "P0: Evans-Pulham-Sheehan 1981 estabelece forma fechada para a contagem de K4 em grafos de Paley.",
    "P1: a contagem exata de c_4(P_p) foi obtida por implementacao propria em 39 primos p = 1 mod 4 com p <= 409.",
    "P2: para p = 1 mod 4 vale p = a^2 + b^2 com a impar, e a e invariante quadratico disponivel como coordenada."
  ],
  "metodos": [
    { "id": "montar_sistema_k4",
      "pre": ["P1: ...", "P2: ..."],
      "efeitos": ["P3: existe sistema linear com 9 colunas e 39 equacoes, excesso 30, sobre os c_4 medidos."],
      "evidencia": ["citation:research/tarefas/T-095/outbox/resultado.md#L184-L185"] },
    { "id": "resolver_exato",
      "pre": ["P3: ..."],
      "efeitos": ["P4: o sistema e consistente, tem posto 9 e a solucao reproduz c_4 com residuo exatamente zero em 39 de 39 primos."],
      "evidencia": ["citation:research/tarefas/T-095/outbox/resultado.md#L185-L193"] },
    { "id": "identificar_com_eps1981",
      "pre": ["P0: ...", "P4: ..."],
      "efeitos": ["P5: c_4(P_p)/(p(p-1)) = [p^2 - 22p + 81 + 4a^2]/1536, forma fechada polinomial em (p, a)."],
      "evidencia": ["citation:research/tarefas/T-095/outbox/resultado.md#L193-L198"] }
  ],
  "destino": "Estabelecer que c_4(P_p) tem forma fechada polinomial em (p, a) com p = a^2 + b^2.",
  "criterio": "P5: c_4(P_p)/(p(p-1)) = [p^2 - 22p + 81 + 4a^2]/1536, forma fechada polinomial em (p, a).",
  "dimensoes": ["contagem de cliques em grafo de Paley"]
}
```

O `controle.json` é o mesmo com `P2` removido do corpus e a base trocada por só-`p` — os dois
métodos passam a ser `montar_sistema_k4_so_p` e `resolver_exato_so_p`, cujo efeito declarado é a
inconsistência. Comando:
`python research/ferramentas/harness/motor.py <caso>.json --saida <pasta>`.

---

## 3. Veredito, ramo por ramo do critério de morte

| ramo | enunciado | veredito |
|---|---|---|
| **(a) MEDIÇÃO NOVA** | alguma seção só se preenche rodando experimento inexistente | **NÃO DISPAROU.** As quatro saíram só de `T-095/outbox/`, da linha do `REGISTRY` e de duas corridas do harness sobre corpus declarado. Nenhum experimento novo |
| **(b) DIVERGÊNCIA** | `compare-claim` deixar de devolver `ok: true` | **NÃO DISPAROU.** `"ok": true`, `"issues": []` — os três digests estão intactos |
| **(c) CLASSIFICAÇÃO INVENTADA** | completar exigir `rigor`/`estado_epistemico`/`originalidade` sem lastro | **NÃO DISPAROU.** Nenhum campo de classificação foi tocado. `R3`, `confirmado_no_escopo` e `conhecida` são os que a preparação já declarava |
| **portão de rito** | `validar.js` | **PASSA** — 4485 documentos |

---

## 4. A medição, que é o produto desta tarefa tanto quanto o dossiê

**Custo em operações, e não em minutos — minutos aqui não se generalizam:**

| passo | custo |
|---|---|
| ler o schema e o dossiê | 2 arquivos |
| achar a evidência | **1 arquivo** (`T-095/outbox/resultado.md`), porque ela já existia e era do próprio projeto |
| montar e rodar o harness | 2 JSONs escritos à mão, 2 corridas, ~0,4 s de motor somados |
| escrever as 5 seções | 1 passagem |
| conferir | `compare-claim` + `validar.js` |

**O que se generaliza para os outros 69:** o formato. As 5 seções têm forma fixa, o
`compare-claim` é o portão barato e o par caso/controle do harness é replicável — e **deve** ser
replicado, porque foi o controle que deu conteúdo ao veredito.

**O que NÃO se generaliza, e é a parte que importa:** `C-074` tinha `T-095` atrás dele —
medição própria, recente, regenerável, feita neste repositório. **A maioria dos 69 não tem.**
Para esses, preencher `Evidências` e `Controles e ground truth` não é redação: ou se reexecuta o
artefato legado citado, ou se declara que a perna é referência e não reprodução.

**Estimativa, com o que a enfraquece dito junto:** um dossiê com evidência própria pronta custa
o que este custou. Um dossiê cuja célula legada cita só um script nunca reexecutado custa
**a reexecução daquele script** — e isso é ordem de grandeza diferente. Uma amostra de 1 não
mede essa distribuição. **Quem dimensionar os 69 pela minha medida vai subestimar**, e o número
que falta é: quantos dos 69 têm evidência própria já produzida nesta camada.

---

## 5. O que falta para `C-074` chegar a `migrada`

Medido, não executado — a transição é do revisor-integrador:

1. **parecer de mérito** por ator que não seja eu (condição 3 de `AGENTS.md` §2.5), e o atestado
   de rito por um terceiro (condição 4);
2. **flip de fase** em `research/migracao/propriedade.md`, de `preparada` para `migrada`. **Não
   existe comando para isso** — `migrar.js` só tem `prepare-claim`, `prepare-retraction` e
   `compare-claim`. Hoje seria edição à mão de superfície canônica;
3. ao passar para `migrada` a entidade **sai da isenção de fase** de `validar.js`
   (`FASES_ISENTAS`), e as regras plenas voltam. Conferido nesta rodada: nenhuma das regras que
   voltam (R3/R4 para hipótese confirmada, prova independente para conjectura) morde `C-074`,
   que é `reproducao_resultado_conhecido`;
4. **o `hash_legado` continua exigindo `fontes-legadas/` viva**, em toda fase, inclusive depois de
   `migrada`. Migrar este claim não solta um byte daquela pasta.

---

## 6. O que eu não fiz

Não mudei fase. Não promovi nem retratei claim. Não toquei nos outros 69. Não escrevi em
`fontes-legadas/`. Não reexecutei `c5_frobenius_verify.js` — e por isso a perna (1) das
Evidências está declarada como referência, não como reprodução.
