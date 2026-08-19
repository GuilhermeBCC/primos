---
id: bundle:8eab4164-596a-4d39-8844-25187edf9822:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: montador-contexto
bundle_id: bundle:8eab4164-596a-4d39-8844-25187edf9822
---

# Instrucoes

Ordem direta do dono em 2026-08-15, prioridade 0, furando o teto de 12 tarefas vivas (precedente: T-050). Oportunidade de origem: research/oportunidades/OP-105-c-081-registra-1-17-como-medida-de-95-primos-mas-o-valor-vem.md (OP-105, estado aceita, com criterio declarado e escopo gravado). Medicao que sustenta: research/evidencias/externas/MED-C081-omega-exato-ate-1493.md, regeneravel em 2,2s por research/evidencias/omega-paley-exato.c. PRIMEIRO: reproduza a medicao voce mesmo antes de escrever qualquer coisa (compile e rode os dois modos, inclusive o cross-check sem a reducao arco-transitiva); a tarefa nao e transcrever o numero de outro ator. ESCOPO: (1) texto de R-14 para a secao 3 do REGISTRY, append-only, citando C-078 como origem real do 1,17; (2) substituicao da tabela empirica pela exata; (3) omega(P_p)=O(polylog p) registrado como o claim vivo que sobrevive. NAO promover claim, nao classificar e nao escrever em obsidian/: a barra de promocao e AGENTS.md secao 2.5 e quem a atravessa e o revisor-integrador. A nota de alerta ja posta na celula de C-081 e sinalizacao da secao 2.4 e NAO e a retratacao. Nao tocar C-076 nem C-078: eles mediram o que mediram e estao certos no escopo deles; o defeito e a migracao de escopo entre C-078 e C-081. Criterio de aceitacao: a entrega declara o que mediu, o que nao mediu, e o limite do que afirma.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

---

### Nota de montagem (montador-contexto, agente-1, 2026-08-19)

Escrita por quem montou, sobre o que a montagem mediu. Nao altera o objetivo nem o escopo
acima — os dois seguem como o dono os gravou em 2026-08-15.

#### 1. Conflito de identificador: `R-14` ja tem tres reivindicantes

O portao de precedencia da secao 2 do papel `montador-contexto` foi rodado por **termo
exato**, e nao por tema (licao de `OP-074` e `OP-093`):

```
grep -rIn -- '\bR-14\b' research legacy
tail -1 legacy/brain/.research/RETRACTIONS.md
```

`RETRACTIONS.md` termina em `R-13`. Nenhum `R-14` foi enactado. Mas **tres** retratacoes
distintas ja reservaram esse numero em prosa:

| reivindicante | objeto | estado |
|---|---|---|
| `P-017` (congelado neste bundle) | duas secoes do preprint *Primorial Hyperplane Geometry* | texto da linha `R-14` **ja redigido**, aguardando aprovacao do dono desde 2026-08-02 |
| `OP-053` (congelada neste bundle) | `C-013` | oportunidade aberta |
| `OP-105` / esta tarefa | `C-081` | o que voce vai escrever |

Registrado como `OP-203`, tambem congelada neste bundle, com `papel_alvo:
revisor-integrador`.

**O que isso muda para voce:** escreva o texto da retratacao de `C-081` como o escopo manda,
e **declare explicitamente que o numero `R-14` esta em disputa** — o ID definitivo nao e
seu para escolher, e sim de quem enacta na superficie canonica. Nao assuma o numero livre,
e nao resolva a disputa por conta propria: `RETRACTIONS.md` e append-only por regra escrita
no proprio arquivo, e ID errado ali nao se corrige depois.

#### 2. `research/evidencias/brain/C-081/evidencia.md` ficou de fora, de proposito

Nao e esquecimento. `propriedade.md` registra `C-081` na fase `preparada`, e nessa fase o
lado autoritativo e o legado (secao 1 do papel `montador-contexto`). O portador autoritativo
do enunciado de `C-081` e `legacy/brain/REGISTRY.md`, que **esta** no bundle como
entidade-nucleo. Incluir tambem o dossie de `research/` seria dual-write. O mesmo vale para
`C-076` e `C-078`: os tres resolvem para o mesmo `REGISTRY.md`. Consta em `## Exclusoes`.

#### 3. O produtor esta congelado, e da para roda-lo

`research/evidencias/omega-paley-exato.c` esta em `bundle/arquivos/`, e e autossuficiente —
nao le arquivo de entrada nenhum. Comandos, do cabecalho do proprio `.c`:

```
gcc -O2 -o omega_paley omega_paley.c -lm
./omega_paley 1493        > exato.csv     (reducao arco-transitiva)
./omega_paley 200 b       > brute.csv     (B&B no grafo inteiro, cross-check)
```

Compilador conferido nesta maquina em 2026-08-19 por `gcc --version`:
`gcc.exe (MinGW-W64 x86_64-ucrt-posix-seh, r7) 15.2.0`.

**Permissao explicita:** compile e rode num diretorio temporario **fora** do bundle. O
binario e os `.csv` intermediarios sao trabalho, nao entrega — nao os escreva na `outbox/`,
e nao escreva dentro de `bundle/`. So o que a allowlist da `outbox/` nomeia e entrega.

Congelados junto, porque a tarefa exige medir contra eles e nao contra a lembranca deles:

- `complexity_analysis.js` — a evidencia que `C-081` **cita**. O primeiro criterio de morte
  da tarefa e "alguma execucao dele produzir 1,17 sobre 95 primos";
- `pattern_search.js` — a evidencia de `C-078`, onde o 1,17 de fato mora.

#### 4. Limites desta montagem

- o portao de precedencia da secao 2 e busca por termo, nao prova de originalidade: ele diz
  que `R-14` esta disputado e que `R-15` em diante nao aparece, nao que mais nada exista;
- a tabela `## Registro que ja mediu estas entidades` **lista** documentos; os que valiam
  para esta tarefa foram congelados em `## Arquivos`. Quem nao foi congelado, nao esta no
  bundle — nao o procure no repositorio, registre a lacuna;
- `AGENTS.md` nao pode ser congelado por esta ferramenta (o resolvedor so aceita fonte sob
  `research/` ou raiz legada). O escopo cita a secao 2.5 dele como a barra de promocao: voce
  **nao** a atravessa, e nao precisa do texto para nao atravessar. Se a sua conclusao
  depender de ler `AGENTS.md`, registre a lacuna em vez de reconstrui-lo de memoria.

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.
