---
id: RC-T-300-r2
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-300
ator: critico-t300
severidade: menor
estado: aberta
origem: T-300
criado_em: 2026-11-24T21:59:32-03:00
atualizado_em: 2026-11-24T22:30:00-03:00
---

# RC-T-300-r2 — Reentrega: os nove consertos entraram; R0/R1/R2 fora, guarda obrigatoria com K1 a K3; restam quatro menores, nenhum bloqueante

## Contrato e execução

Prometido pela devolução (evento 000009 de T-300, `integrador-t300` [relato: `ls research/tarefas/T-300/eventos` e motivo do evento, lidos nesta sessao]): nove consertos, a saber (1) R0/R1/R2 fora e só R3/R4 como `em_revisao`; (2) guarda com rigor fora de R3/R4 reprovando em qualquer estado; (3) K1; (4) K2; (5) protocolo e dois diffs instalados no mesmo ato, com a §11 dizendo "o preflight confere"; (6) `C-020` como anomalia e `validateCriticalReviews` declarado; (7) PowerShell e escopo da reserva; (8) projeções omitem o nativo e lacuna de schema como oportunidade; (9) `PAPEIS.md` §7. Reentrega no evento 000012 [relato: mesma listagem de eventos]. O parecer anterior `RC-T-300` (dois maiores e quatro menores) foi fechado por mim com `revisao-critica.js resolver`, com o motivo apontando para este.

**Profundidade da leitura (AGENTS §2.11):** só fonte interna, lida no texto inteiro do protocolo proposto (`claim-nativo.proposto.txt`), do `resultado.md`, do `propostas.md`, do diff da guarda e dos testes; nenhuma fonte externa.

**Comandos que rodei** (Node v26.7.0; GNU grep 3.0; git 2.47.1.windows.2; nenhum `grep` com `-i` e `-F` juntos; nada escrito em `research/` além deste parecer, históricos, oportunidades e transições):

- Teste: aplicados os dois diffs com `git apply -p1 --check` e `git apply -p1` num diretório novo do scratchpad (`t300-critico2-unit`), `GUARDAS=... PROJETAR=... node --test research/tarefas/T-300/outbox/codigo/teste-claims-nativos.js` → `tests 42, pass 42, fail 0`. Bate com o declarado (42 de 42).
- Guarda contra a árvore real: `conferirClaimsNativos(<raiz>, [])` com a guarda corrigida → `nativos=0 achados=0` (K1 não acusa nenhum dos dossiês legados reais; `grep -l -E '^legado_id:' research/evidencias/brain/C-*/evidencia.md` = 76 na rodada anterior, e a guarda percorre as pastas `C-*`).
- Meu script de bypass da rodada anterior (`t300-critico-bypass.js`) contra a guarda nova: K1 (`legado_id: C-113` inventado) → 1 achado ("sem linha no REGISTRY legado nem em propriedade.md"), antes 0; K2 (evento de criação como `conformidade_evento`) → achado de `estado_destino 'undefined'`, antes aceito; K3 (controle sem proveniência) → 8 achados, a guarda roda.
- Rigor: o laço de testes `for rigor of R0,R1,R2 × rascunho,em_revisao,ativo` (linhas 79-81 do teste) dá 9 casos; todos entre os 42 que passam.
- Ensaio completo: `node ensaio-portao.js . <scratch novo> <out novo> research/tarefas/T-299/outbox/evidencia.md research/tarefas/T-300/outbox/tabelas` em `run_in_background`, scratch novo `scratchpad/t300-critico2/`; resultado em "Reprodução do ensaio".
- Falsificação do limite declarado: copiei `T-299` (sem `bundle/`) para `scratchpad/t300-critico2-verify/`; `node research/ferramentas/tarefas.js verify --root <copia> --id T-299` → `status concluida, events 9` (controle); depois `sed` trocando `tarefa_id: T-299` por `T-300` no evento 000009 da cópia; o mesmo `verify` → `[EVENT_CHAIN_CORRUPT] Evento 9 malformado`.
- Cadeia de testes: `git grep -n -c 'guardas-superficie.test' -- test/run.js` → 1; `test/run.js` lista os arquivos de teste explicitamente (array `ARQUIVOS`, leitura das linhas 18-37), e o nome `claims-nativos.test.js` não está nele.
- Fase dos dossiês em `brain/`: `grep -E 'evidencias/brain/C-' research/migracao/propriedade.md | awk -F'|' '{print $5}' | sort | uniq -c` → 75 `preparada`; confirma a frase do §8 ("muitos R2, fase preparada").

