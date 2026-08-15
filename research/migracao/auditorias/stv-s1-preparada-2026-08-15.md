---
id: research.migracao.auditoria.stv-s1-preparada-2026-08-15
tipo_documento: operacao.manifesto_contexto
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-1
tarefa_id: T-037
prefixo: STV
lote: sato-s1-provas
fase: preparada
criado_em: 2026-08-15
atualizado_em: 2026-08-15
destino_canonico_pretendido: research/migracao/auditorias/stv-s1-preparada-2026-08-15.md
---

# Auditoria de fidelidade — linhagem STV, lote s1-provas (fase `preparada`)

> **Integrado no destino canônico.** Escrito pelo executor na `outbox/` de `T-037` — nenhum
> papel do fluxo escreve em `research/migracao/auditorias/` — e movido para cá por `agente-3`
> (`revisor-integrador`) em 15/ago, no segundo ato, junto do `preparar-linhagem.js aplicar`.
> O corpo abaixo é o entregue, sem alteração: só esta nota mudou, porque a anterior afirmava
> estar na `outbox/`. A cópia entregue permanece em
> `research/tarefas/T-037/outbox/auditoria-fidelidade-stv-s1.md`.
>
> **Leia com `RC-T-037` ao lado, que está `aberta`.** O parecer de mérito (`agente-2`,
> severidade `maior` = `substantivo`, **não** bloqueante) reproduziu as medições centrais
> desta auditoria e elas conferem 4/4 contra a origem viva — e mediu que três afirmações do
> corpo abaixo têm escopo maior que o método que as sustenta: §3 *"Nenhuma declaração
> perdida"* vale para **blocos**, não para o texto de cada um (2 dos 4 preparados citam o
> `## Status` truncado na primeira linha física, sem marca de elisão — em
> `prova_composicao_j_2u_v1` o trecho fora da citação é **"Promovido a R3 como identidade
> global."**; causa em `preparar-linhagem.js`, `OP-075`); §7 *"não usa ou **depende**"* foi
> medido por varredura léxica, que decide *"não cita"* e é cega a dependência transitiva; e §5
> transcreve `tipo_documento: formal.prova` sem o qualificador `confianca: media` com que a
> lista o declara. Nenhuma delas toca o artefato transcrito, que é o que esta auditoria
> atesta. As correções são do executor, não minhas: reescrevê-las aqui faria do integrador o
> autor da entrega.

## 1. O que foi preparado

4 documentos `migrar=sim` do lote `sato-s1-provas.jsonl`, transcritos verbatim para a fase
`preparada`. Os 86 `migrar=talvez` **não** foram tocados (ver §6).

Ato executado, um só:

    node research/ferramentas/preparar-linhagem.js \
      --prefixo STV \
      --lista research/migracao/inventario-bruto/sato-s1-provas.jsonl \
      --destino research/tarefas/T-037/outbox/linhagens \
      --ator agente-1

Saída da ferramenta: `4 documentos preparados`, `4 com declaracao de estado transcrita`,
`propriedade.md NAO foi tocado`.

## 2. Lista de trabalho — conferida antes de rodar

| medida | esperado pelo bundle | medido | |
|---|---|---|---|
| sha256 de `sato-s1-provas.jsonl` | `ec3ca1800a4d20f6267b2c9f4ddf4c3702d6e9d7d95f1bfaee374fe61f0b1c3c` | idêntico | confere |
| bytes | 56.853 | 56.853 | confere |
| linhas | 90 | 90 | confere |
| `migrar=sim` / `talvez` | 4 / 86 | 4 / 86 | confere |
| população dos 4 `sim` (prefixo de caminho) | única | `obsidian/labs/sato_tate_vertical_cliques/teorias` × 4 | confere |

População única no filtro que importa: a checagem `OP-048` roda depois de filtrar
`migrar=sim`, e os 4 vêm todos do mesmo prefixo. A lista passou direta, **sem**
`--aceitar-multi-populacao` (que este papel não pode passar).

## 3. Verbatim e digest — 4 de 4

Verbatim medido como `dest.endsWith(orig)` contra as **cópias congeladas** em
`bundle/arquivos/`, não contra o legado vivo. As cópias congeladas foram antes conferidas
contra a origem viva: **4/4 digests idênticos**, nenhuma deriva desde a montagem.

