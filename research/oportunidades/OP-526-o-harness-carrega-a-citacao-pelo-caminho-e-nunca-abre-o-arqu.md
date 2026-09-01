---
id: OP-526
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: T-126 (proposta 4, encaminhada pelo revisor-critico)
criado_em: 2026-08-31
atualizado_em: 2026-09-01
---

# OP-526 — o harness carrega a citacao pelo caminho e nunca abre o arquivo: caso.json com citacao para linha errada ou arquivo inexistente produz plan_found igual

## Oportunidade

O motor exige evidência **não-vazia** e propaga a referência `citation:<arquivo>#L..-L..` pelo
caminho da solução (`motor.py:207-211`, `ProponenteCorpus.evidence_refs`), mas nunca abre o
arquivo e nunca confere que as linhas citadas dizem o que o método afirma. Um `caso.json` com
citação para a linha errada, ou para arquivo que não existe, produz `plan_found` idêntico.

Frase falseável: **a única propriedade da `citation:` que o motor mede é ela ser não-vazia e não
começar com `conjectural:`** — este segundo teste é o que alimenta `toca_conjectural`
(`motor.py:341`), e é o único juízo que o motor emite sobre uma referência.

## Por que vale

Já existem duas cautelas escritas sobre o mesmo instrumento, ambas em
`research/schemas/execucao.schema.md`, seção "Vocabulários fechados": `plan_found` sozinho
engana, e `blocking_frontier` vazio não é "achei o que falta". **Esta é a terceira e não está
escrita em lugar nenhum.** `T-126` a declarou dentro da seção `Limitações` de um dossiê só
(`research/evidencias/brain/C-074/evidencia.md`); registrá-la aqui tira o limite de dentro de um
documento e põe onde quem for usar o harness de novo enxerga.

O que se perde ao não fazer: a próxima tarefa que usar o harness sobre um claim redescobre isto
sozinha, ou — pior — não redescobre e cita a `citation:` como se ela tivesse sido verificada.

**Nota de quem encaminhou, e ela amplia a proposta em vez de repeti-la:** `RC-T-126` mediu que o
limite é maior do que o descrito aqui. Não é só a citação que não é conferida — o **efeito** do
método também não é, e é o efeito, não a citação, que fecha o destino. Trocando a forma fechada
de `C-074` por uma inventada e falsa, o motor devolve `plan_found` idêntico. Está registrado em
[[research/oportunidades/OP-528-o-veredito-do-harness-e-invariante-a-verdade-do-efeito-decla.md]], que é esta mesma família um degrau mais fundo. Quem for consertar deve ler as duas
juntas.

## Custo estimado

**Baixo para o registro.** Acrescentar a terceira cautela ao lado das duas que já estão em
`execucao.schema.md`: uma passagem.

O conserto de fundo é outra conversa e não é o que esta oportunidade pede. Abrir o arquivo e
casar as linhas contra o texto do efeito é barato de escrever e caro de acertar: exigiria decidir
o que conta como "a linha sustenta a afirmação", que é julgamento, não parsing. Um meio-termo
barato e honesto existe — **conferir que o arquivo existe e que o intervalo de linhas é válido**,
o que já pegaria citação para arquivo inexistente sem prometer que confere conteúdo.

## Critério de morte

Não se aplica: é registro.

O que **falsearia o registro**: encontrar em `motor.py`, ou na versão congelada em
`versoes/v001-9d1da09bef44/`, algum caminho que abra o arquivo citado. Buscado em `motor.py`
(403 linhas): as únicas leituras de disco são o manifesto de proveniência, o JSON de entrada e os
temporários do auditor em subprocesso. Nenhuma toca o caminho dentro de uma `citation:`.

## Busca de duplicata

Buscado por `harness`, `citation`, `motor.py` e `plan_found` nas oportunidades abertas. Nenhuma
anterior trata do harness. [[research/oportunidades/OP-528-o-veredito-do-harness-e-invariante-a-verdade-do-efeito-decla.md]] foi criada na mesma rodada e é a irmã mais funda desta —
declarada acima em vez de fundida, porque as duas pedem consertos diferentes: esta pede a terceira
cautela escrita, aquela pede que a frase de `T-126` sobre "conteúdo do `plan_found`" seja
corrigida no dossiê canônico.

## Decisão

**Encerrada em 2026-09-01.** Resolvida de verdade: acrescentei a terceira cautela a
`research/schemas/execucao.schema.md`, secao `Vocabulários fechados` / `status`, ao lado das
duas ja escritas ("`plan_found` sozinho engana" e "`blocking_frontier` vazio nao e achei o que
falta") — dizendo que `citation:` nao e conferida (nem arquivo, nem linha, nem conteudo) e
linkando com `OP-528` para o degrau mais fundo (o efeito declarado tambem nao e conferido), como
a propria oportunidade recomenda. Historico registrado em `research/schemas/execucao.schema.md`.
`RC-T-126` (parecer bloqueante contra `T-126`, mesma origem) foi lido: ele **encaminha** esta
oportunidade e reforca o achado ("o limite e maior do que a proposta descreve") — nao contradiz
o conserto, so pede a extensao que `OP-528` cobre separadamente.