## Achados

**Conferência dos nove consertos (todos presentes, nenhum abre buraco que eu tenha achado além dos menores abaixo):**

| # | conserto | onde está | verificação |
|--:|---|---|---|
| 1 | R0/R1/R2 fora, só R3/R4 em `em_revisao` | protocolo §6 passo 4, §8, molde do §9 (`rigor: <R3\|R4>`, `estado_documental: em_revisao`); `resultado.md` §2(c) | leitura do texto inteiro; passo 4 recusa o candidato R2 de T-299 |
| 2 | guarda reprova rigor ∉ {R3,R4} em qualquer estado | diff da guarda, linha `new Set(["R3","R4"]).has(...)` | 9 testes R0/R1/R2 × 3 estados, 42 de 42 |
| 3 | K1 | diff, ramo `if (meta.legado_id)`; protocolo §1 e §11 | bypass antes 0 achados, agora 1; 3 testes K1 |
| 4 | K2 | diff, ramo `else` do `conformidade_evento`; §11 | bypass antes aceito, agora reprova; 3 testes K2 |
| 5 | protocolo, guarda e `projetar.js` no mesmo ato; §11 "o preflight confere" | protocolo linhas 22-23 e §11; `propostas.md` | texto; `package.json` mostra `research:preflight` = validate + superficies |
| 6 | `C-020` anomalia; `validateCriticalReviews` declarado | §3 razão 3 e "Efeitos medidos" | reconferido: C-020 tem linha no REGISTRY e nenhuma em `propriedade.md` (medido na rodada anterior, o texto repete o comando) |
| 7 | PowerShell e escopo da reserva | §2 | medição minha da rodada anterior (falha sem `-Force`) |
| 8 | projeções omitem o nativo; schema vira oportunidade | §3 "Efeitos medidos"; `propostas.md` oportunidade 2 | texto; aceita por mim (abaixo) |
| 9 | `PAPEIS.md` §7 | protocolo linhas 19-21 | rodada anterior mostrou nível 2 em `PAPEIS.md:219` |

**Julgamento 1: o limite "falsificação coerente passa" é aceitável como limite declarado, não é bloqueante.** Razões, por comando: (a) a §2.5 põe as condições 3 e 4 na conferência do integrador, e `DEC-005` aceita rito conferido por ator no lugar de código; o texto novo deixou de prometer mais que isso (§10 e §11 dizem "fecha a edição silenciosa e a omissão, não a falsificação"); (b) o exemplo que o executor dá, evento `concluida` de outra tarefa com `tarefa_id` editado, **é detectável hoje** por comando que já existe: `tarefas.js verify` devolveu `EVENT_CHAIN_CORRUPT` sobre a cópia adulterada e `status concluida, events 9` sobre o controle; o limite está, portanto, descrito mais forte do que é para esse exemplo, e o que fica de fora é só a fabricação completa de arquivo de evento com cadeia de hash válida, que exige um ator disposto a forjar e é o modelo de ameaça de qualquer arquivo do repositório; (c) o contorno sem querer (erro, omissão, edição silenciosa), que era o buraco da rodada anterior, está fechado. O que falta para tornar o limite menor custa pouco e vira o achado 4, menor.

1. **menor — o novo teste não entra em `npm test`.** O §11 e a proposta dizem que `teste-claims-nativos.js` vai para `research/testes/claims-nativos.test.js` e que "cada regra tem teste", mas `test/run.js` roda uma lista fixa (`ARQUIVOS`) e o nome novo não está nela; sem a linha, a suíte nunca executa os 42 testes e uma regressão da guarda passa. **Menor conserto:** o integrador acrescenta `"research/testes/claims-nativos.test.js"` ao array `ARQUIVOS` de `test/run.js` no mesmo ato e confirma que `npm test` lista o arquivo. O texto do protocolo e `propostas.md` passam a dizer isso.

2. **menor — referência cruzada errada no §4.** O passo "Candidato" manda entregar `evidencia.md` "no molde do §7"; o molde do cabeçalho é o §9 (o §7 é "O que se pode e o que não se pode mudar"). Reconferido por leitura das linhas 112-113 e 173-174 do arquivo. **Menor conserto:** trocar "§7" por "§9" nessa frase.

