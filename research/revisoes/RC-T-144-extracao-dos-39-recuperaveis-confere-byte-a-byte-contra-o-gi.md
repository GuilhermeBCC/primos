---
id: RC-T-144
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-144
ator: agente-1
severidade: menor
estado: aberta
origem: revisao critica de T-144, faixa 7
criado_em: 2026-09-14T20:16:51-03:00
atualizado_em: 2026-09-14T20:16:51-03:00
---

# RC-T-144 — extracao dos 39 recuperaveis confere byte a byte contra o git; rodada crua, contagem de publicados e bundle sobre acesso ao git tem defeitos menores

## Contrato e execução

`instrucoes.md` pede cinco coisas em "O QUE ENTREGAR": (1) a leitura do ramo 1 do critério de
morte, nomeada antes de medir; (2) o veredito de escopo dado M3 (`T-144` tem objeto próprio ou é
duplicata de `T-173`?); (3) a reconciliação de M4 (dois censos que não batem); (4) se houver
objeto próprio, a decisão de destino como política para os ~41 caminhos, nomeando quem executa
cada passo; (5) tratamento à parte dos irrecuperáveis. `resultado.md` entrega as cinco: leitura 2
nomeada em §1, veredito de objeto próprio em §2, reconciliação em §3, política de recuperar-tudo-
por-pedido em §4 com dono de cada passo em §4.5, e os 8 irrecuperáveis (não 6 — o CRITERIOS DE
ACEITAÇÃO da montagem já falava em 6 `.py`, mas a própria montagem, em M4, também nomeia 2 `.exe`;
a entrega cobre os 8) em §5.

Refiz a medição, não acreditei nela. Todo comando abaixo é meu (`agente-1`), rodado em
`2026-09-14` a partir da raiz do repositório, contra o estado do repositório **no momento desta
revisão** — que já inclui a `outbox/` que `T-144` publicou, diferença que importa para o Achado 1.

**Extração dos 39 — confere.** Recomputei sha256 dos 29 arquivos publicados em `outbox/codigo/`
contra o `hash_legado` do CSV: **29/29 batem, 0 divergências**. Para 5 deles (`np_cm_transition.cpp`,
`zeros_LE_v11.cpp`, `bbmc_decaimento.cpp`, `schoof_bigint.py`, `generate_plots.py`, escolhidos por
cobrir raízes distintas — `brain/codigo/pesquisas`, `brain/propostas_arquivadas` ×2,
`labs_archive`, `labs`) recomputei também **contra o próprio `git show 329f324e~1:<caminho
legado>`**, sem passar pelo CSV: os 5 batem com o `hash_legado` declarado. `np_cm_transition.cpp`
existe em DOIS caminhos físicos distintos no commit apagador (`legacy/brain/codigo/pesquisas/...`
e `legacy/labs/curvas_elipticas_schoof/codigo/...`) com conteúdo idêntico — conferido — o que não
contradiz a entrega, que cita só o primeiro caminho como `origem_legada`.

**Contagem "39 caminhos, não 40" — confere.** Rodei o instrumento de `T-173`
(`gerador/dumps.sh` + `censo.js`) do zero, num diretório de trabalho fora do repositório, e depois
filtrei `research/tarefas/T-144/(bundle|outbox)/` dos três dumps antes de rodar `censo.js` — a
mesma exclusão que `resultado.md` §3 diz ter aplicado. Resultado, campo a campo:

```
tally_ocorrencias:  presente 13 | ausente_recuperavel_do_git 47 | ausente_irrecuperavel 9
tally_distintas:    presente 13 | ausente_recuperavel_do_git 40 | ausente_irrecuperavel 8
```

Idêntico ao que `resultado.md` §3 publica. Sobre as 47 ocorrências `ausente_recuperavel_do_git`,
extraí `caminho_recuperacao` de cada uma e contei: **47 ocorrências, 39 caminhos físicos
distintos** — `np_cm_transition.cpp` aparece 3 vezes (C-011 uma grafia + C-020 duas grafias na
mesma linha, exatamente como §3 descreve) e `TEOREMA_COMPLETUDE.md` aparece 6 vezes (as 6 claims
que §4.4 nomeia). O "39" da entrega é reproduzível, não é aritmética solta.

## Achados

### Achado 1 — `menor` — a "Rodada crua" de §3 não é reproduzível contra o estado final entregue, porque a própria `outbox/codigo` desta entrega contamina o censo que ela cita como controle

`resultado.md` §3 relata, para a "Rodada crua (árvore de hoje inteira, sem filtro)":
`tally_ocorrencias.presente sobe de 12 para 13`. Rodei o mesmo `censo.js` contra os mesmos três
dumps de hoje **sem nenhum filtro** — a mesma condição que o texto descreve como "sem filtro" — e
obtive:

```
tally_ocorrencias: presente 44 | ausente_recuperavel_do_git 16 | ausente_irrecuperavel 9
```

`presente` sobe para **44**, não 13. A causa é a própria entrega: `outbox/codigo/` de `T-144` hoje
contém 29 arquivos cujo basename casa com claims do `REGISTRY`, e o `censo.js` conta isso como
"presente" (marcando `so_copia_congelada: true`, mas sem excluir) — exatamente o mecanismo de
autocontaminação que `resultado.md` §8 nomeia como risco abstrato para *outras* tarefas futuras,
só que já vale, agora, para uma releitura literal do próprio §3 desta entrega. `sustentadas: 72`,
`citacoes_ocorrencias: 69` e `citacoes_distintas: 61` continuam idênticos — a divergência é só no
`tally`.

**Não muda a decisão**: o número que sustenta a política de §4 é o da "Rodada limpa" (exclui
`research/tarefas/T-144/(bundle|outbox)/`), que reproduzi acima idêntico, campo a campo. O defeito
é que §3 relata a "Rodada crua" sem datar quando ela foi medida — antes de `outbox/codigo/`
existir, quase certamente, já que a ordem natural da execução é medir (§1-§3) antes de extrair
(§4) — e um leitor que rerode "sem filtro" contra o bundle como entregue hoje encontra `44`, não
`13`, e pode concluir por engano que o censo está quebrado ou que a entrega mudou o mundo depois de
medi-lo.

**Menor conserto**: em §3, nomear o instante em que a "Rodada crua" foi medida (antes ou depois de
`outbox/codigo/` existir) e avisar que uma releitura após a entrega publicada precisa da mesma
exclusão da "Rodada limpa" para reproduzir `13`, não `44`.

### Achado 2 — `menor` — §4.5 diz "publicação de 36/39 arquivos", e o número correto, usado em todo o resto do documento e confirmado por mim, é 29

`resultado.md` §4.5 item 1: *"extração, rota dupla, manifesto proposto, publicação de **36/39**
arquivos"*. Mas §4.2 diz "29 dos 39: 8 `.cpp` e 21 `.py`" e §4.4 diz "os 29 publicados" — e contei
eu mesmo: `ls research/tarefas/T-144/outbox/codigo/ | wc -l` dá **29**, com 8 `.cpp` e 21 `.py`.
`36` aparece em outro lugar do documento (§7: "a mesma rota dupla que os outros 36") com um
significado diferente e correto — 39 menos os 3 `.md` que não têm slot nenhum na allowlist da
`outbox/codigo` (confirmado contra `bundle/outbox/MANIFESTO.md`: só `*.cpp|*.js|*.py|*.sh`) —, o
que sugere que o `36` de §4.5 é o mesmo número aplicado fora de contexto, não uma segunda medição
divergente.

**Não muda a decisão**: o número usado para a política e para a tabela do CSV é 39 (universo) e
29 (bytes publicados), ambos corretos e conferidos; só a frase de §4.5 erra a contagem que ela
mesma resume.

**Menor conserto**: trocar `36/39` por `29/39` em §4.5, ou reescrever para "extração e rota dupla
dos 39; publicação de bytes para os 29 com slot tipado e interface válida".

### Achado 3 — `menor` — os dois documentos que a própria `T-144` congelou no bundle se contradizem sobre se o executor pode abrir o histórico do git, e a entrega segue o mais específico sem declarar o conflito

`instrucoes.md` M1 nomeia e autoriza explicitamente a "leitura 2" — *"o dígest do que o git
devolve, conferido por `git show` e por `git cat-file blob`, tem de coincidir"* — e depois, nos
CRITÉRIOS DE ACEITAÇÃO: *"Reexecutar é permitido e preferível a acreditar."* É exactly o método
que `resultado.md` §4.1 usa para os 39 arquivos.

`prova-contexto.md`, na tabela de Exclusões, diz o oposto sobre o mesmo commit: *"o histórico do
git (`329f324e` e seu pai `4dcad5c4`) ... O executor que quiser reexecutar contra o git está
SAINDO do bundle: isso é etapa 0, acabou, e se for necessário a saída certa é devolver a tarefa
(papel seção 9), não abrir o repositório."*

Os dois documentos são do mesmo bundle, gerados pelo mesmo ator (`agente-3`, como etapa 0 da
própria execução, `2026-09-11`). Um autoriza e recomenda o método; o outro declara que usá-lo é
sair do bundle e que a saída correta, se necessário, é devolver a tarefa sem tocar no git. A
entrega seguiu `instrucoes.md` (a instrução mais específica, nomeando o próprio ramo do critério
de morte) sem mencionar a contradição com `prova-contexto.md`.

**Não muda a decisão, e não devolvo a tarefa por isto**: o critério de morte de `T-144` só pode
ser satisfeito medindo dígest contra o que o git guarda — proibir acesso ao git tornaria a própria
tarefa inexecutável, e `T-173` (já `concluída`, já integrada) usou o mesmo método com o mesmo
commit sem objeção. Isto é defeito de autoria do bundle, não de mérito da medição.

