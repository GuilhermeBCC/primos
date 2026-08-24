---
id: AUD-OP-001-120-CAUSAS-RAIZ
tipo_documento: avaliacao.auditoria
estado_documental: final
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# Auditoria de causas-raiz — OP-001 a OP-120

## Escopo e limite

Auditoria de planejamento, em modo somente leitura, das oportunidades com ID entre
`OP-001` e `OP-120` cujo front matter declarava `estado: aberta` em 2026-08-24. O trabalho
agrupa itens por causa-raiz e procura duas classes de redução segura da fila:

1. duplicata semântica, com uma OP canônica que cubra integralmente o mesmo objeto;
2. item já absorvido ou resolvido por tarefa ou artefato terminal.

Esta auditoria não julga mérito científico, não decide estado de lab, não promove claim e
não altera nenhuma OP individual.

## População medida

O comando PowerShell abaixo leu os documentos-fonte, excluiu companheiros `.log.md`, limitou
o ID ao intervalo e contou `estado: aberta` por `tipo`:

```powershell
$c=0;$d=@{};Get-ChildItem research/oportunidades -File -Filter 'OP-*.md' |
  Where-Object {$_.Name -notmatch '\.log\.md$'} |
  ForEach-Object {
    if ($_.BaseName -match '^OP-(\d+)-' -and [int]$matches[1] -le 120) {
      $x=Get-Content -Raw $_.FullName
      if ($x -match '(?m)^estado:\s*aberta\s*$') {
        $c++
        $null=$x -match '(?m)^tipo:\s*(\S+)'
        $k=$matches[1]
        $d[$k]=1+($d[$k]??0)
      }
    }
  }
"abertas=$c"
$d.GetEnumerator() | Sort-Object Name
```

Saída exata:

```text
abertas=40
defeito=24
pesquisa=9
registro=7
```

## Grupos por causa-raiz

Os oito grupos abaixo particionam as 40 oportunidades abertas; cada ID aparece uma vez.
Agrupar não declara equivalência semântica entre os itens do grupo.

| # | causa-raiz | OPs | quantidade | leitura de planejamento |
|--:|---|---|--:|---|
| 1 | curadoria, topologia e estado de labs | `OP-058`, `OP-059`, `OP-062`, `OP-063`, `OP-064`, `OP-065`, `OP-066` | 7 | decisões sobre sobreposição, objeto próprio e encerramento; cada OP nomeia lab ou par de labs distinto |
| 2 | cobertura e fidelidade da migração | `OP-061`, `OP-073`, `OP-082`, `OP-094`, `OP-102`, `OP-109` | 6 | falso negativo, cobertura restrita a `.md`, transcrição/classificação divergente, elisão de ID e produtor ausente |
| 3 | gates negativos incompletos por lista de termos, grafias ou testes | `OP-074`, `OP-076`, `OP-093` | 3 | negativo produzido sem cobrir o universo necessário; as instâncias e as camadas afetadas são distintas |
| 4 | integridade da montagem de contexto | `OP-098`, `OP-101`, `OP-103`, `OP-104`, `OP-113`, `OP-117`, `OP-120` | 7 | ingestão de encoding, ordem do build, contabilidade do teto, mutabilidade entre plan/build, grafo de imports e citação verbatim |
| 5 | workflow, roteamento, metadados e fechamento | `OP-100`, `OP-108`, `OP-110`, `OP-112`, `OP-114` | 5 | parecer não reavaliado, ator ausente, conserto não aplicado, corrida de agendas e classe operacional fixa |
| 6 | contradição ou resíduo documental legado | `OP-020`, `OP-097` | 2 | afirmações incompatíveis ou explicação ausente dentro do registro/entrega |
| 7 | poder e semântica de controles e amostras | `OP-116`, `OP-118` | 2 | gate sobre suporte parcial e controle sem poder contra os candidatos realizados |
| 8 | pesquisa nova | `OP-060`, `OP-086`, `OP-087`, `OP-088`, `OP-089`, `OP-106`, `OP-107`, `OP-115` | 8 | perguntas sobre o objeto de estudo; ficam fora da priorização de saneamento não científico |

Total: `7 + 6 + 3 + 7 + 5 + 2 + 2 + 8 = 40`.

## Busca de duplicatas semânticas

