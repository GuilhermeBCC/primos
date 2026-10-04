---
id: OP-824
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: regressao
estado: aberta
origem: T-214 (parecer de merito de agente-1)
papel_alvo: zelador
criado_em: 2026-10-04
atualizado_em: 2026-10-04
---

# OP-824 — portao-precedencia.js pos-T-214 perde hits legitimos em LaTeX colado: normalizar remove a barra de comando LaTeX sem inserir espaco (k\ln k vira 'kln k', b\zeta_3 'bzeta 3', \Omega\left 'omegaleft'), e a fronteira de token nao casa mais; medido por agente-1 comparando a versao 2d5804c6 com o vivo 107a90fe: 'ln' em fontes-legadas/brain/REGISTRY.md 14 -> 12 hits (linhas 156, 157), 'zeta' em labs/curvas_elipticas_schoof/MOTOR_SEA_CM_KERNEL.md 15 -> 11, 'omega' em brain/shared/teorias/duas_forcas_padrao_N.md 2 -> 1 (linha 382); conserto natural e em normalizar (trocar a barra por espaco), que T-214 proibia tocar

## Oportunidade

Trocar, em `normalizar` de `research/ferramentas/portao-precedencia.js`, a remocao da barra de comando LaTeX (linha 24, `.replace(/\\([A-Za-z]+)/g, "$1")`) por uma que separe o comando dos vizinhos devolve os hits que a fronteira de token de T-214 passou a perder em LaTeX colado, sem reintroduzir o falso positivo de `MAX_P` em `REGISTRY.md:157`; falso se algum dos hits listados no titulo continuar ausente ou se o de `MAX_P` voltar.

## Por que vale

O portao de precedencia existe para achar precedente; falso negativo e o erro caro dele. Antes de T-214 a substring mascarava a colagem (`kln` contem `ln`); com a fronteira de token, todo termo que no texto aparece logo depois de outro comando LaTeX ou de uma letra (`k\ln k`, `b\zeta_3`, `\Omega\left`, `\ln\ln`) some. O proprio `REGISTRY.md` de T-092 tem o caso (linhas 156 e 157). Medicao: comparacao das duas versoes por `buscar`, script no parecer `RC-T-214` de agente-1, secao Achados.

## Custo estimado

Pequeno: uma linha em `normalizar` e um teste. Caro e o que T-214 ja mostrou: `normalizar` muda a consulta efetiva publicada, e as provas de precedencia gravadas nao se recontam sozinhas.

## Critério de morte

A tarefa derivada falha se, depois do conserto, (1) `buscar --termo ln --em fontes-legadas/brain/REGISTRY.md` nao devolver as linhas 156 e 157; (2) `buscar --termo MAX_P` sobre o mesmo arquivo voltar a devolver a linha 157; (3) algum dos 10 hits de T-092 que sobreviveram a T-214 desaparecer; ou (4) algum teste de `research/testes/operacao.test.js` que passava deixar de passar.

## Busca de duplicata

`grep -il "latex\|barra invertida\|backslash"` nas oportunidades que citam `portao-precedencia` ou `normalizar`: OP-093, OP-147, OP-377, OP-606, OP-611, OP-662 mencionam grafia ou o portao, nenhuma trata colagem de comando LaTeX depois da fronteira de token (leitura dos titulos). OP-804 e a origem de T-214 e trata o falso positivo, o oposto deste achado.

## Decisão

<!-- preenchido pelo planejador (DEC-004): aceita | recusada, com criterio, motivo e data. O dono pode reverter. -->
