---
id: OP-233
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: residuo-de-conserto
estado: encerrada
origem: T-045, montagem de agente-1 em 2026-08-20
papel_alvo: montador-contexto
criado_em: 2026-08-20
medido_em:
  - AGENTS.md@8981c1de132b
  - research/ferramentas/validar.js@a38042ddbfe2
  - research/tarefas/T-045/bundle/instrucoes.md@cdfbda630350
atualizado_em: 2026-08-28
---

# OP-233 — o rename obsidian/ -> legacy/ deixou 20 das 21 tarefas vivas citando um prefixo que nao existe, e em T-045 o caminho morto cai dentro do criterio de morte: procurar REGISTRY:21 em obsidian/ e nao achar o arquivo e indistinguivel do negativo limpo que o criterio manda registrar

## Oportunidade

O commit 425706c (2026-08-18) renomeou `obsidian/` para `legacy/` como rename puro de 3695
arquivos. O conteudo nao mudou, mas os documentos CONGELADOS que apontam para o prefixo antigo
nao foram — e nem podiam ser — reescritos: parecer, entrega e criterio de morte sao registro
historico datado. O residuo e que um agente que siga o caminho literal de um desses documentos
recebe "arquivo nao existe" e nao tem como distinguir isso de "a evidencia nao esta la".

Medido em 2026-08-20 com `node -e` sobre `research/tarefas/*/tarefa.md`, contando so tarefas em
estado nao terminal:

| medicao | valor |
|---|---|
| tarefas vivas (fora de concluida/falhou/cancelada) | 21 |
| delas, que citam `obsidian/` no corpo | 20 |
| delas, com `obsidian/` dentro do proprio campo `criterio_de_morte` | 1 (`T-071`, `contexto_pendente`) |

E, por `grep -l`: 24 pareceres em `research/revisoes/` e 84 arquivos entre `research/entregas/`
e `research/tarefas/*/outbox/` citam `obsidian/`.

**O caso concreto que produziu este achado.** O `criterio_de_morte` de `T-045` manda nao aplicar
a edicao 1 "se a linha 21 do REGISTRY nao existir como o parecer descreve" — e o parecer,
`RC-T-045`, escreveu `obsidian/brain/REGISTRY.md`. O caminho morto nao esta na tarefa: esta a um
salto, no documento que a tarefa manda reler. Um executor que rodasse
`grep -n -F "C-013" obsidian/brain/REGISTRY.md` receberia erro de arquivo inexistente e
registraria "negativo limpo, nao falha", que e exatamente o que o criterio autoriza. A linha 21
existe: `grep -n -F "C-013" legacy/brain/REGISTRY.md` devolve 21, 22 e 101, e
`sha256sum legacy/brain/REGISTRY.md` da 6b62cde389b477e9d6bc0cd569b258fadef887d410c8e74287f275d179606003,
identico ao digest que o proprio parecer conferiu sob o nome antigo.

Nesta rodada isso foi neutralizado A MAO, dentro do bundle de `T-045` (nota B de
`bundle/instrucoes.md`, que fixa a equivalencia pelo digest). A mao nao escala: o proximo
montador que nao souber do rename entrega o mesmo alcapao.

## Medição de 2026-08-25 — a fila de oportunidades, que a medição de 20/ago não cobriu

A medicao acima cobriu tarefas, pareceres, entregas e outbox. Ficou de fora a propria fila de
oportunidades — e ela e o maior grupo exposto, alem de ser o unico feito de documento **vivo**,
nao congelado. Medido em 2026-08-25 sobre os `OP-*.md` da raiz de `research/oportunidades/`
(os quatro `agrupamentos/*.md` ficaram fora do corte):

| medicao | valor |
|---|--:|
| universo de oportunidades | 411 (242 `aberta`, 24 `em_tarefa`, 128 `encerrada`, 17 `recusada`) |
| citam `obsidian/` | 90 |
| delas, **vivas** (`aberta` + `em_tarefa`) | **64** (55 + 9) |
| delas, `encerrada` | 26 |

Reproduzivel por, da raiz do projeto:

```
node -e "const fs=require('fs'),d='research/oportunidades',c={};for(const f of fs.readdirSync(d)){if(f.indexOf('OP-')!==0||f.endsWith('.log.md')||!f.endsWith('.md'))continue;const t=fs.readFileSync(d+'/'+f,'utf8');if(!/obsidian[\\/]/.test(t))continue;const l=t.split(/\r?\n/).find(x=>x.startsWith('estado:'))||'estado: ?';const e=l.slice(7).trim();c[e]=(c[e]||0)+1}console.log(JSON.stringify(c))"
```

**As 64 nao sao so prosa.** 48 delas citam caminho de arquivo com extensao, e sao 48 caminhos
distintos. Conferindo cada caminho contra o disco de hoje:

| onde o arquivo citado esta | caminhos |
|---|--:|
| copia viva sob `research/` | **0** |
| so congelado dentro de `bundle/` de alguma tarefa | 42 |
| so em `legacy/` | 5 |
| nao existe nem em `legacy/` | 1 |

Os 5 que so existem em `legacy/`:

- `obsidian/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp`
- `obsidian/labs/unificacao_fine_structure_alpha/validar_acoplamento_alpha_beta.py`
- `obsidian/labs/sato_tate_vertical_cliques/resultados/mapa_estratos_nao_globais_s1_309.txt`
- `obsidian/labs/sato_tate_vertical_cliques/teorias/bloco_quadratico_total_c4_gamma_v1.md`
- `obsidian/labs/inevitabilidade_estrutural_primos_ramsey/validacoes/exp07_beta_model_core_resultado.md`

O unico "nao existe nem em `legacy/`" e artefato de escrita, nao achado:
`obsidian/brain/codigo/.../m2_ec_psiE.cpp`, em `OP-153`, e abreviacao com reticencias.

**Limite do metodo.** A conferencia casa por NOME de arquivo, que e um teste generoso: qualquer
homonimo em `research/` teria contado como cobertura. Mesmo assim o resultado e zero. Ela nao
alcanca arquivo que tenha sido migrado sob outro nome — quem quiser fechar essa lacuna precisa
comparar por digest contra `research/migracao/propriedade.md`.

**E o residuo cresce.** A mesma varredura, mesmo metodo, rodada cerca de uma hora antes no mesmo
dia devolvia 47 `aberta` contra as 55 de agora, com o total de `aberta` parado em 242: oito
oportunidades **ja abertas** ganharam citacao a `obsidian/` no corpo dentro de uma hora. Isto nao
e passivo fechado esperando conserto — o prefixo morto esta sendo reescrito a cada rodada que
registra achado sobre o legado.

**O que isto muda nas duas direcoes do custo abaixo.** A direcao (1), no montador, nao alcanca
este grupo: oportunidade nao e lida de dentro de bundle. A direcao (2), aviso do `validar.js`
sobre documento de estado vivo que cita `obsidian/`, alcanca — e o alvo dela deixa de ser
indefinido e passa a ser 64 arquivos nomeaveis.

**O que isto poe diante do criterio de morte.** A metade do criterio que mataria o achado exige
que os caminhos `obsidian/` aparecam so em prosa historica e nunca num ponto de medicao. Nestas
48, o caminho aparece como **evidencia citada de achado aberto** — o endereco que o proximo
executor abre para conferir se o defeito existe. Nao proponho reescrever o criterio: quem o
reavaliar decide o que este grupo faz com ele.

## Por que vale

O modo de falha nao e ruidoso — e silencioso e **assinado**. Ele nao derruba a tarefa: produz um
negativo que o criterio de morte legitima, com o rotulo "negativo limpo, nao falha", e esse
negativo entra na entrega como resultado. Nenhuma porta do fluxo o pega, porque nao ha nada de
malformado: a tarefa fecha, o preflight passa (`npm run research:preflight`, 2705 documentos,
zero erro, rodado nesta rodada), e a unica pessoa que poderia notar e quem ja sabia do rename.

Sem conserto, o custo e uma conclusao errada por tarefa que caia neste caminho, e o numero de
tarefas expostas e 20 de 21.

## Custo estimado