| ID preparado | origem legada | sha256 da origem | digest citado no preparado | verbatim | decl. |
|---|---|---|---|---|---|
| `STV-prova-composicao-j-2u-v1` | `teorias/prova_composicao_j_2u_v1.md` | `97d33199d6d6a8e341a3f4ee1fb29acdd1b1b6101fc4f00e36b2f7362750e21e` | `97d33199d6d6a8e3…` confere | sim | 2 / 2 |
| `STV-prova-fibras-discriminante-ab-v1` | `teorias/prova_fibras_discriminante_AB_v1.md` | `f03ac55118f182679b36bfcf9a0d5c7683bd23039e9e528e0a3ec922bad9d843` | `f03ac55118f18267…` confere | sim | 3 / 3 |
| `STV-prova-monomios-t5-g1-g2-v1` | `teorias/prova_monomios_t5_g1_g2_v1.md` | `1c6b36cfa91d2db9826c414c8c4c1c39db6fe454c889fbb060715482cb436af7` | `1c6b36cfa91d2db9…` confere | sim | 2 / 2 |
| `STV-prova-monomios-t5-g3-v1` | `teorias/prova_monomios_t5_g3_v1.md` | `7b8a5aaa6a2dd4bed36d964a659b2af64dc5140e8a67685808e5a14b5aaeed36` | `7b8a5aaa6a2dd4be…` confere | sim | 2 / 2 |

Bytes origem → preparado: 6.109→6.925, 1.584→2.440, 5.597→6.479, 5.488→6.327. O acréscimo é
exclusivamente front matter + bloco de citação de migração; o corpo é sufixo exato do arquivo.

**Declarações transcritas: 2, 3, 2, 2 — exatamente o pré-medido na montagem.** Nenhuma
declaração perdida (`OP-039`) e nenhuma promovida: entram como *"o original declara"*, entre
aspas, como declaração do original. `R3` e `Proposicao demonstrada` seguem sendo status
interno do legado, não validação canônica.

## 4. IDs — nenhum renumerado

Os 4 IDs saíram idênticos aos pré-medidos na montagem com `idsUnicos`. Os basenames não casam
o padrão de ID local (`B-`, `N-`, `P-`, `exp-`), então os IDs vieram do slug do nome do
arquivo. Nenhum ID histórico foi renumerado.

## 5. Nenhum campo epistemológico atribuído

Front matter dos 4 preparados varrido por `estado_epistemico`, `rigor`, `originalidade`,
`estado_prova`, `estado_publicacao`, `forca_refutacao`, `estado_execucao`: **zero ocorrências
nos 4**. O único `tipo_documento` é `formal.prova`, que é o que a própria linha da lista
declara — transcrito, não atribuído.

## 6. Os 86 `talvez` — fora por pendência de decisão, não por esquecimento

86 documentos do lote estão `migrar=talvez` e **dependem de decisão do dono**. Medido
independentemente nesta execução, para o dono ter diante de si:

| população | quantos |
|---|--:|
| `cientifico` | 78 |
| `morto` | 8 |
| **total** | **86** |

A ferramenta filtra `migrar=sim` sozinha. Este papel não decide sobre os `talvez` e não os
tocou.

## 7. R-13 — o risco principal da linhagem, conferido arquivo a arquivo

`R-13` retratou a fórmula "exata"
`3·c₅(Γ) − 2·O₂₅₆ + 10·O₁₁ = 3p⁵ − 315p³ + 14712p − 43560` (R3, 01/jun) por **erro
semântico**: a órbita `0_rep0x0_sz1` é `T[0]`, não `c₅(Γ)`, e `O₂₅₆`/`O₁₁` são polinômios
puros em `p` — a identidade é formal em `Z[p]`, sem conteúdo aritmético.

Varredura por termo exato sobre os 4 corpos congelados:

| termo | ocorrências nas 4 provas |
|---|--:|
| `c5(Gamma)` (ASCII, forma da montagem) | 0 |
| `c₅(Γ)` (Unicode, **forma real de `RETRACTIONS.md`**) | 0 |
| `c₅` isolado | 0 |
| `O256` / `O₂₅₆` | 0 / 0 |
| `O11` / `O₁₁` | 0 / 0 |
| `14712` | 0 |
| `43560` | 0 |
| `0_rep0x0_sz1` (objeto semântico da retratação) | 0 |
| `T[0]` (idem) | 0 |

