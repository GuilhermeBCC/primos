---
id: ENT-T-015
tipo_documento: investigacao.pergunta
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa: T-015
criado_em: 2026-08-11
atualizado_em: 2026-08-11
---

# T-015 — documento de F-08 (Extensão Estrutural Kummer-Espectral)

Proposta de documento para a única fronteira definida no `REGISTRY.md` sem arquivo em
`obsidian/brain/fronteiras/`. Escrito para a camada nova; **não contém lista de claims**,
porque essa lista é projetada por `research/ferramentas/projetar-espinha.js` — mantê-la aqui
à mão recriaria `OP-013` exatamente.

---

## F-08 — Extensão Estrutural Kummer-Espectral

**Definida em:** `obsidian/brain/REGISTRY.md`, linhas 67 e 199.
**Claims:** ver `research/projecoes/fronteiras.md`, seção F-08 (7 migrados; C-092, C-093 e
C-094 seguem fora da migração).

### A pergunta

Os resultados dos Artigos 1 e 2 são fatos sobre os objetos onde foram provados, ou instâncias
de uma estrutura que sobrevive à troca do corpo de base e do número de dimensões?

A fronteira testa isso por generalização dirigida: `C-072` leva o produto de Euler para
`Z[i]`, `C-073` leva a densidade squarefree para três dimensões. Se a estrutura for real, a
forma dos enunciados deve se preservar sob essas trocas; se for artefato do caso original,
deve quebrar — e **onde** ela quebra é o resultado.

### Critério de encerramento

F-08 se encerra quando uma das duas condições for satisfeita, e a segunda vale tanto quanto
a primeira:

1. **generalização estabelecida** — a forma dos Artigos 1+2 é provada num escopo
   estritamente maior que o original, com o escopo declarado; ou
2. **obstrução estabelecida** — existe demonstração ou contraexemplo de que a extensão falha,
   com a razão nomeada. Resultado negativo publicável encerra a fronteira.

**O que não encerra:** acumular mais instâncias que funcionam. Verificação adicional sem
mudança de escopo não move a fronteira em nenhuma das duas direções.

### Conexão declarada

`analise_claims_fronteiras.md` (30/mai) posiciona F-08 como "EM FOCO (Generalização)" e
observa que generalização é o caminho canônico para publicações de follow-up. Essa é a razão
declarada de a fronteira existir, e vale registrá-la como tal: é uma razão editorial, não um
resultado.

---

## Critério de aceitação, conferido

- ✅ o documento não contém lista de claims mantida à mão — remete à projeção;
- ✅ pergunta e critério de encerramento declarados, com a saída negativa contando como
  encerramento.

## Limite

Não escrito em `obsidian/brain/fronteiras/`. É proposta; instalá-la no legado é ato do dono,
e vale notar que instalá-la **lá** a colocaria fora da camada que valida — a alternativa é
F-08 nascer já na camada nova, como primeira fronteira a fazê-lo.
