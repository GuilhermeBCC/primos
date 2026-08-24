---
id: RC-T-103
tipo_documento: avaliacao.revisao_critica
estado_documental: ativo
autoria: Guilherme Farias Lima
alvo_entidade: T-103
severidade: bloqueante
estado: aberta
origem: T-103
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# RC-T-103 — Flag ator sem valor vira identidade true e atravessa o patch

## Contrato e execução

**Prometido.** A `T-103` deve propor o menor patch que obrigue `--ator` na
rota `criar`, grave a identidade no front matter e acrescente regressao para
ausencia e round-trip, sem migrar pareceres antigos nem mudar schema,
severidade ou estados.

**Conferido nominalmente.** Apliquei as tres substituicoes propostas apenas em
memoria e executei o modulo em uma raiz temporaria, com dependencias isoladas.
O harness imprimiu `ausencia: "--ator obrigatorio: quem responde por este
parecer"`, `escreveu_antes_de_falhar: false`,
`ator_roundtrip: "critico-roundtrip-108"` e `arquivo_confere: true`. A unica
escrita foi o novo `RC-T-998` dentro da raiz temporaria.

**Lacuna bloqueante.** A regressao modela ausencia como propriedade JavaScript
inexistente, mas a rota publica modela uma flag sem valor como a string
sentinela `"true"`. A validacao proposta aceita qualquer string nao vazia;
portanto `--ator` sem identidade atravessa o patch e volta a produzir parecer
sem autor identificavel.

## Achados

### Achado 1 — `bloqueante` — `--ator` sem valor e aceito como ator `true`

O comando `rg -n -C 4
'opts\\[resto\\[i\\]\\.slice\\(2\\)\\]|function criar|options\\.ator'
research/tarefas/T-103/bundle/arquivos/research/ferramentas/revisao-critica.js`
mostrou na linha 201 que toda flag sem argumento recebe a string `"true"`.
O patch proposto usa somente:

```js
const ator = String(options.ator || "").trim();
if (!ator) throw new Error("--ator obrigatorio: quem responde por este parecer");
```

Logo a sentinela e nao vazia e passa. Reexecutei o patch em memoria, desta vez
chamando `criar` com `ator: "true"`, que e exatamente o valor produzido pelo
parser para uma flag nua. O resultado foi:

```json
{
  "aceitou_sentinela": true,
  "ator_relido": "true",
  "arquivo": "research/revisoes/RC-T-997-parecer-criado-por-flag-sem-valor.md"
}
```

Isso refuta a conclusao de que a rota passa a exigir a identidade do ator. A
flag fica sintaticamente presente, mas o dado que ela deveria carregar continua
ausente. O caso A de `teste-regressao.md` nao pega o defeito porque chama a
funcao sem a propriedade `ator`, em vez de exercitar a rota CLI com `--ator`
sem valor.

**Menor conserto do achado:** rejeitar tanto vazio quanto a sentinela
`"true"` — seguindo o tratamento que o proprio arquivo ja usa para flags
opcionais — e acrescentar ao caso de ausencia uma invocacao da CLI com
`--ator` nu, exigindo codigo diferente de zero e nenhuma escrita.

## Explicação rival

**Rival mais barata:** o teste nominal passa porque cobre a API interna
`criar(options)`, nao o contrato da rota `criar` documentada para a linha de
comando. Essa explicacao sobreviveu: o parser converte ausencia de valor numa
string valida para a checagem proposta.

**Rival de persistencia:** o campo poderia ser escrito, mas perdido ao reler.
Ela caiu no caso nominal isolado: `critico-roundtrip-108` voltou exatamente e o
caminho relido coincidiu com o retornado pelo criador.

**Rival retroativa:** o patch poderia precisar completar documentos antigos.
Ela caiu por inspecao e pelo harness: as tres mudancas propostas atuam somente
na criacao futura; nao ha varredura nem escrita sobre parecer existente. A
unica escrita do ensaio foi o parecer novo dentro da fixture temporaria.

## O que não caiu

- `varrerPareceres` ja transporta `meta.ator`; o comando `rg -n "ator:
  meta\\.ator"` no fonte congelado localizou a linha 47.
- O round-trip exato de `critico-roundtrip-108` passou em isolamento.
- A ausencia completa de `options.ator` falhou antes de criar o diretorio de
  revisoes.
- A persistencia exige apenas uma linha nova no front matter; schema,
  severidade e estados nao precisam mudar.
- Nao ha migracao retroativa no patch: pareceres antigos permanecem como estao
  e nenhuma identidade e inferida.
- A documentacao de uso proposta torna `--ator <voce>` visivel.
- O bloqueio se limita ao valor ausente da flag CLI; nao invalida a direcao nem
  a pequena extensao do conserto.

## Menor conserto

Trocar a guarda por uma que rejeite a sentinela da propria CLI, por exemplo:

```js
const ator = String(options.ator || "").trim();
if (!ator || ator === "true") {
  throw new Error("--ator obrigatorio: quem responde por este parecer");
}
```

Na regressao, manter o teste direto sem propriedade e acrescentar a invocacao
publica `criar ... --ator` sem argumento. Os dois devem falhar antes de qualquer
escrita. O teste de round-trip existente continua adequado. Nenhuma migracao
retroativa e necessaria.

## Oportunidades

O achado e um residuo de conserto da propria `T-103`, nao pesquisa nova. Foi
encaminhado como oportunidade de tipo `defeito` somente para devolver a tarefa
formalmente ao ciclo de implementacao.
