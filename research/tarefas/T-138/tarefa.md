---
id: T-138
tipo_documento: operacao.tarefa
estado_documental: ativo
autoria: Guilherme Farias Lima
tarefa_id: T-138
estado_operacional: resultado_entregue
papel: agente-cientifico
classe: plataforma
prioridade: 0
criterio_de_morte: (a) FALSO POSITIVO EM CASO LEGITIMO: se a camada recusar algum dos casos reais ja existentes no repositorio que sao corretos — `c074-caso.json` e `c081-caso.json`, os dois com citacoes conferidas a mao —, a regra esta errada e a tarefa FALHA. Medir contra eles ANTES de fechar. (b) NAO PEGA O QUE DEVE: se a camada nao recusar a formula inventada de `RC-T-126` (`[p^2 - 999p + 7 + 13a^2]/1000`) E a variante de um digito (`/1537` em vez de `/1536`), falha — sao os dois casos medidos, e o segundo e o que separa esta camada de uma busca superficial. (c) ESCAPE MUDO: se houver como pular a conferencia sem deixar registro no proprio caso, falha. Excecao declarada e aceitavel; excecao silenciosa e o defeito.
criado_em: 2026-08-31T23:11:58.741Z
atualizado_em: 2026-08-31T23:19:23.387Z
---

# T-138 — camada 1 da conferencia de citacao: todo numero do efeito tem de aparecer em alguma citacao do metodo, sem modelo nenhum

## Objetivo

Acrescentar a `conferir_citacoes` a camada 1: todo numero que aparece no EFEITO de um metodo tem de aparecer em alguma das citacoes daquele metodo. E deterministico, nao usa modelo, e pega exatamente o erro que derrubou o dossie de `C-074` — formula adulterada dentro de uma citacao que fala do assunto certo.

## Instrucoes

ORIGEM: ordem direta do dono em 2026-08-31, depois de a sonda medir que nem o embedding local
nem o `qwen3:0.6b` servem para este erro.

O QUE JA ESTA MEDIDO, com Ollama local, e nao precisa ser remedido:
- **embedding** `qwen3-embedding:0.6b`: separa assunto certo de assunto alheio (0,6956 contra
  0,3404), e NAO separa formula verdadeira de formula inventada na mesma citacao (0,6956 contra
  0,6530 — 0,04 de diferenca, ruido);
- **`qwen3:0.6b` como juiz**: responde SIM as tres variantes, inclusive `/1537` contra `/1536`,
  em 3 de 3 rodadas com temperatura 0. Zero discriminacao. Usa-lo fabricaria o lastro falso que
  `RC-T-126` acabou de derrubar;
- **presenca de numero**, deterministica: pega os dois casos falsos, inclusive o de um digito.

O QUE FAZER:

1. A REGRA: para cada metodo, extrair os numeros do texto de cada `efeito` e conferir que cada
um aparece em ALGUMA das citacoes daquele metodo — as citacoes de um metodo sao evidencia
conjunta, entao nao se exige que o numero esteja em todas.

2. DECIDIR O LIMIAR COM MEDICAO, nao por gosto: conferir numeros de 1 digito tambem, ou so de 2
ou mais? Rode as duas variantes contra os casos reais do repositorio e contra os dois falsos, e
ESCREVA na entrega qual escolheu e o que a escolha deixa passar. Um digito carrega pouco sinal e
muito ruido; dois ou mais pega os dois falsos medidos, e deixa passar adulteracao de digito
unico em numero de um digito so. Diga isso.

3. NORMALIZAR o minimo e declarar o que normalizou: separador de milhar (`1.536` contra `1536`)
e o candidato obvio. Nao invente equivalencia de notacao alem disso — `10^7` contra `10000000` e
exatamente o tipo de coisa que vira falso positivo.

4. O ESCAPE, e ele e obrigatorio ter: metodo cujo efeito cite numero que legitimamente nao esta
no trecho pode declarar isso no proprio caso, num campo proprio, com motivo. O escape entra na
saida junto com a contagem, para que `grep` ache quem pulou e por que. Excecao declarada e
auditavel; excecao silenciosa e o defeito que o ramo (c) mede.

5. A SAIDA registra quantos numeros foram conferidos e quantos metodos usaram escape, do mesmo
jeito que a camada de existencia ja registra `citacoes`.

6. DECLARAR O LIMITE, de novo e sem economia: conferir que o numero APARECE nao e conferir que a
afirmacao esta certa. Um numero certo em contexto errado passa. O veredito do motor continua
invariante a verdade do que se declara.

7. TESTE em `research/testes/`, cobrindo: caso legitimo passa, formula inventada recusa,
variante de um digito recusa, e escape declarado passa registrando.

ENTRADAS POR CAMINHO: `research/ferramentas/harness/motor.py` (`conferir_citacoes`, escrita por
`T-135`); `research/tarefas/T-135/outbox/resultado.md`; `research/revisoes/RC-T-126-*.md`;
`research/tarefas/T-134/outbox/resultado.md`; `research/schemas/execucao.schema.md`.

O QUE NAO FAZER: nao tocar em `versoes/`; nao usar modelo nenhum nesta camada; nao mexer na
semantica do veredito do motor; nao afrouxar a camada de existencia que ja passou.

CRITERIO DE ACEITACAO: a entrega mostra a regra, o limiar escolhido COM a medicao que o sustenta,
o que a normalizacao cobre, os quatro casos de teste rodados, `npm test`, `validar.js`, e o que a
camada NAO garante.
