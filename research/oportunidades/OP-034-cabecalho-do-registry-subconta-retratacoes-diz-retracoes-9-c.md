---
id: OP-034
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: encerrada
origem: T-033
criado_em: 2026-08-14
atualizado_em: 2026-08-14
---

# OP-034 — Cabecalho do REGISTRY subconta retratacoes: diz Retracoes 9 contra 13 listadas na secao 3 e nota de rodape do mesmo arquivo que diz 13

## Oportunidade

O cabecalho do REGISTRY (linha 2) declara Retracoes: 9 enquanto a secao 3 do mesmo arquivo lista 13 (R-01..R-13) e a nota de rodape dela diz Retratacoes registradas: 13.

## Por que vale

O cabecalho e a primeira coisa que se le no SSoT do projeto, e ele subconta as retratacoes em 4. Tambem declara Ultima atualizacao: 30/mai/2026 enquanto a tabela de claims tem entradas de 20/jul (C-108): esta desatualizado em ao menos 51 dias. Quem le so o topo sai com numero errado sobre a propria taxa de retratacao do projeto, que e a metrica de honestidade mais citada nele.

## Custo estimado

Trivial em execucao (uma linha), do dono em autoridade: REGISTRY.md vive em obsidian/.

## Critério de morte

Recontar as linhas R-NN da secao 3 do REGISTRY. Se o resultado for 9, o cabecalho esta certo e esta oportunidade morre.

## Busca de duplicata

Buscado por Retracoes, por Retratacoes registradas e por Ultima atualizacao nas 47 fontes do bundle de T-033 e na fila OP-001..OP-030. Nenhuma oportunidade aberta trata do cabecalho do REGISTRY.

## Decisão

**Consertada em 2026-08-14, com escopo ampliado por decisão do dono.**

O cabeçalho tinha três campos errados ou vagos, não um. Como o preço da correção é a
recertificação das 84 entidades — o mesmo para uma linha ou para três campos —, o dono
escolheu corrigir os três de uma vez:

| campo | antes | agora | fonte da medição |
|---|---|---|---|
| Retrações | 9 | **13** | seção 3 lista `R-01..R-13`, e o rodapé (linha 234) do próprio arquivo já dizia 13 |
| Claims | 77+ | **79** | contagem das linhas `C-NNN` da tabela |
| Última atualização | 30/mai/2026 | **20/jul/2026** | `git log -1` do próprio arquivo |
| Frentes | 9 ativas | *inalterado* | 9 cabeçalhos `### F-NN` — **estava certo** |

O arquivo se contradizia sozinho: o rodapé dava razão à seção 3 contra o cabeçalho.

**A decisão de fundo, que destravou esta e as outras três de REGISTRY.** O `hash_legado`
certifica o arquivo INTEIRO, e 84 entidades declaram o REGISTRY como origem — 83 em fase
`preparada`, onde divergência é erro. Mudar uma vírgula derrubava as 84. O dono decidiu
**manter a granularidade do arquivo e regravar a cada edição**, em vez de trocar o hash
para a linha transcrita. `research/ferramentas/recertificar.js` é o que torna isso barato:
regrava célula a célula, na linha exata, só das entidades cujo digest divergiu, e registra
no histórico de `propriedade.md`. As 84 foram recertificadas nesta correção.
