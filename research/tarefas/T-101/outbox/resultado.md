---
id: RES-T-101
tipo_documento: investigacao.resultado
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# T-101 — resultado

## Estado e pre-registro

| campo | declaracao |
|---|---|
| hipotese | se a candidata for recebida como monomios racionais exatos em `q` e `a`, entao o gate conseguira compara-la com contagens diretas em corpos nao-primos sem dicionario embutido, porque a avaliacao e a contagem vivem no mesmo dominio `GF(q)` |
| predicao | as candidatas publicadas de `c_3` e `c_4` reproduzirao os oito pares de contagem; `c_4` produzira os dois valores publicados nas tres representacoes multiplas |
| sucesso | oito pares `c_3,c_4` e os tres controles multiplos iguais aos inteiros congelados; entradas invalidas recusadas com saida nao-zero |
| morte | qualquer divergencia nos oito corpos ou nos tres casos multiplos faz a tarefa falhar |
| estado_execucao | **passou** |
| rigor_alcancado | **R1**, instrumento de plataforma e regressao na outbox; nao e promocao de claim |

## Implementacao

`codigo/gate-tautologia-cli.js` recebe `--candidate-json`. Lendo o codigo entregue, a entrada e
validada contra uma gramatica de objeto e monomios; os coeficientes sao `BigInt` racionais
reduzidos, e somente `q` e `a` sao aceitos. O script procura um polinomio primitivo, constroi
`GF(r^e)`, forma o grafo de Paley pelos quadrados nao nulos e conta `c_3` e `c_4` por
intersecoes exatas de conjuntos de adjacencia.

A convencao de representacao e: `b >= 0` par e `a` impar com `a congruente a 1 (mod 4)`. Todas
as representacoes que satisfazem essa convencao sao enumeradas. O veredito e `DIRETO`: para
cada `q`, a candidata e comparada com a contagem do objeto no mesmo `GF(q)`.

## Evidencia regeneravel

Comando executado a partir da raiz do repositorio:

```powershell
node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js --regression
```

A saida integral esta em `tabelas/saida-regressao.txt`. O script gerou e comparou as contagens:

| q | `r^e` | `c_3` contado | `c_4` contado | estado |
|---:|:---:|---:|---:|:---:|
| 9 | 3^2 | 6 | 0 | PASSOU |
| 25 | 5^2 | 250 | 75 | PASSOU |
| 49 | 7^2 | 2156 | 2450 | PASSOU |
| 81 | 3^4 | 10260 | 21870 | PASSOU |
| 121 | 11^2 | 35090 | 118580 | PASSOU |
| 169 | 13^2 | 97006 | 462553 | PASSOU |
| 289 | 17^2 | 492456 | 4234428 | PASSOU |
| 361 | 19^2 | 963870 | 10483440 | PASSOU |

Cada numero da tabela e uma contagem absoluta de cliques produzida pelo script citado, nao uma
densidade nem uma aproximacao.

Os tres controles de representacao multipla tambem reproduziram os inteiros congelados:

- `q=25`: `a=5` produz 100 e `a=-3` produz 75; a contagem absoluta e 75;
- `q=169`: `a=13` produz 473200 e `a=5` produz 462553; a contagem e 462553;
- `q=289`: `a=17` produz 4248300 e `a=-15` produz 4234428; a contagem e 4234428.

O proprio output registra `ground_truth_GF9 ... estado=PASSOU` antes dos demais vereditos.

## Controles de erro

Comandos executados:

```powershell
node --check research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js
node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js
node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js --candidate-json '{"name":"x","terms":[{"coef":"1","p":1}]}'
node research/tarefas/T-101/outbox/codigo/gate-tautologia-cli.js --candidate-json '{"name":"x","terms":[{"coef":"1/0","q":1}]}'
```

`node --check` terminou com codigo 0. Os tres comandos invalidos terminaram com codigo 1 e,
respectivamente, imprimiram uso, `variavel nao autorizada no termo 0: p` e
`coeficiente racional invalido: "1/0"`.

## Veredito e limites

O criterio de morte **nao disparou**: os oito corpos e os tres casos de representacao multipla
foram reproduzidos com igualdade inteira exata. Assim, a execucao passou e o instrumento pode
ser submetido a revisao como sucessor parametrizavel do gate anterior.

O alcance epistemologico permanece estreito: `continua_valendo_em_nao_primo` e o resultado
literal deste gate. Ele nao declara que a candidata e vazia, nova ou teorema. A contagem de
`c_3` e `c_4` partilha a mesma implementacao de corpo finito nesta entrega; a recontagem
independente congelada em `RC-T-095` e a evidencia externa ao novo codigo. Nao houve pesquisa
nova, edicao no legado nem promocao de claim.

## Proximo teste

O proximo ato e revisao adversarial do parser racional, da construcao de `GF(r^e)` e das
contagens. Integrar o instrumento fora da outbox cabe a outro papel.
