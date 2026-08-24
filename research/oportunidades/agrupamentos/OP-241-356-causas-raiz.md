---
id: AUD-OP-241-356-CAUSAS-RAIZ
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# OP-241–356 — agrupamento por causas-raiz

Auditoria operacional do intervalo `OP-241` a `OP-356`, feita no papel `planejador`. O
documento agrupa fila; nao pesquisa, nao julga merito cientifico e nao promove entidade.

## Universo e resultado

O comando abaixo encontrou **112 oportunidades abertas** no inicio da auditoria:

```powershell
$open = @()
Get-ChildItem research/oportunidades -File |
  Where-Object { $_.Name -notmatch '\.log\.md$' } |
  ForEach-Object {
    if ($_.Name -match '^OP-(\d+)-') {
      $n = [int]$Matches[1]
      if ($n -ge 241 -and $n -le 356 -and
          (Get-Content -Raw $_.FullName) -match '(?m)^estado:\s*aberta\s*$') {
        $open += $n
      }
    }
  }
$open.Count
```

Decisoes desta rodada:

- **9 recusadas por duplicata**: `OP-285`, `OP-294`, `OP-295`, `OP-316`, `OP-318`,
  `OP-322`, `OP-323`, `OP-324`, `OP-335`;
- **6 encerradas por artefato ou absorcao**: `OP-262`, `OP-265`, `OP-279`, `OP-282`,
  `OP-283`, `OP-352`;
- **97 permanecem** no intervalo. Agrupamento nao e decisao de aceitar e nao cria tarefa.

## Grupos por causa-raiz

Cada oportunidade aparece uma vez, no grupo primario. O grupo nomeia o menor conserto
sistemico compartilhado; nao afirma que todos os sintomas sejam duplicatas.

| causa-raiz | oportunidades | leitura operacional |
|---|---|---|
| maquina de estados, segregacao e despacho | `241, 242, 244, 268, 269, 280, 295, 302, 312, 316, 322, 323, 327, 338, 354, 356` | selecao oferece ordem que a transicao recusa, ou guarda ator apenas num degrau |
| contrato de parecer, revisao e historico | `243, 245, 248, 272, 286, 307, 335, 353` | norma, template, identidade e persistencia do parecer divergem |
| bundle, outbox, contexto e caminhos | `249, 251, 262, 279, 281, 299, 336, 344` | fonte ou saida exigida nao cabe, nao e vigente ou aponta a raiz errada |
| formulacao de criterio e instrumento | `250, 254, 255, 258, 276, 282, 292, 293, 300, 301, 311, 313, 319, 330, 337, 342, 347, 349, 350, 351` | criterio e insatisfazivel, satisfazivel pelo motivo errado, ambiguo ou abaixo da resolucao |
| propostas, oportunidades, idempotencia e duplicacao | `261, 267, 285, 291, 294, 324, 348` | comando nao registra decisao anterior, resolve raiz errada ou duplica trabalho |
| precedencia e fonte externa de C-093 | `253, 257, 263, 264, 265, 266, 270, 271, 273, 274, 275, 278` | busca, profundidade, citabilidade ou atribuicao nao sustentam o alcance declarado |
| Paley, orbitas e gate de tautologia | `246, 247, 252, 256, 283, 284, 346, 352, 355` | grafia, controle ou interface do gate mede objeto diferente do declarado |
| modelo nulo e assinaturas de T-076/T-077 | `259, 260` | rotulo estrutural injetivo ou constante contamina a leitura do nulo |
| curvas elipticas: proveniencia, codigo e quantizacao | `287, 288, 289, 290, 296, 297, 298, 304, 309, 310, 314, 318, 325, 326, 329, 331, 332, 339, 340, 341, 345` | produtor, escala, retorno de falha, grade ou precisao publicada nao se alinham |
| registros e ligacoes do legado | `303, 305, 306, 308, 321, 333, 334` | contagem, citacao, hospedagem ou dossie diverge da superficie que o referencia |
| metricas de processo e cobertura | `277, 343` | gate cobre faixa menor ou metrica conta edicao como pesquisa |

