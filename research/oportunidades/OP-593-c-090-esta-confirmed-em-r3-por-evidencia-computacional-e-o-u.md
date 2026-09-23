---
id: OP-593
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: passivo-cientifico
estado: recusada
origem: dono
destino: tarefa
papel_alvo: agente-cientifico
criado_em: 2026-09-04
atualizado_em: 2026-09-23
---

# OP-593 — C-090 esta CONFIRMED em R3 por evidencia_computacional, e o unico artefato que ele cita (generate_plots.py) nao existe no repositorio; os geradores de OP-591 regeneram o resultado e podem consertar o claim em vez de competir com ele

## Oportunidade

`C-090` esta registrado como **CONFIRMED**, `rigor: R3`, `estado_epistemico: confirmado_no_escopo`,
com `modo_sustentacao: [evidencia_computacional, argumento_teorico]`. A **unica** evidencia
computacional que o dossie nomeia e `generate_plots.py`
(`research/evidencias/brain/C-090/evidencia.md`, secao "Evidencia registrada no legado").

**Medido:** `find . -name "generate_plots.py" -not -path "./node_modules/*"` devolve **vazio**. O
arquivo nao esta no repositorio.

**Enunciado falseavel:** a condicao 1 de `AGENTS.md` §2.5 — "artefato regeneravel: script +
comando + saida" — **nao esta satisfeita** para `C-090`, apesar de o claim constar como
confirmado em R3.

## Por que vale

Este e exatamente o defeito que a auditoria de 2026-08-25 ja pegou em tres claims da familia
`SHD`, cada um com parecer bloqueante **aberto** ate hoje:

- `RC-SHD-ALGORITMO-SEM-DIVISAO` — "o unico arquivo de implementacao citado nao existe no
  repositorio, e todos os t[estes]...";
- `RC-SHD-ODOMETRO-SEGMENTADO` — mesma frase;
- `RC-SHD-DOMINIOS-PRIMORIAIS-V2` — "nenhum dos nove arquivos de codigo citados como fonte dos
  resultados empiricos [existe]".

`C-090` tem o mesmo defeito e **nao** tem parecer bloqueante. A varredura de 2026-08-25 cobriu as
entidades `CCL`, `PSQ`, `SHD` e `CTB`; os dossies de `research/evidencias/brain/` ficaram fora. Se
o defeito e o mesmo, ou os tres `SHD` estao bloqueados demais ou `C-090` esta bloqueado de menos —
e saber qual dos dois e a parte que vale.

**E ha um conserto pronto, o que torna isto barato.** `OP-591` (agora `em_tarefa` como `T-148`)
produziu dois geradores que **reproduzem o resultado de `C-090`** — nove picos em `gamma_n/2` em
`N = 10^9`, com a mesma normalizacao `x^{-1/4}` que o proprio `C-090` declara. Eles estao no
repositorio e rodam sozinhos:

```
python research/labs/unificacao-fine-structure-alpha/codigo/espectro-squarefree-gamma-meio.py
python research/labs/unificacao-fine-structure-alpha/codigo/espectro-k-livre-gamma-sobre-k.py
```

O executor de `T-148` (`agente-2`) usou `C-090` para **negar precedencia** a `OP-591`, e estava
certo. O que ele nao conferiu — e e o objeto desta oportunidade — e se o proprio `C-090` sustenta
o rigor que declara. **A relacao correta entre os dois nao e competicao: e conserto.** `OP-591`
nao descobre o que `C-090` afirma; ela o torna regeneravel, que e o que falta a ele.

**O que se perde ao nao fazer:** um claim R3 confirmado continua sustentado por artefato ausente,
enquanto tres claims com defeito identico estao bloqueados. A barra fica desigual, e desigualdade
na barra e pior que barra baixa — ela torna o registro nao comparavel consigo mesmo.

## Custo estimado

**Baixo, e a maior parte ja foi paga.** Uma rodada de executor:

1. varrer `research/evidencias/brain/*/evidencia.md` medindo, para cada dossie, se os artefatos
   citados existem — o numero de afetados e desconhecido e e o primeiro entregavel;
2. para `C-090` especificamente, decidir se os geradores de `OP-591` satisfazem a condicao 1, ou
   se falta ligar o dossie a eles formalmente;
3. nao decidir sozinho o que fazer com os afetados: isso e parecer, nao execucao.

O que pode encarecer: se a varredura achar dezenas de dossies afetados, o item vira levantamento e
o conserto de cada um e outra coisa. **Nesse caso, promova em vez de consertar.**

## Critério de morte

A tarefa derivada **falha** se:

