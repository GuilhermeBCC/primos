# Estado do loop — informacao_crivo_gaps

Atualizado em: 2026-08-04 (correcao de governanca — execucao suspensa pelo Artigo 7.6)
Prefixo de proposta: `ICG` (registrado em `_governanca/LABS-INSCRITOS.md`)
Fase atual: **BLOQUEADA** — `P-017` exige decisao do usuario pelo Artigo 7.6
Briefing ativo: `B-006-objeto-sobreviventes-residual-buchstab.md`
Proposta ativa: nenhuma

Governanca: este lab e regido por `obsidian/labs/_governanca/constituicao.md`,
`protocolo.md` e `orcamento.md`. Nao ha copia local dessas regras — se voce
procurou por elas aqui, olhe em `_governanca/`.

Proxima acao: aguardar decisao explicita do usuario sobre `P-017`. Somente depois
o diretor pode revalidar o escopo de `T-006`; o executor nao deve iniciar a tarefa
enquanto o bloqueio estiver ativo. O lab nao altera `brain/`.

Justificativa da ordem: `E1` foi concluida em `N-001` e encontrou precedente
parcial forte. `B-002` testou o baseline de hazard e refutou uma vantagem
primo-especifica de Buchstab. Antes de gastar novo ciclo, o diretor deve decidir
se a singular series truncada acima de `y` realmente muda o instrumento ou se
apenas repete Hardy--Littlewood/LOS em outra notacao. Ausencia de fonte exata
continua nao sendo evidencia de originalidade.

## Contadores

- ciclos concluidos: 5
- ciclos sem ganho consecutivos: 0   (gatilho do Artigo 7.4 = 5)
- exploracoes desde a ultima confirmacao: 5   (contador informativo; proporcao removida em 26/jul)
- confirmacoes concluidas: 0
- ciclos nao-ociosos gastos nesta semana: 5   (sem teto — `LABS-INSCRITOS.md`, 30/jul)

## Tarefa delegada

- id: T-006
- tipo: exploracao
- referencia: B-006
- instrucoes: processar `B-006-objeto-sobreviventes-residual-buchstab.md`; usar
  somente artefatos já contaminados; entregar
  `pesquisa/lab/notas/N-006-objeto-sobreviventes-residual-buchstab.md`
- status: bloqueada
- bloqueio: Artigo 7.6 — `brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/` aguarda decisao explicita do usuario
- resultado: nao iniciada; nao contar como tentativa nem como ciclo executado

## Pendencias de escalada ao usuario

Uma, e ela **bloqueia** o ciclo deste lab conforme o Artigo 7.6:

- `brain/propostas/P-017_retratacao_preprint_coordenadas_primoriais/` aguarda
  aprovacao explicita do dono no chat (`AGENTS.md` §41). E a retratacao parcial do
  preprint que deu origem a este lab. Nenhum agente enacta `R-14` no `REGISTRY`
  sem essa aprovacao; nenhum agente precisa espera-la para trabalhar em `E1`–`E5`,
  porque o objeto deste lab e a metade **experimental**, que nao esta em
  retratacao.
