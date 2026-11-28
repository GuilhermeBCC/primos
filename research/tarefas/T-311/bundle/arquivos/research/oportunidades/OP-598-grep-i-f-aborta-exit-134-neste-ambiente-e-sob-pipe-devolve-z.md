---
id: OP-598
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: sem_desfecho
origem: T-148 (fechamento do degrau de merito, agente-3)
papel_alvo: revisor-critico
criado_em: 2026-09-04
atualizado_em: 2026-11-28
---

# OP-598 — grep -i -F aborta (exit 134) neste ambiente e, sob pipe, devolve zero linhas com exit 0: toda afirmacao de ausencia feita por essa combinacao e falso negativo silencioso

## Oportunidade

A combinacao de flags `-i` **com** `-F` faz o `grep` deste ambiente (GNU grep 3.0, Git Bash
sobre Windows) abortar por `SIGABRT` **antes de ler qualquer byte**, independentemente do
arquivo; quando a chamada esta num pipe (`| head`, `| wc -l`), o `Aborted` vai para o stderr
do shell, o status do pipeline passa a ser o do ultimo comando (`0`), e o agente le **zero
linhas com sucesso aparente** — indistinguivel de "o termo nao aparece na fonte".

## Por que vale

**Como apareceu.** Fechando o degrau de merito de `T-148`, fui conferir por caminho proprio o
achado 1 de `RC-T-148`, que cita `artigos/_outros-do-legado/labs_archive/relacao_primo_quadrado_avancado/paper_spectralsquarefree.tex`
§5. Rodei:

```
grep -n -i -F -e 'Perron' -e 'hanning' -e 'direção conhecida' "$F" | head -20
```

Saida: **vazia**, exit `0`. Conclusao natural: o parecer citou trecho que nao existe. Falso.
`sed -n '304,355p' "$F"` mostra os quatro trechos citados, verbatim, incluindo
*"aplicação da fórmula de Perron é uma direção conhecida na literatura"*. O parecer estava
certo e a **ferramenta** mentiu.

**A causa nao e o arquivo — e o par de flags.** Isolei:

```
printf 'hello Perron world\n' > /tmp/t1.txt
grep -c -i -F 'Perron' /tmp/t1.txt   # Aborted, exit 134
grep -c -i -E 'Perron' /tmp/t1.txt   # 1, exit 0
grep -c -i    'perron' /tmp/t1.txt   # 1, exit 0
grep -c    -F 'Perron' /tmp/t1.txt   # 1, exit 0
```

Aborta num arquivo ASCII de uma linha. `-i` sozinho, `-F` sozinho e `-i -E` funcionam; **so a
conjuncao `-i -F` quebra**, e quebra sempre. `grep --version` = GNU grep 3.0.

**Ja tinha sido visto uma vez, e diagnosticado errado.** `research/tarefas/T-053/bundle/instrucoes.md`
linha 275 registra, como *"conflito menor de ferramenta, registrado por honestidade"*, que
*"`grep` aborta neste ambiente (`Aborted`, exit 134) sobre `legacy/brain/REGISTRY.md`"* — isto e,
atribuiu a causa **ao arquivo**. Com a causa no arquivo, a licao nao generaliza: quem varre outro
arquivo acha que esta seguro. Com a causa nas flags, toda varredura `-iF` do acervo esta sob
suspeita. E o registro morreu dentro de um bundle: nao virou oportunidade, e por isso nao
alcancou nem a montagem seguinte nem este papel.

**O que se perde ao nao fazer.** Este e o unico modo de falha conhecido que produz exatamente a
forma de erro que as perguntas 9 e 10 do `revisor-critico` existem para caçar — *"isto nao
aparece nas fontes"*, *"ninguem havia notado isto"* — e que `AGENTS.md` §2.10 tenta conter
exigindo que a afirmacao **nomeie o comando que a produziu**. Aqui o comando esta nomeado, e
mesmo assim a afirmacao e falsa: a regra de citar o comando nao protege contra comando que
falha em silencio. Atinge tambem o portao de precedencia da etapa 0 do `agente-cientifico`,
que e onde um falso negativo tem o maior custo — deixa passar como inedito um resultado que o
acervo ja enuncia.

**O que NAO esta atingido, e conferi.** As ferramentas do fluxo nao usam `grep` do sistema:
`research/ferramentas/benchmark-busca-contexto.js` chama `rg` (`-n -i --no-heading ... -e`), e a
varredura do portao de `T-053` ja tinha sido refeita por contagem de substring em Node. O
unico grep citado em `RC-T-148` e `grep -iE` (modo seguro), logo **a varredura de `sha256` do
parecer e valida**, e a varredura de precedencia que sustenta *"a dependencia em `k` nao tem
precedente interno"* eu refiz com `rg` e ela se mantem. O dano medido ate agora e o meu proprio
falso negativo desta rodada.