Baixo, e a forma importa mais que o tamanho. **Nao** e reescrever os documentos congelados:
`AGENTS.md` 2.4 proibe, e `RAIZES_LEGADAS` em `montar-contexto.js` ja aceita os dois prefixos
justamente porque bundles antigos guardam copias sob o caminho velho.

Duas direcoes plausiveis, ambas de uma sessao:

1. **no montador** — `montar-contexto.js` varre as fontes que vao para o bundle procurando
   `obsidian/<algo>` cujo `legacy/<algo>` exista, e emite em `instrucoes.md` a tabela de
   equivalencia com digest, do jeito que a nota B de `T-045` foi escrita a mao. Automatiza
   exatamente o que ja se provou que funciona;
2. **no validador** — `validar.js` avisa (nao reprova) quando documento de estado **vivo** cita
   `obsidian/`. Nao toca documento historico.

A (1) resolve para quem executa dentro de bundle, que e o caso de todo executor. A (2) alcanca
tambem quem le a tarefa fora do bundle.

## Critério de morte

Montar um bundle para `T-071` — a unica tarefa viva com `obsidian/` dentro do proprio
`criterio_de_morte` — com o conserto aplicado, e conferir se `bundle/instrucoes.md` nomeia a
equivalencia `obsidian/X` -> `legacy/X` para os caminhos que aquele criterio cita, com o digest
de cada um.

**O que mata esta oportunidade:** se a varredura mostrar que os caminhos `obsidian/` das 20
tarefas vivas NAO alcancam nenhuma medicao — isto e, se em todas eles aparecem so em prosa
historica e nunca num criterio de morte, num parecer que a tarefa manda reler, ou numa instrucao
de conferencia —, entao o residuo e cosmetico e o achado cai. A contagem de 1 em 21 para o campo
`criterio_de_morte` e literal e nao decide isso sozinha, porque `T-045` mostra que o salto de
um hop (tarefa -> parecer) tambem chega la e nao seria contado por essa metrica.

## Busca de duplicata

Buscado por `obsidian`, `legacy`, `rename` e `425706c` na fila de oportunidades. Duas vizinhas,
e nenhuma e esta:

- **`OP-170`** — "obsidian foi renomeada para legacy fora do rito e nenhuma referencia foi
  atualizada: 700 erros no validador, e o gate que todo agente roda no fim da rodada esta
  quebrado". Mesma causa, consequencia diferente e hoje falsa: **`OP-186`** ja mediu que o
  preflight passa, e eu reconfirmei nesta rodada (2705 documentos, zero erro). O gate NAO esta
  quebrado. O que `OP-170` nao mediu, e e o que sobra de pe depois de `OP-186`, e o efeito sobre
  documento congelado que o fluxo manda RELER — nao sobre o validador;
- **`OP-186`** — o achado de que `OP-170` segue aberta sem que ninguem reavaliasse a medicao que
  a sustenta. Esta oportunidade e o complemento dela pelo outro lado: `OP-186` mostra que a
  medicao de `OP-170` caducou; esta mostra qual dano do rename **nao** caducou.

Nao proponho encerrar `OP-170` — nao e deste papel, e quem a reavaliar decide se `OP-186` e
esta a substituem.

## Decisão

**Aceita e executada em 2026-08-28.** O montador passou a resolver as três raízes históricas
por caminho relativo equivalente, mantendo o endereço pedido dentro do bundle e usando o
SHA-256 do manifesto como âncora. Além das fontes diretas, ele varre tarefa, instruções, papel,
manifesto e fontes incorporadas e grava em `bundle/instrucoes.md` cada equivalência efetiva com
seu digest. `montar-contexto.js assemble` sobre uma cópia temporária de `T-071` produziu 36
fontes e registrou as equivalências de `obsidian/brain/REGISTRY.md` e
`obsidian/labs/sato_tate_vertical_cliques/teorias/auditoria_promocao_s512_c3_k5_v1.md` para
`fontes-legadas/`, ambas com SHA-256. A regressão `OP-233` cobre também caminho citado apenas no
corpo da tarefa, não só linha do manifesto.