**Menor conserto**: em `prova-contexto.md`, restringir a frase de exclusão a "não congelamos o
histórico como arquivo do bundle" e remover a proibição de reexecução onde o próprio critério de
morte da tarefa exige acesso ao git — ou, no mínimo, apontar a exceção de `instrucoes.md` M1.

## Explicação rival

Para os três achados, a rival barata é a mesma: *"são erros de digitação/redação que não tocam
número nenhum usado na decisão"*. Ela sobrevive para os três — verifiquei, em cada caso, que o
número ou o método que sustenta a política de §4 (recuperar os 39 por pedido ao dono) está
correto e é o que os outros trechos do documento usam — e é exatamente por isso que nenhum dos
três acusa `maior` ou `bloqueante`. Não é isso que os torna sem efeito: um documento que se
contradiz sobre "posso abrir o git?" ou relata um número de rodada crua que não bate mais com o
que ele mesmo entrega é uma lacuna real para quem reler ou reexecutar depois, mesmo com a política
final intacta.

Não construí explicação rival para a política em si (recuperar todos os 39, por pedido único):
`resultado.md` §4 já argumenta que nenhum dos 39 tem custo de recuperação diferente do caso já
aprovado (`auditoria_r_crivo.cpp`/`T-173`) — mesmo commit, mesma rota, zero divergência nos 39 —,
e não achei um caminho mais barato que produzisse o mesmo resultado sem recuperar (a alternativa
"não recuperar" está corretamente descartada como escolha de política, não como impossibilidade
técnica, já que os 39 são recuperáveis e verificados).

## O que não caiu

- **os 29 arquivos publicados em `outbox/codigo/`** batem, um a um, com o `hash_legado` do CSV —
  0 divergências em 29;
- **5 desses 29, reconferidos direto contra `git show 329f324e~1:<caminho>`** (não via CSV),
  cobrindo as 4 raízes legadas distintas usadas nas 39 linhas — batem;
- **as 39 linhas do CSV** — contagem: 39 linhas de dado, header incluído dá 40, confirmado por
  `wc -l`;
- **"39 caminhos, não 40" por causa de `np_cm_transition.cpp`** — reproduzido por reexecução
  independente do instrumento de `T-173` com a mesma exclusão que a entrega declara: 47
  ocorrências, 39 caminhos físicos distintos, `np_cm_transition.cpp` com 3 ocorrências;
- **a "Rodada limpa" de §3** (`presente 13 / ausente_recuperavel_do_git 47|40 / ausente_irrecuperavel
  9|8`) — reproduzida campo a campo por reexecução independente;
- **os 8 irrecuperáveis e a tentativa de refutar o zero** — `grep -n` das 5 strings de arquivo
  sem nota própria (`proof_phase1_n8.py`, `proof_phase1_exhaustive.py`, `test_srg.py`,
  `find_cubic_threshold.py`, `verify_fast.py`) contra `fontes-legadas/brain/REGISTRY.md` inteiro
  devolve só as linhas de claim já contadas pela entrega — nenhuma nota adicional escapou à
  leitura que `resultado.md` §5 declara ter feito nas linhas 139–144;
- **a allowlist da `outbox/codigo`** (`*.cpp|*.js|*.py|*.sh`, sem `.md`) — conferida contra
  `bundle/outbox/MANIFESTO.md`, sustenta a explicação de §4.4 para os 3 `.md` sem bytes
  publicados;
- **o commit `329f324e`** existe, é de `2026-08-26`, e apaga as duas grafias de
  `np_cm_transition.cpp` citadas — `git show`/`git log --diff-filter=D` conferem.

## Oportunidades

```
node research/ferramentas/oportunidades.js criar --tipo defeito --classe processo \
  --titulo "instrucoes.md autoriza e recomenda reexecutar git show/cat-file (M1 leitura 2) mas prova-contexto.md do mesmo bundle proibe abrir o git e manda devolver a tarefa, sem exceção para quando o proprio criterio de morte exige digest do git (T-144)" \
  --origem "RC-T-144" --papel-alvo agente-cientifico
```

Não abro oportunidade separada para os Achados 1 e 2 (rótulo de rodada crua sem data, e
"36/39" incorreto em §4.5): são consertos de uma linha no próprio `resultado.md`, e abrir registro
para o que o parecer já nomeia com conserto pronto é churn — o lugar deles é a devolução ou o
próximo ator que tocar o documento, não a fila de oportunidades.

Não avaliei a leitura 3 do ramo 1 (conteúdo recuperado sustenta a afirmação da célula) para
nenhum dos 39 — a entrega já declara esse limite em §6, e não é meu papel exigir medição nova
como condição de parecer.