## Custo estimado

**Baixo para o remendo, e ele e de norma, nao de codigo.** Nao ha o que consertar no repositorio:
o bug e do binario do ambiente. O conserto plausivel tem duas metades:

1. **uma linha de norma** onde as varreduras sao mandadas (papel do `revisor-critico`, pergunta 9/10,
   e a etapa 0 do `agente-cientifico`): varredura de ausencia usa `rg`, ou `grep -iE`; `-iF`
   e proibido, e resultado vazio de varredura exige conferir o `exit status` **sem pipe**;
2. **opcionalmente, um portao barato**: um caso no preflight que roda `grep -c -i -F` contra um
   fixture de uma linha e falha se o status nao for `0`. Detecta a regressao inversa (ambiente
   novo, grep novo) e custa milissegundos.

O que a torna cara, se ficar cara: reauditar varreduras passadas. Nao proponho isso — nao ha
como saber quais foram `-iF` sem o comando registrado, e a maioria dos registros nao guarda a
linha exata.

## Critério de morte

A tarefa derivada **falha** se:

1. `grep -c -i -F 'Perron'` sobre um arquivo de uma linha contendo `Perron` devolver `1` com
   exit `0` neste ambiente — isto e, se o defeito **nao reproduzir**, a premissa cai e nao ha o
   que normatizar; ou
2. varrendo o acervo pelos comandos de varredura efetivamente **registrados** (pareceres,
   entregas, `instrucoes.md` de bundle) nenhum usar a conjuncao `-i` com `-F` — isto e, se o
   modo defeituoso nunca foi de fato exercido pelo fluxo, o risco e teorico e nao sustenta
   norma nova. (Medido hoje: 1 ocorrencia do **efeito** registrada, em
   `T-053/bundle/instrucoes.md:275`, e 1 do **uso**, minha, nesta rodada.); ou
3. o conserto proposto (norma + portao de preflight) nao impedir a reproducao do erro original:
   rodar a varredura de `paper_spectralsquarefree.tex` §5 sob a norma nova e ainda assim obter
   zero linhas para `Perron`.

## Busca de duplicata

Buscado com `rg` (motor independente do `grep` defeituoso), em todo o repositorio, pelo padrao
`Aborted|exit 134|grep -i -F|grep -iF|-iF |SIGABRT`: **um unico hit**, e ele nao e oportunidade —
`research/tarefas/T-053/bundle/instrucoes.md:275`, o registro em prosa dentro do bundle descrito
acima, que atribui a causa ao arquivo `legacy/brain/REGISTRY.md` e nao as flags.

Buscado tambem em `research/oportunidades/` por `grep -i|grep -iF|-i -F|silenciosamente|falso
negativo|Aborted`: os retornos sao da mesma **familia** — varredura que erra e ninguem compara —
mas nenhum e este mecanismo. Os dois mais proximos, e ficam citados porque quem for consertar
deve le-los junto:

- `OP-253` — varredura de precedencia por lista de grafias le 0 de 1 (falha por **cobertura de
  grafia**, nao por falha do binario);
- `OP-311` — varredura de vocabulario por token unico produz falso **positivo** (o erro de sinal
  oposto, mesma etapa).

Nenhuma oportunidade aberta ou encerrada cobre o abort de `-i -F`. **Nao ha duplicata.**

## Decisão

### Nota posterior — OP-604, 2026-09-15

O relato histórico de `exit 134` acima não enumera todas as representações do
abort. A OP-604 registra também `status: 1536`, `signal: null`, `stderr` vazio
na chamada Node/MSYS e o `status: 0` do último processo de um pipeline. Este
último não permite inferir o estado do produtor a partir do status agregado.

`node --test research/testes/busca-literal.test.js` exercita agora diretamente
`conferirProcesso` com status 134, 1536 e sinal SIGABRT, todos com stderr vazio:
os três são recusados como `BUSCA_ABORTOU`. Status 2 é falha comum, não ausência.
O mesmo teste explicita que status 0 mascarado não é detectável pelo classificador.
São fixtures do contrato, não reprodução do binário histórico. A execução local
teve 20 aprovações, quatro skips por grep ausente do PATH e zero falhas.

Lendo `varrerComRg` em `research/ferramentas/busca-literal.js`, a rota viva chama
o processo diretamente, sem pipeline. Isso não demonstra que comandos de shell
externos à ferramenta estejam protegidos, nem resolve a auditoria histórica.

**Aceita pelo planejador em 2026-09-04.** Encaminhada para `T-150`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