Foram procuradas menções dos IDs fora do próprio documento e relações declaradas com termos
de duplicação, absorção e resolução:

```powershell
rg -l --glob '!research/oportunidades/**' --glob '!research/projecoes/**' \
  --glob '!research/CONTEXT.md' --glob '!legacy/**' --fixed-strings OP-NNN research

rg -n --glob 'OP-*.md' --glob '!OP-*.log.md' \
  '(duplicat|absorv|resolv|encerra|mesma forma|mesma causa|supersed|subsum|reproduz)' \
  research/oportunidades
```

Leitura dos resultados:

- `OP-074`, `OP-093` e `OP-147` são declaradas como mesma família e instâncias distintas;
  `OP-147` registra expressamente que não é duplicata;
- `OP-076` e `OP-286` medem a mesma forma de defeito em linhagens e camadas distintas;
- `OP-108` e `OP-139` são origem e correção de alcance/custo, não duas formulações do mesmo
  item;
- `OP-114` e `OP-212` alcançam ferramentas distintas, `planejar.js` e `propor.js`;
- `OP-118`, `OP-132` e `OP-149` compartilham a forma de controle sem poder, mas medem objetos
  distintos.

Conclusão desta busca: **zero duplicatas semânticas comprováveis** entre as 40 abertas do
intervalo. A causa-raiz comum justifica consolidação visual, mas não sustenta recusa ou
encerramento de uma OP em favor de outra.

## Busca de absorção ou resolução terminal

Os vínculos com tarefas, eventos, entregas e pareceres foram procurados por:

```powershell
rg -n --glob 'research/tarefas/T-*/tarefa.md' \
  --glob 'research/tarefas/T-*/eventos/*.md' 'OP-(020|058|059|060|061|062|063|064|065|066|073|074|076|082|086|087|088|089|093|094|097|098|100|101|102|103|104|106|107|108|109|110|112|113|114|115|116|117|118|120)' \
  research/tarefas
```

Os dois candidatos mais próximos de absorção não satisfazem o schema de encerramento:

- `T-053/eventos/000004-tarefa-transicao.md` diz que `OP-117` ficou fechada **para aquela
  montagem**. O critério da OP pede varredura estrutural dos imports dos bundles; inclusão
  local do módulo não resolve a forma geral;
- `T-095` executou a perna reimplementável de `OP-107`, mas o evento `000013` e a entrega
  final registram que a execução não valida a OP sob o critério predefinido; o lema externo
  e seus artefatos continuam ausentes.

Controles adicionais contra fechamento prematuro:

- `T-052/outbox/resultado.md`, linhas 401–403, remete explicitamente `OP-106` ao diretor;
- `T-053/outbox/resultado.md`, linhas 142–149, mantém `OP-116` válida para a família de
  estratos;
- os cinco `lab.md` afetados por `OP-062`–`OP-066` permanecem abertos ou suspensos, sem o ato
  de encerramento proposto;
- `revisao-critica.js criar` continua sem gravar o ator medido por `OP-108`, conforme
  recorrências registradas em pareceres posteriores;
- `research/ferramentas/planejar.js:264` e `research/ferramentas/propor.js:138` continuam
  carimbando `classe: "pesquisa"`, forma medida por `OP-114` e pela instância posterior;
- `T-034/outbox/resultado.md` ainda contém a dicotomia contestada por `OP-110`;
- `OP-020` permanece composta por resíduos não fechados: a tabela de `C-013` e a prosa de
  retratação ainda divergem, e a origem de `R-01`, `R-02`, `R-05` e `R-06` não foi decidida.

Conclusão desta busca: **zero itens integralmente absorvidos ou resolvidos por artefato
terminal** entre as 40 abertas do intervalo.

## Conclusão operacional

Esta auditoria altera **zero estados**. Em particular:

- zero OPs podem ser recusadas como duplicata com a evidência atual;
- zero OPs podem ser encerradas apontando artefato que as resolveu integralmente;
- as oito oportunidades de pesquisa nova permanecem identificadas, mas fora da prioridade
  de saneamento solicitada;
- as outras 32 ficam agrupadas por causa-raiz para planejamento de consertos sistêmicos.

Fechar qualquer uma das 40 apenas para reduzir a contagem produziria um estado sem o motivo
ou artefato exigido pelo protocolo de oportunidades.