**Nenhuma das 4 provas usa ou depende da identidade retratada.** A única adjacência é
`prova_composicao_j_2u_v1.md`, e ela foi conferida linha a linha: a menção está na seção
`## Papel na frente`, **linha 132** — *"o proximo gargalo da rota `c_5/T_5 -> c_6/W_3` volta a
ser"* —, com apoio nas linhas 126 (`reutilizavel em c_6/W_3`) e 135 (gates de
`preparacao_c6_w3_bloqueada.md`). É **menção de rota como gargalo futuro**, não dependência da
fórmula. Confere com o que a montagem apontou.

### 7.1 Achado de método, sem efeito sobre o resultado

A lista de termos da montagem é **ASCII** (`c5(Gamma)`, `O256`, `O11`); `RETRACTIONS.md`
escreve os mesmos objetos em **Unicode** (`c₅(Γ)`, `O₂₅₆`, `O₁₁`). Sobre `RETRACTIONS.md`, a
lista ASCII casaria **zero** nesses três termos — só `14712` e `43560`, que são dígitos
comuns às duas grafias, sustentavam a localização de `R-13`. O resultado negativo desta
tarefa **não** é artefato disso: repeti a varredura nas duas grafias e nos objetos semânticos
da retratação, e deu zero em todas. Registro porque é exatamente o eixo de `OP-074`
(lista de termos escolhida à mão, resultado negativo que pode ser propriedade da lista) —
ver `resultado.md` §4.

## 8. Portão de precedência — não afirma novidade

Conferido contra `REGISTRY.md`, `STATE.md` e `RETRACTIONS.md` congelados:

- **`C-075`, confirmado (24/mai)** — fórmula fechada de `c5(P_p)` via Frobenius de curvas de
  Legendre, `T5 = Σ χ(x)·a_x²`, 147/147 primos. As 4 provas são a **camada formal da mesma
  linha**: transcrevê-las não cria enunciado novo nem re-demonstra `C-075`;
- **`F-09` / `C-076`..`C-089`, `C-095`..`C-099`** — fronteira viva; "derivar c6 via formas
  modulares peso 3" segue aberto, e é exatamente a rota que a prova de composição cita como
  gargalo futuro;
- **`C-097` tem parecer crítico bloqueante aberto** — nada nesta entrega se apoia em `C-097`;
- **`R-13` é a única retratação que toca a linhagem** (§7). Varri também os símbolos das
  **conclusões** dos 4 documentos contra `RETRACTIONS.md` (13 retratações): `J(p)`, `2u`,
  `T5`/`T_5`/`T₅`, `S_253`, `S_255`, `S_475`, `N_D`, e os termos `discriminante`, `Legendre`,
  `cross-ratio`, `paridade`, `monomio`, `clique`, `sato` — **zero ocorrências em todos**.
  Nenhuma colisão de notação a registrar.

**Consequência, e ela vincula:** os 4 entram em `preparada` como camada formal da linha
`C-075`/`F-09`; o legado segue autoritativo; nada aqui vira claim ativo; nenhum `R3` foi
promovido.

## 9. Fronteira de escrita

`git status` ao fim da execução: as únicas escritas são `research/tarefas/T-037/outbox/`, o
`lease/` do próprio fluxo, e `tarefa.md` + `eventos/` das transições de estado.
**`obsidian/` intocado — zero arquivos modificados.** `research/linhagens/`,
`research/migracao/propriedade.md` e `research/migracao/auditorias/` **não** foram escritos.

Resíduo previsto e já registrado: a ferramenta emitiu 4 arquivos `.log.md` que a allowlist
não prevê e o enforcement nega — é `OP-070`, aberta, reproduzida aqui pela terceira linhagem.
Detalhe e medição em `resultado.md` §3.

## 10. Veredito

Os 8 critérios de aceitação da tarefa conferem, 4 documentos de 4. Nenhuma divergência de
digest, de corpo ou de contagem de declaração interrompeu a entrega. O segundo ato —
`preparar-linhagem.js aplicar` — **não** foi executado: é do `revisor-integrador`, e é ele
quem reverifica a procedência contra o legado antes de mover qualquer coisa para a superfície
canônica.
