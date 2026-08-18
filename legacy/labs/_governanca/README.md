# ⚖️ Governança dos labs — o que é global e o que é de cada lab

Esta pasta contém as regras que valem para **todos** os labs que operam em loop
autônomo. Ela não é um lab: é a camada normativa acima deles.

Criada em 2026-07-26, quando as regras nasceram dentro de um lab só
(`mertens_oscilacao_segunda_ordem`) e ficou claro que constituição, protocolo e
orçamento não são propriedade de um experimento — são do laboratório inteiro.

## Hierarquia de normas

```
1. AGENTS.md (raiz do projeto)      ← governa TUDO. 44 seções. Precede o resto.
2. obsidian/labs/README.md          ← diretriz mestra dos labs
3. _governanca/constituicao.md      ← regras invioláveis do loop (só o dono edita)
4. _governanca/protocolo.md         ← como o loop opera
5. _governanca/orcamento.md         ← limites de ritmo e computação (só o dono edita)
6. <lab>/pesquisa/*.md              ← estado e conteúdo científico de cada lab
```

Conflito entre níveis: **o de cima vence, sempre**. Um lab não pode afrouxar a
constituição; a constituição não pode contrariar o `AGENTS.md`.

## O que é GLOBAL (mora aqui)

| arquivo | por quê |
|---|---|
| `constituicao.md` | separação de poderes, pré-registro, veredito mecânico, padrões de confirmação, guarda numérica, literatura, escalada. Nada disso é específico de um experimento |
| `protocolo.md` | o ciclo, os papéis, a coordenação diretor↔executor, o ciclo ocioso |
| `orcamento.md` | pisos de rigor (réplicas, seeds) e limite computacional. **Teto de ciclos e proporção exploração:confirmação foram REMOVIDOS** (26/jul e 30/jul) — o loop é limitado por conclusão, não por ritmo |
| `LABS-INSCRITOS.md` | quais labs participam do loop, com prefixo e orçamento |
| `TEMPLATE-lab/` | esqueleto para inscrever um lab novo |
| `DIRECOES-TRANSVERSAIS.md` | ideias de método/ferramenta que atravessam labs — para não se perderem se um lab for arquivado |
| `ferramentas/veredito.js` | motor mecânico do veredito (Artigo 2.2), compartilhado pelos labs sem script próprio |

## O que é DE CADA LAB (mora em `<lab>/pesquisa/`)

`estado.md` (checkpoint + tarefa delegada), `diario.md`, `hipoteses.md`,
`avancos.md`, `direcoes.md`, `propostas/`, `lab/` (briefings, notas, scratch),
`dados/`, `relatorios/`, `vereditos/` — e `<lab>/codigo/` para os scripts.

Regra: **conteúdo científico e estado são do lab; regra de conduta é global.**

## Numeração de propostas — leia antes de criar qualquer proposta

O `brain` já usa `P-NNN` para as propostas dele (`obsidian/brain/propostas/`,
`propostas_arquivadas/`), e esses números **já colidiram**: existem
`P-003_investigacao_ecdlp_orbita` e `P-004_motor_v58_estado_atual` no brain, e
um lab criou `P-003` e `P-004` com significados totalmente diferentes. Procurar
"P-004" no repositório hoje devolve dois objetos sem relação.

**Regra a partir de 2026-07-26:** toda proposta de lab usa o prefixo do lab,
registrado em `LABS-INSCRITOS.md`:

```
<PREFIXO>-P-NNN     ex.: MER-P-005, STV-P-001
```

`P-NNN` sem prefixo fica reservado ao brain (§41 do AGENTS.md). Propostas
antigas **não são renumeradas** — `AGENTS.md` §43 manda clarificar documento
datado com nota, não reescrever. A tabela de equivalência fica no `fila.md` de
cada lab.

## Como inscrever um lab no loop

1. Escolha um prefixo de 2–4 letras livre e registre-o em `LABS-INSCRITOS.md`.
2. Copie `TEMPLATE-lab/pesquisa/` para `<seu_lab>/pesquisa/`.
3. Preencha `hipoteses.md` e `estado.md`; deixe a seção "## Tarefa delegada" vazia.
4. Pronto — os schedulers `lab-mertens-diretor` e `lab-mertens-executor` varrem
   `LABS-INSCRITOS.md` e passam a atender o lab novo sem mudança de prompt.

**Inscrição é opt-in, de propósito.** Um lab com fluxo próprio já maduro — como
`sato_tate_vertical_cliques`, que tem seu `SCHEDULER_PESQUISA.md` de 453 linhas
com estados e filas próprios — não deve ser forçado ao modelo de tarefa deste
loop de um dia para o outro. Ele pode ser migrado quando você quiser; até lá,
convive sem conflito.

## Limites que nenhum agente pode contornar

- `constituicao.md` e `orcamento.md`: **só o dono edita.** Protegidos em
  `.claude/settings.json` (`deny` e `ask`).
- Nenhum agente reinterpreta, atenua ou recorta um veredito.
- Nenhum agente promove nada ao `brain/` sem Proposta + aprovação explícita no
  chat (`AGENTS.md` §41).