## Duplicatas decididas

| entrada decidida | canonica | evidencia da identidade |
|---|---|---|
| `OP-285` | `OP-261` | mesmo `propor.js confirmar`, `cwd`, arvore fantasma e `T-001` colidente |
| `OP-294` | `OP-053` + `OP-136` | o proprio corpo demonstra que uma cobre `R-10` e a outra a retratacao sem registro |
| `OP-295` | `OP-232` | o proprio corpo declara mesma causa-raiz e subordinacao; muda apenas o modo de dano |
| `OP-316` | `OP-312` | mesma faixa `devolvida`, mesmo ator ausente e mesma recusa em `T-083` |
| `OP-322` | `OP-312` | o deadlock e a expansao do mesmo defeito de ordem entre guarda e excecao |
| `OP-323` | `OP-302` | mesma sequencia de eventos de `T-083` e mesma ausencia de `executando` na guarda |
| `OP-318` | `OP-198` | `OP-324` confere mesmo arquivo, linhas, valor de teto e criterio de morte |
| `OP-324` | `OP-198` | metarregistro sem trabalho residual depois de recusada `OP-318` |
| `OP-335` | `OP-245` | segundo parecer do mesmo alvo cunha o mesmo `id: RC-<alvo>` duplicado |

Pelo protocolo de oportunidades, duplicata ainda `aberta` segue a aresta
`aberta -> recusada`, sempre com motivo; nao se usa `encerrada` para esconder recusa.

## Absorcoes e artefatos resolventes

| oportunidade | artefato resolvente | conferencia |
|---|---|---|
| `OP-262` | `research/ferramentas/projetar.js` + `lib/legado.js` | `node research/ferramentas/projetar.js --help` terminou em `[PROJECAO] PASSOU` |
| `OP-265` | `T-079`, `PREC-C093-item7-xylouris-2007.md` | evento terminal `T-079/000010`: 46/46 fontes e PDF nas Exclusoes |
| `OP-279` | normas vivas e `montar-contexto.js` atuais | `rg` nao encontra mais os roteamentos mortos; sobra compatibilidade historica declarada |
| `OP-282` | `RES-T-064` secoes 4.1, 4.2 e 5 | mutante equivalente medido em 9.913.500 pares; controle util usa duas propriedades |
| `OP-283` | `RES-T-064` secoes 4.2 e 7.1 | denominador corrigido para 60.300 e as 20 contagens reproduzem |
| `OP-352` | `OP-246`, `RES-T-095` e `RC-T-095` | evidencia 0/39 contra 39/39 incorporada na oportunidade canonica |

## Comandos da auditoria

```powershell
Get-Content -Raw research/governanca/papeis/planejador.md
Get-Content -Raw research/governanca/protocolos/oportunidades.md
Get-Content -Raw research/schemas/oportunidade.schema.md
node research/ferramentas/tarefas.js list --root research/tarefas
rg -n "OP-(241|242|...|356)" research/tarefas -g "!**/bundle/**"
rg -n "obsidian/" research/governanca/papeis/montador-contexto.md `
  research/governanca/papeis/curador.md research/governanca/papeis/diretor.md `
  research/governanca/papeis/planejador.md research/governanca/PAPEIS.md `
  research/governanca/DESPERTAR.md research/governanca/DEC-004-autonomia-total.md `
  research/ferramentas/montar-contexto.js
node research/ferramentas/projetar.js --help
rg -n "0/39|39/39|linha 169" research/tarefas/T-095/outbox/resultado.md research/revisoes
```

Os comandos sustentam fatos do repositorio. As classificacoes de causa-raiz sao decisoes de
triagem do planejador e nao substituem a leitura de cada oportunidade antes de executar um
conserto.
