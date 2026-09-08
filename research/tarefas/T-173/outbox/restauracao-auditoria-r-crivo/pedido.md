---
id: T-173-pedido-restauracao-auditoria-r-crivo
tipo_documento: operacao.resultado
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-173
ator: agente-2
papel: agente-cientifico
criado_em: 2026-09-08
atualizado_em: 2026-09-08
---

# Pedido de restauração — `auditoria_r_crivo.cpp` (evidência de `C-043`)

**O programa que produziu a saída do portão está publicado** em `../gerador/portao.js`, com o
`manifesto-teste.md` que ele gerou, byte a byte como rodaram; o runbook está em
`../gerador/COMO-RODAR.md`.

**Este documento pede; não aplica.** Nenhum papel do fluxo escreve em `fontes-legadas/`
(`research/governanca/papeis/revisor-integrador.md:109`), e nenhuma ferramenta do repositório
grava lá. Quem aplica é o dono.

Todo número abaixo vem de comando meu, com hora, em `2026-09-08`.

## 1. O caso, em uma linha

`fontes-legadas/brain/REGISTRY.md:166` traz `C-043` com status `✅` e a evidência
`auditoria_r_crivo.cpp`, descrita ali como execução autocontida ("compilar e executar é o
comando"). O arquivo não existe na árvore. Ele é recuperável do git.

## 2. O arquivo extraído e o sha256 conferido

Comando e saída, `2026-09-08 09:37:08`:

```
$ git show 329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp | sha256sum
62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968 *-
$ git cat-file blob 329f324e~1:legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp | sha256sum
62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968 *-
$ ... | wc -l
118
```

Confere com o valor do `criterio_de_morte` (gatilho 1):
`62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968`.
As duas rotas (`git show` e `git cat-file blob`) dão o mesmo digest, o que descarta conversão
de fim de linha no caminho de leitura.

Gravado em disco e re-conferido. Saídas, `2026-09-08 09:42:44`, `09:47:50` e `09:48:59`:

```
$ sha256sum <raiz-de-teste>/fontes-legadas/.../auditoria_r_crivo.cpp
62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968
$ grep -c $'\r' <raiz-de-teste>/.../auditoria_r_crivo.cpp
0            (sem CR; o arquivo é LF puro, como o `.gitattributes` do repositório pede)
$ sha256sum research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/auditoria_r_crivo.cpp
62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968
$ wc -c research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/auditoria_r_crivo.cpp
4574 research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/auditoria_r_crivo.cpp
$ stat -c "%s bytes" research/tarefas/T-173/outbox/restauracao-auditoria-r-crivo/auditoria_r_crivo.cpp
4574 bytes
```

O byte-a-byte está em `auditoria_r_crivo.cpp`, ao lado deste arquivo.

**Esta versão já traz o conserto de `RC-C-043`**, com o comentário datado (linhas 107-110,
lidas em `2026-09-08 09:47:55`): o `printf` que dizia *"AMBOS contradizem"* foi trocado em
2026-08-21 pelo achado 2 de `RC-C-043`. Restaurar esta versão não reintroduz o defeito
corrigido.

## 3. Destino proposto

```
fontes-legadas/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp
```

Razão: é o caminho legado original (`legacy/brain/codigo/pesquisas/ponte_mat_cs/codigo/…`)
reancorado na raiz legada de hoje, `fontes-legadas/`. O padrão já existe no disco para os
irmãos do mesmo tipo — `fontes-legadas/brain/codigo/pesquisas/primos_curva_eliptica/codigo/`
guarda três `.cpp` (`m2_ec_detrended.cpp`, `m2_ec_fast.cpp`, `m2_ec_psiE.cpp`) e um `.js`
(`find fontes-legadas -type f -not -name "*.md"`, `2026-09-08 09:37:45`). Logo, `.cpp` dentro
de `fontes-legadas/` não é precedente novo; o que é novo é **declará-lo no manifesto**.

O diretório `fontes-legadas/brain/codigo/pesquisas/ponte_mat_cs/` **não existe hoje**
(`ls -R fontes-legadas/brain/codigo/pesquisas/`, `2026-09-08 09:38:05`, devolve só
`primos_curva_eliptica`): aplicar exige criá-lo.

## 4. A linha de manifesto, pronta para colar

Para `research/migracao/propriedade.md`, colunas
`Entidade | Origem atual | Destino | Fase | Origem legada | Hash legado | Atualizado em`:

```
| PSQ-PONTE-MAT-CS-AUDITORIA-R-CRIVO-CPP | obsidian |  | legado | fontes-legadas/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp | 62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968 | 2026-09-08T00:00:00-03:00 |
```

**Por que `legado` e por que `Destino` vazio.** Lido em `research/ferramentas/propriedade.js`
(`wc -l` devolve 168 linhas, `2026-09-08 09:37:00`): `destino` é obrigatório em toda fase que
não seja `legado` (`else if (record.fase !== "legado") issues.push(...destino obrigatorio...)`),
e não existe destino `research/` para um `.cpp` — o manifesto real tem **635 registros e todos
citam `.md` em `Origem legada`** (medido por `parseOwnershipFile` mais contagem de extensão,
`2026-09-08 09:37:23`); as fases presentes são `preparada` (261) e `validada` (374), zero
`legado`. `origem_atual` tem de ser `obsidian` porque só `migrada` admite `research`
(`researchOwned = new Set(["migrada"])`).

**Colisão de entidade conferida contra o manifesto real** (leitura, sem escrita),
`2026-09-08 09:43:23`:

```
[colisao] registros no manifesto real: 635
[colisao] ownershipByEntity ja contem PSQ-PONTE-MAT-CS-AUDITORIA-R-CRIVO-CPP? -> false
[colisao] entidades que contenham AUDITORIA-R-CRIVO -> []
[colisao] alguma linha real ja cita este caminho? -> []
```

O prefixo `PSQ-` é o que o manifesto já usa para material de `pesquisas/` (90 entidades,
mesma contagem de `2026-09-08 09:37:44`), e `PSQ-PONTE-MAT-CS-*` já existe para os `.md` da
mesma pasta.

## 5. Saída literal do portão

Raiz de teste **fora do repositório**, contendo somente o arquivo extraído no caminho
relativo que a própria linha declara:

```
C:\Users\guilh\AppData\Local\Temp\claude\C--Users-guilh-projects-javascript-primos\46e8967e-2208-4b0f-bdc7-318bb1f7e944\scratchpad\raiz-teste
    fontes-legadas/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp
```

Chamada: `validateOwnership(manifesto, raizDeTeste, { warnings: [] })`, com o manifesto de
teste montado com o cabeçalho de 7 colunas mais a linha proposta. Saída literal,
`2026-09-08 09:43:23`:

```
[raiz-teste] arquivo existe? true
[raiz-teste] sha256 medido por propriedade.sha256File: 62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968

[manifesto-teste] registros parseados: 1
[manifesto-teste] registro: {"entidade":"PSQ-PONTE-MAT-CS-AUDITORIA-R-CRIVO-CPP","origem_atual":"obsidian","destino":"","fase":"legado","origem_legada":"fontes-legadas/brain/codigo/pesquisas/ponte_mat_cs/codigo/auditoria_r_crivo.cpp","hash_legado":"62982adba0b576716a982bee822f85d9e531a7d89ca323e7bd103b12f5050968","atualizado_em":"2026-09-08T00:00:00-03:00","line":3}

=== SAIDA LITERAL DO PORTAO ===
validateOwnership: RETORNOU SEM LANCAR
erros: 0
avisos: 0 -> []
registros validados: 1
```

**Erros: 0. Avisos: `[]`, comprimento 0.** Gatilho 2 satisfeito.

### 5.1 Contraprova — por que a exigência de zero aviso é o que torna o hash vinculante

A mesma linha com o hash zerado, contra a mesma raiz de teste, `2026-09-08 09:43:23`:

```
=== CONTRAPROVA: mesma linha com hash zerado ===
erros: 0 (fase legado rebaixa divergencia de hash a aviso)
avisos: 1 -> ["manifesto-teste-hash-errado.md:3: origem legada mudou depois do hash registrado (fase legado: esperado, snapshot desatualizado)"]
```

Isto é a demonstração, e não a citação, do que o `criterio_de_morte` avisa: em fase `legado`
o portão **passa com hash errado** e só produz aviso. Um portão lido apenas por
`erros == 0` aprovaria a linha errada. A conferência que vale é `erros == 0 && avisos == 0`.

## 6. Quem tem de aplicar

**O dono.** Não é escolha de estilo, é limite medido:

- `research/governanca/papeis/revisor-integrador.md:109` diz que *nenhum papel do fluxo pode*
  escrever em `research/linhagens/` nem em `research/migracao/propriedade.md`;
- `preparar-linhagem.js` não serve: grava sempre `${id}.md`, recusa destino fora de
  `research/linhagens/` e prepende cabeçalho — um `.cpp` não atravessa;
- `migrar.js` lê `fontes-legadas/` e escreve só em `research/evidencias/brain/`;
- nenhuma ferramenta do repositório escreve dentro de `fontes-legadas/`.

Os três atos, na ordem, se o dono aprovar:

1. criar `fontes-legadas/brain/codigo/pesquisas/ponte_mat_cs/codigo/` e gravar ali o
   `auditoria_r_crivo.cpp` desta pasta (sha256 `62982adb…`, LF);
2. colar a linha da seção 4 na tabela de `research/migracao/propriedade.md`;
3. reconferir com `node research/ferramentas/validar.js` e com o preflight — a linha só é
   segura enquanto **erros e avisos** ficarem em zero para ela.

## 7. O que este pedido NÃO faz

- **não rejulga `C-043`.** O status do claim não muda, e `RC-C-043` achado 3 (`maior`)
  continua aberto — a exclusão de `x = 10⁹` decide o sinal e não foi declarada como critério
  prévio. Restaurar o artefato devolve a evidência citada; não fecha o mérito;
- **não contesta o encerramento de `OP-018`**;
- **não toca em `OP-545`, `OP-576`, `OP-632`, `RC-T-159-r2` nem `T-161`**;
- não escreve em `fontes-legadas/`, `research/migracao/`, `research/linhagens/` nem
  `obsidian/`. Tudo que esta tarefa gravou está sob `research/tarefas/T-173/`.