3. **menor — a guarda não cruza `ator` do parecer com `ator_critico`, nem o ator do evento com os três atores.** `parecer_merito` só precisa existir com `alvo_entidade` certo, e `ator_critico` é texto livre; um erro de digitação ou troca de ator passa. É coerência que o repositório confirma sem custo (o parecer tem `ator:` no front matter; o evento também). **Menor conserto:** na guarda, `parecer.ator === ator_critico` e `evento.ator !== ator_executor` e `!== ator_critico`, mais dois testes. Se o integrador preferir não mexer, fica como limite já declarado.

4. **menor — o §6 passo 3 não nomeia o comando que fecha o exemplo do limite.** Ver "Julgamento 1": `tarefas.js verify` já detecta evento adulterado e não está no rito. **Menor conserto:** acrescentar ao passo 3 `node research/ferramentas/tarefas.js verify --root research/tarefas --id <T-X>` com saída `status concluida` e o denominador `events N`, como condição da criação (não do preflight, que ficaria lento).

## Explicação rival

A rival mais barata para "a guarda obrigatória é a menor mudança que fecha o buraco": **manter o protocolo sem guarda e fazer o §10 dizer que o portão não impede nativo fora do rito.** Foi uma das duas saídas que a devolução admitiu; o executor escolheu a guarda, e a medição dele e a minha mostram que a guarda reprova o caso real R2 e K1/K2 sem acusar nenhum dos 76 dossiês reais. A rival não é mais barata do que a guarda já escrita e testada, e deixaria a separação dos três atores sem código; está excluída. Para o rigor, a rival "R2 como rascunho" foi retirada pela entrega.

## O que não caiu

- Os nove consertos estão na `outbox/` como a devolução os pediu; os 42 testes reproduzem; K1 e K2 reprovam o que antes passava, e o controle K3 prova que a guarda roda.
- A decisão de não ter linha em `propriedade.md`, a raiz e o ID `C-NNN` (sem colisão: comandos da rodada anterior continuam valendo, e a entrega não alterou essa parte).
- O critério de morte da tarefa continua sem disparar: o rito só acrescenta passos e agora **endurece** o piso de rigor; nenhuma das quatro condições foi enfraquecida.
- A consequência para T-299 está dita sem rodeio: `C-113` com R2 **não pode ser criado**; a tarefa de criar C-113 não voltou a ser proposta (a nota sobre T-299 em `propostas.md` está correta).

## Reprodução do ensaio

Scratch novo `scratchpad/t300-critico2/`, saída em `scratchpad/t300-critico2-out/`; `run.log` termina em `done 0`. Os scratches antigos não foram apagados. `diff` (após `tr -d '\r'`) contra cada arquivo de `outbox/tabelas/`:

- `ensaio-dossie-C-113.evidencia.txt` e `.log.txt`: idênticos.
- `ensaio-diff-rascunho-para-dossie.txt`: só caminhos e datas dos cabeçalhos do `diff -u`.
- `ensaio-portao.saida.txt`: mesmos veredictos caso a caso (A, C, D, F, G, I, H, J, R, K1, K2). Só mudam contagens que cresceram porque o repositório recebeu arquivos desde a entrega: rastreados e copiados maiores em 6 [relato: linha 5 do `diff` entre `ensaio-portao.saida.txt` do executor e o meu, rodado nesta sessao], e `[RESEARCH] PASSOU: N documentos` com N maior em 3 nos três casos mostrados.

Conclusão: o ensaio reentregue é reproduzível e as saídas em `outbox/tabelas/` correspondem ao que os scripts da `outbox/` produzem hoje.

## Oportunidades

Propostas (`propor.js confirmar`, ator `critico-t300`): **aceitas** 2 (campos de proveniência fora de `research/schemas/`) e 3 (a guarda não detecta falsificação coerente; acrescento que `tarefas.js verify` fecha o exemplo, achado 4); **recusada** 1 (tarefa nova para instalar protocolo, guarda e `projetar.js`).

**Julgamento 2, a proposta de tarefa de instalação: mantenho a recusa, com a mesma razão e uma a mais.** A instalação é o ato do `revisor-integrador` desta própria tarefa (`tarefa.md`: "o diff fica na outbox e quem aplica é o integrador, com teste"; `revisor-integrador.md` §7: uma transição, idempotente). O integrador já devolveu a entrega justamente para não instalar "fatia" e ficar meio integrado; uma tarefa-filha de instalação recria esse meio-estado em outra fila. A razão acrescentada: a "morte" que a proposta escreve (a guarda acusar algum dos 76 dossiês reais, ou `guardas-superficie.test.js` perder teste) é conferência de aceitação, e eu a transfiro ao integrador como condição de instalação (lista abaixo), onde ela cabe sem ciclo novo.