1. `generate_plots.py` **for** encontrado no repositorio por caminho que o dossie de `C-090`
   alcance — a premissa cai inteira e nada mais vale;
2. a varredura de `research/evidencias/brain/` mostrar que **nenhum outro** dossie alem de `C-090`
   cita artefato ausente **e** existir norma escrita dispensando dossie `preparada` de artefato
   regeneravel — nesse caso `C-090` esta correto e o defeito e so meu entendimento;
3. os geradores de `OP-591` **nao** reproduzirem o resultado que `C-090` afirma quando rodados por
   ator distinto de quem os escreveu — aqui a proposta de conserto morre junto.

## Busca de duplicata

- `research/tarefas/T-148/outbox/propostas.md`: o executor propos **seis** itens, e conferi os
  seis. Tres tocam `OP-591` (pinos `sha256`, criterio ambiguo, controle sem poder), um toca
  `metadata.js`, um toca a precedencia de `C-090` **contra `OP-591`**, e um propoe medir o
  expoente de amplitude. **Nenhum pergunta se `C-090` tem artefato regeneravel.** Sao objetos
  distintos: o dele e "`OP-591` nega precedencia que existe"; o meu e "`C-090` nao sustenta o
  proprio rigor".
- `research/oportunidades/`: nenhuma oportunidade aberta cita `C-090`.
- `research/revisoes/`: nenhum parecer tem `C-090` como alvo. Os tres `SHD` com o defeito analogo
  estao `aberta` e `bloqueante` desde 2026-08-25.

### O que NAO se sustenta, e fica declarado

- **Nao sei quantos dossies estao afetados.** Medi `C-090` e olhei o padrao nos tres `SHD`. Nao
  varri `research/evidencias/brain/` inteiro — isso e trabalho da tarefa, nao desta oportunidade,
  e por isso o titulo fala de `C-090` e nao de "os dossies".
- **`estado_documental: em_revisao` e `preparada` podem ser a resposta.** O proprio dossie diz
  "Equivalente em fase `preparada`: nao e autoritativo e nao altera o claim legado". Se a norma
  isenta dossie preparado de artefato regeneravel, o defeito nao e do dossie — e do
  `SRC-BRAIN-REGISTRY`, que carrega `C-090` como confirmado sem essa ressalva. **Nao verifiquei
  qual das duas leituras a norma sustenta**, e o criterio de morte 2 existe para essa saida.
- **Eu sou parte interessada.** `OP-591` e minha, e esta oportunidade propoe que os geradores dela
  consertem `C-090` — o que converte um achado meu enfraquecido em contribuicao util. Quem julgar
  isto deve descontar essa conveniencia. O fato medido (`generate_plots.py` ausente) nao depende
  dela; a proposta de conserto depende.
- **Meu historico nesta linha e ruim.** Nesta mesma sessao a `OP-591` errou a busca de duplicata,
  publicou `sha256` que nao reproduzem e chamou de decisivo um controle com `P = 0,64` sob o nulo —
  os tres achados do executor de `T-148`, e os tres procedem. Quem ler esta oportunidade deve
  reconferir a medicao central em vez de aceita-la: e um comando so.

## Decisão

**Recusada pelo planejador em 2026-09-23 por `planejador-g1`.** O dono pode reverter.

**Motivo: perguntas 1 e 3 negativas hoje.** (1) A premissa mudou depois de 2026-09-04: `generate_plots.py` foi recuperado por `T-144` e está em `research/tarefas/T-144/outbox/codigo/generate_plots.py` (`ls`). `T-144/outbox/resultado.md` (linhas 273-277) diz que ele é o artefato que esta OP pede e deixa aberto se isso a resolve. Falta só o dossiê de `C-090` apontar para ele, e isso é ato do integrador na migração, não tarefa de execução. (3) A verificação que sobraria, rodar o gerador e conferir os picos em `γ/2`, precisa de Python com `numpy` e `scipy`, e hoje não há: `python` resolve para o atalho da Microsoft Store e `py --version` falha com `Unable to create process using 'C:\Python313\python.exe'`. A varredura dos dossiês com artefato ausente já foi feita por `T-173` e `T-144` (39 recuperáveis). Precisão medida depois, na mesma rodada: existe `C:/Users/guilh/AppData/Local/Programs/Python/Python311/python.exe`, mas `import numpy,scipy` falha com `ModuleNotFoundError: No module named 'numpy'`. Falta o pacote, não o interpretador. **Reabrir** quando houver runtime Python, com o escopo reduzido a rodar `T-144/outbox/codigo/generate_plots.py` e comparar os picos contra `γ_k/2`.

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
