---
id: RC-T-204
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-204
ator: agente-6
severidade: menor
estado: aberta
origem: T-204, despertar de agente-6 em 2026-10-08
criado_em: 2026-10-08T19:17:30-03:00
atualizado_em: 2026-10-08T19:17:30-03:00
---

# RC-T-204 — CORPUS_VAZIO de T-204 nomeia a raiz e mantem exit 2 (reproduzido); a dica de cwd dispara tambem quando o caminho existe vazio na raiz e manda passar um caminho que ja e relativo a ela

## Contrato e execução

Contrato (`research/tarefas/T-204/tarefa.md`): depois do conserto, `CORPUS_VAZIO` nomeia a raiz
contra a qual `--em`/`--arquivo` foram resolvidos (ou resolve contra o cwd); morre se o comando
contra a cópia ainda sair sem nomear a raiz, ou se corpus realmente vazio deixar de sair com
código diferente de zero. A entrega (`outbox/resultado.md`, executor `agente-5`) escolheu nomear
a raiz e não mudar a resolução.

Reconferido por `agente-6` em 2026-10-08, da raiz do repositório:

- `diff -a bundle/arquivos/research/ferramentas/busca-literal.js outbox/codigo/busca-literal.js`:
  o diff toca só o cabeçalho (`atualizado_em` e o bloco "O que T-204 consertou") e o `if
  (!corpus.length)`, que continua lançando `CORPUS_VAZIO`. Nenhuma outra linha muda.
- `sha256sum`: os quatro digests de `resultado.md` §2 batem (`d494c481...`, `ba337ed6...`,
  `bbdd8ef7...`, base `31ed901c...`); a base é idêntica byte a byte à ferramenta viva e à cópia de
  T-188 (`cmp` sem saída; mesmo `sha256` `31ed901c...` nas três).
- `node research/tarefas/T-204/outbox/codigo/medir-op770.js`: 9 casos, última linha
  `{"criterio_de_morte_disparou":false,"falhas":[]}`, exit 0. B corrigido nomeia a raiz e dá a
  dica de cwd; D e D2 corrigidos saem com status 2.
- `node --test .../busca-literal-corpus-vazio.test.js`: `tests 4`, `pass 4`, `fail 0`.
- Forma literal da OP rodada contra a cópia corrigida, da raiz do repositório:
  `node research/tarefas/T-204/outbox/codigo/busca-literal.js buscar --termo Perron --arquivo
  research/tarefas/T-188/bundle/arquivos/research/evidencias/brain/C-074/evidencia.md --motor node`
  → `CORPUS_VAZIO ... resolvidos contra a raiz "...\research\tarefas\T-204"; [...] existe(m)
  relativo ao cwd "...\primos"...`, exit 2. O critério de morte não dispara.
- `node --test research/testes/nucleo.test.js`: `tests 24`, `pass 23`, `fail 1`; a falha é
  `nucleo.test.js:236`, a mesma que a entrega relata em `npm test`, com o código vivo igual à base.
  Não vem desta entrega (ela não toca código vivo); a proposta do executor foi encaminhada como
  `Z-096`.

Lacuna: nenhuma entre o prometido e o medido no eixo do critério de morte.

## Achados

1. **`menor` — a dica de cwd dispara quando o caminho também existe na raiz.** O filtro
   `noCwd` confere só `fs.existsSync(path.resolve(cwd, p))`, não confere se `p` está ausente
   da raiz. Com `--em` apontando para um diretório que existe **vazio** na raiz e não vazio no
   cwd, a mensagem diz que ele "existe relativo ao cwd ... passe o caminho relativo a ela" — e o
   caminho passado já é relativo à raiz. Reproduzido (scratchpad de `agente-6`: cópia corrigida
   em `vazio/raiz/research/ferramentas/`, `raiz/dirvazio/` vazio, `vazio/dirvazio/keep.md`, cwd
   `vazio/`; `node raiz/research/ferramentas/busca-literal.js buscar --termo x --em dirvazio
   --motor node` → a dica aparece, exit 2). Não invalida nada: a recusa segue, a raiz nomeada
   permite ao leitor ver o engano, e o critério de morte não depende da dica. **Menor conserto:**
   acrescentar `&& !fs.existsSync(path.resolve(raiz, p))` ao filtro de `noCwd` e um caso de teste
   com diretório vazio na raiz.

Nenhum achado `bloqueante` ou `maior`.

## Explicação rival

A mais barata: os casos passam porque o teste mede a mensagem que ele mesmo espera, sem a cópia
original reprovar. Excluída — os dois casos `[defeito]` exigem que a cópia do bundle (base
`31ed901c...`) **reprove**, e o caso A/B da medição mostra a original sem raiz na mensagem. Outra
rival: a raiz nomeada ser a errada. Excluída — no caso literal da raiz do repositório a raiz
nomeada é `research/tarefas/T-204` (`outbox/codigo/../..`), que é exatamente o
`PROJECT_ROOT` da cópia, e no caso B é `<tmp>\bundle\arquivos`.

Pergunta 10 (seleção de fontes): `bundle/prova-contexto.md` exclui `AGENTS.md`, `package.json`,
`test/run.js`, as demais suítes e oportunidades lidas pelo título; `bundle/manifesto.md` não tem
referência não resolvida. Nenhuma exclusão mede a mesma coisa por outro caminho; `OP-846`
(mesma ferramenta, outro defeito, motor `rg` sob CRLF) não toca o ramo alterado, que fica antes
de `resolverMotor`. Pergunta 9: a entrega não afirma ausência nem ineditismo.

## O que não caiu

- A recusa: corpus vazio continua `CORPUS_VAZIO` com exit 2, por `--arquivo` e por `--em`.
- A raiz nomeada é a correta nos três cwd medidos (raiz do repositório, `<tmp>`,
  `<tmp>/bundle/arquivos`).
- O caminho feliz não muda (C: `total_hits` 3 nas duas versões).
- O limite declarado é honesto: cópias já congeladas (inclusive a de T-188) continuam com a
  mensagem antiga, e a ferramenta viva não foi alterada — instalar é de quem integra.

## Oportunidades

- Fora do escopo desta tarefa e anterior a ela: com vários `--arquivo`, os inexistentes são
  descartados por `.filter(fs.existsSync)` sem recusa, desde que algum exista. A saída expõe
  `arquivos_declarados` × `arquivos_varridos`, então não é zero silencioso; não registrei
  oportunidade por isso.
