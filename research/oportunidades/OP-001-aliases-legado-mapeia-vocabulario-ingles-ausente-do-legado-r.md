---
id: OP-001
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
estado: encerrada
origem: auditoria de arquitetura, 05/ago
criado_em: 2026-08-10
atualizado_em: 2026-08-11
---

# OP-001 — aliases-legado mapeia vocabulario ingles ausente do legado real

## Oportunidade

`research/taxonomia/aliases-legado.md` converte 37 termos ingleses (`direction_note`,
`claim_record`, `verdict`, `run_record`, `context_bundle`, `adversarial_review`, …) para
valores canônicos, mas **nenhum desses termos existe no legado deste projeto**.

## Por que vale

Medido em 10/ago: os 8 termos mais centrais da tabela foram buscados nos **1266 arquivos
`.md`** de `obsidian/` e retornaram **0 ocorrências cada**. O legado real é português —
`hipoteses.md`, `avancos.md`, `estado.md`, `diario.md`, `direcoes.md`, `LOG_PESQUISA.md`,
`vereditos/`, `notas/`, `briefings/`, `propostas/`.

O arquivo se declara norma de conversão para leitura histórica. Como está, ele converte um
vocabulário de outro desenho e **não cobre um único artefato real**. Quem tentar migrar por
ele conclui que não há correspondência a fazer — o oposto da verdade.

## Custo estimado

Baixo, e depende de uma decisão que não é técnica: se o legado for descontinuado sem
migração de conteúdo, o conserto é **remover o arquivo** e registrar a remoção. Se algum
conteúdo de `obsidian/` for migrado, é preciso levantar os termos reais em português e
reescrever a tabela — horas de leitura, não de computação.

## Busca de duplicata

Buscado em `research/` por `aliases`, `equivalencias` e `MAPEAMENTO-LEGADO`. Encontrado
`research/migracao/equivalencias.md`, que remete a este arquivo como fonte das conversões
lexicais seguras, e uma referência a `research/migracao/MAPEAMENTO-LEGADO.md` em
`PROTOCOLO-DE-CONVIVENCIA.md` §5 — **arquivo que não existe**. Nenhuma oportunidade
anterior sobre o tema: esta fila começa aqui.

## Evidência nova — 05/ago

O mapa que faltava foi levantado a partir do corpus real e gravado em
[[research/migracao/MAPEAMENTO-LEGADO.md]] (`em_revisao`, cobre 682 dos 1266 arquivos).
Ele **não substitui** esta oportunidade: decide-se ainda o que fazer com
`aliases-legado.md`, que continua mapeando vocabulário inexistente.

O levantamento mediu algo que reforça a urgência. Números do inventário **fechado** (1218
documentos lidos, 220 termos): **o termo legado não determina o tipo canônico em 54 % do
corpus**; só 393 arquivos (32 %) convertem pelo rótulo. `resultado`, o termo mais comum, tem
200 ocorrências e **38 %** de concordância — cobre simultaneamente saída de execução,
análise e validação contra critério.

*(Os números citados antes — 61 %, 163 de 682 — eram do inventário parcial e foram
substituídos ao fechar o corpus. A conclusão não mudou.)*

## Decisão

**Resolvida em 2026-08-11**, por instrução do dono.

`research/taxonomia/aliases-legado.md` passou a `estado_documental: substituido`, com aviso
no topo dizendo que a tabela não deve ser usada para converter nada.
[[research/migracao/MAPEAMENTO-LEGADO.md]] declara `substitui` apontando para ela.

**Não foi apagada**, deliberadamente: ela é o registro do que se supôs sobre o legado antes
de medi-lo. Apagar esconderia a suposição em vez de corrigi-la — e a suposição custou uma
referência normativa pendurada desde 04/ago.
