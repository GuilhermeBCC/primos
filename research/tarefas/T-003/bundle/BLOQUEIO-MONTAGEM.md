---
id: T-003-bloqueio-montagem-01
tipo_documento: avaliacao.auditoria
estado_documental: ativo
autoria: agente-2 (montador-contexto)
criado_em: 2026-08-12
atualizado_em: 2026-08-12
tarefa_id: T-003
papel: montador-contexto
---

# T-003 — montagem bloqueada, mesmo conflito de OP-017

`OP-017` ("`preparar-linhagem.js` escreve fora de outbox, e nenhum papel do fluxo tem
autoridade para rodá-lo") já nomeia `T-003` explicitamente entre as seis tarefas afetadas
("`OP-017` também vale para `T-003`..`T-007`") e segue `aberta`, sem `Decisão` registrada.
Por `DESPERTAR.md` §5.5, não repito a análise inteira — confirmo que nada mudou e cito o
mesmo achado, com a verificação específica desta linhagem.

## 1. O que verifiquei nesta rodada, específico de `informacao_crivo_gaps`

**Ferramenta (papel §5, conflito de autoridade).** Reli
`research/ferramentas/preparar-linhagem.js` linha a linha: `destDir` continua
`research/linhagens/<prefixo>/` sob `PROJECT_ROOT` (linha 168), `registrarPropriedade`
continua `fs.writeFileSync` direto em `research/migracao/propriedade.md` (linhas 142-154),
sem qualquer flag `--destino`/`--outbox`. `main` só filtra `migrar === "sim"` (linha 172) —
os 2 `talvez` desta tarefa nem chegariam a ser processados pela ferramenta como está.
Idêntico ao estado descrito em `OP-017`; nenhuma mudança desde 2026-08-12.

**Resolução de propriedade (papel §1).** Busquei `informacao_crivo_gaps` e `ICG` em
`research/migracao/propriedade.md`: nenhuma entrada. Os 11 documentos classificados em
`research/migracao/inventario-bruto/labs-mertens-crivo.jsonl` (1 `nao`, 8 `sim`, 2 `talvez`)
permanecem `legado`, autoritativos em `obsidian/`. Sem dual-write: livres para preparar
quando a autoridade de escrita existir.

**Portão de precedência (papel §2).** IDs citados pelos 8 `sim` + 2 `talvez`: `C-050`,
`C-051`, `C-109` (✅ confirmados em `obsidian/brain/REGISTRY.md`) e `R-04`, `R-05`, `R-06`,
`R-07`, `R-08` (retratações confirmadas em `obsidian/brain/REGISTRY.md` e
`obsidian/brain/.research/RETRACTIONS.md`). Nada tratado como inédito pelas próprias notas —
`N-001` já é, ela mesma, uma auditoria de precedência sobre `B-001` (que ficou `nao`, fora
do lote a preparar). `LT-001/002/009/010/017` são referências de literatura citadas dentro
dos pré-registros, não claims do projeto — não constam em `REGISTRY.md`/`RETRACTIONS.md` por
não serem desse tipo.

**Medição do corpus.** 8 `sim` = 52.551 bytes; 2 `talvez` = 16.159 bytes; total 68.710 bytes
— casa com o objetivo da tarefa ("8 marcados migrar=sim e 2 marcados talvez") e fica bem
abaixo do limite de 1.000.000 bytes. Tamanho não é o que bloqueia aqui.

**Prefixo.** O próprio corpus já antecipa `ICG` (`B-006`: "reserva faixas limpas para
eventual proposta ICG-P-001"); nenhum uso prévio de `ICG` em `research/`. Não fica registrado
em lugar nenhum porque a montagem não chegou a rodar a ferramenta — fica anotado aqui para
quem destravar `OP-017` não precisar redescobrir.

## 2. Por que isso bloqueia, não só "seria bom resolver"

Mesmo com propriedade livre, precedência conferida e corpus pequeno, a `Ferramenta` que a
tarefa manda executar escreve fora de qualquer `outbox/` possível — `agente-cientifico` §10
proíbe isso sem exceção, e `montar-contexto.js#validateOutboxWrite` não admite manifesto que
redirecione essa escrita. Montar o bundle como se houvesse um executor capaz de rodar a
ferramenta como descrita produziria instrução que o próprio papel do executor recusa cumprir
— o desperdício de rodada que `DESPERTAR.md` §5.5 existe para evitar.

## 3. Estado em que este ator deixa a tarefa

Nenhum `manifesto.md`/`contexto.md`/`prova-contexto.md`/`instrucoes.md`/`papel.md` foi
criado — a tarefa **não** avança para `contexto_pronto`. Transição
`contexto_pendente → montando_contexto → bloqueada`, citando `OP-017` (já nomeava `T-003`;
nenhuma oportunidade nova registrada, para não duplicar).

Nenhuma escrita em `obsidian/`. Nenhum claim promovido. Nenhuma outra tarefa tocada nesta
rodada.
