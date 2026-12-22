---
id: DEC-002
tipo_documento: governanca.decisao
estado_documental: ativo
autoria: Guilherme Farias Lima
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# DEC-002 — regra dos `talvez` e destino do ROADMAP

Fase 0 do [[research/migracao/PLANO-BRAIN.md]]. O dono instruiu executar o plano; isto
registra as decisões que o plano propunha, mais uma terceira que a medição da fase 0
tornou possível.

## 1. O ROADMAP é histórico, não fila viva

As 51 OPs de `obsidian/brain/ROADMAP.md` **não migram como documento**. A camada nova já tem
fila de oportunidades com schema, IDs alocados sob lock e projeção regenerável; migrar a
tabela criaria duas filas — o dual-write que a arquitetura proíbe.

O que ainda estiver aberto e valer, o dono re-registra pelo protocolo novo, com tipo e
critério de morte. As demais ficam onde estão, como registro datado.

## 2. `objetivos` e `fronteiras` são projeção — não migram

**54 arquivos** (46 + 8), todos marcados `talvez` no inventário. A hesitação dos
classificadores tinha causa: esses documentos **descrevem o estado dos claims** em vez de
afirmar algo próprio. `F-09` lista quais claims estão confirmados; `O-06` diz que a rota
primorial foi encerrada.

Na arquitetura nova isso é projeção regenerável, e projeção não migra — se reconstrói a
partir da fonte.

**Consequência operacional:** depois que a espinha estiver em `research/`, gerar
`research/projecoes/fronteiras.md` e `.../objetivos.md` a partir dos claims. Divergência
entre a projeção gerada e o documento legado é **achado**, não erro de conversão — e vale
investigar, porque significa que o documento de navegação afirmava algo que os claims não
sustentam.

## 3. `shared/teorias/legado/` não migra — o projeto já decidiu isso

**17 arquivos.** Esta decisão **não é nova**: `obsidian/brain/shared/teorias/organizacao_teorias_v2.md`
já declarou que a raiz de `teorias/` ficaria com os documentos canônicos e que o material
bruto iria para `legado/`, marcado *"consultável, não recomendado para continuação"*.

O inventário mediu o que aconteceu na prática: **13 dos 17 são duplicatas byte-idênticas**
(módulo CRLF) de arquivos que já estão na raiz — resíduo não higienizado da própria
reorganização, não conteúdo distinto.

Honrar uma decisão que o projeto já tomou não é tomar uma decisão nova. Os 4 arquivos
restantes de `legado/` que **não** são duplicata seguem a mesma regra, pelo mesmo motivo
declarado na v2 — mas ficam nomeados aqui para que uma revisão futura possa reabri-los sem
ter de redescobrir quais são.

### 3.1 Uma exceção, achada ao executar — e ela não é violação da regra

`shared/teorias/legado/fundamentos/base_de_tudo_harmonica_primos.md` **foi migrado**, em
2026-08-11, com a linhagem `SHD`.

A regra do §3 cobre os **17 arquivos marcados `talvez`**. Este foi classificado **`sim`**
pelo inventário, logo nunca esteve no escopo dela. Ao encontrá-lo na execução, verifiquei
antes de decidir:

- **não é duplicata**: o digest não bate com nenhum arquivo da raiz de `teorias/`;
- **306 linhas de conteúdo único**, que se autodeclaram *"Documento fundamental"* e nomeiam
  o script que o sustenta.

Nenhuma das duas razões que fundamentam o §3 — material bruto superseded, e 13 duplicatas —
se aplica a ele. Migrar foi o certo, e registrar a exceção aqui evita que a regra pareça ter
sido furada em silêncio.

## 4. O que estas três regras resolvem, e o que deixam

| | arquivos |
|---|--:|
| `talvez` no brain antes desta decisão | **128** |
| resolvidos por §2 (projeção) | −54 |
| resolvidos por §3 (superseded pela v2) | −17 |
| **`talvez` restantes** | **57** |

Os 57 continuam sem regra, e **não invento uma**. Estão concentrados assim:

| onde | n | natureza da dúvida |
|---|--:|---|
| `shared/algoritmos` + `shared/teorias` (raiz) | 19 | teoria e algoritmo sem declaração de status; a maioria não declara rigor |
| `concluidas/*` | 12 | rascunho intermediário × documento final da mesma pasta |
| `pesquisas/*` | 11 | satélite × documento principal da frente |
| `propostas_arquivadas/*` | 10 | enactada × abandonada sem nota de decisão |
| avulsos (`README`, `TIMELINE`, `PESQUISA`, `prompt_inicial`, `estrategia_financiamento`) | 5 | navegação ou material não científico |

**A dúvida dos 10 em `propostas_arquivadas` tem forma conhecida:** o inventário já apurou
que nenhuma delas tem nota de rejeição explícita — o padrão é enação ou abandono silencioso.
Para as enactadas, o conteúdo já vive no claim correspondente, então migrar o documento
duplicaria. Para as abandonadas, falta o motivo. Decidir isso exige saber qual é qual, e
essa apuração é do dono.

## 5. Limite desta decisão

Não decide destino de claim, não retrata nem promove nada, e não altera o inventário —
o registro do que os classificadores marcaram como `talvez` permanece como está, porque é
o dado que sustenta esta decisão. O que muda é o **destino** dos arquivos, não a
classificação registrada.
