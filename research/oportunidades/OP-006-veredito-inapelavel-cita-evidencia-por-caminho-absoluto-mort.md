---
id: OP-006
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: registro
estado: encerrada
origem: auditoria de migracao MER, 05/ago
criado_em: 2026-08-10
atualizado_em: 2026-08-11
---

# OP-006 — veredito inapelavel cita evidencia por caminho absoluto morto

## Oportunidade

O veredito de `MER-P-004` — declarado **inapelável** pela norma — cita seus dois insumos por
caminho absoluto de um layout de repositório que **não existe mais**.

## Por que vale

O documento traz:

```
Proposta: C:\projects\javascript\primos\pesquisa\propostas\P-004-erro-de-contagem-aninhado.md
Metricas: C:\projects\javascript\primos\pesquisa\dados\confirmacao-P004-2026-07-26T01-10-37-041Z.json
```

Verificado em 10/ago: `C:\projects\javascript\primos` não existe. O projeto está em
`C:\Users\guilh\projects\javascript\primos`, e a estrutura `pesquisa/` na raiz virou
`obsidian/labs/<lab>/pesquisa/`.

**Nada se perdeu.** O JSON de métricas sobrevive, com o mesmo nome, em
`obsidian/labs/mertens_oscilacao_segunda_ordem/pesquisa/dados/`. O problema é de **rota**,
não de dado.

Mas o artefato afetado é o pior possível para isso acontecer. Um veredito inapelável é o
ponto em que a norma proíbe reinterpretação — e a única defesa contra um veredito errado é
reconferir a evidência. Se o caminho declarado não resolve, a reconferência depende de
alguém já saber onde procurar, o que é precisamente o oposto de rastreabilidade.

O caso é mais grave por ser um **REFUTADO**: derrubou uma proposta com R² = 0,9649 fora da
amostra. Uma retratação bem fundamentada que ninguém consegue auditar pelo caminho que ela
declara fica indistinguível, para quem chega depois, de uma mal fundamentada.

## Custo estimado

Baixo para o caso isolado, e a correção **não** é editar o veredito: registro datado se
clarifica com nota, não se reescreve. Basta uma nota de equivalência de caminho ligando o
declarado ao real.

O que vale mais é a **prevenção**, e a camada nova já a tem por construção: caminhos
relativos à raiz e digest junto da referência. Vale confirmar que o gerador de veredito, se
for reaproveitado, emite caminho relativo — senão o defeito reaparece no primeiro veredito
novo.

## Busca de duplicata

Buscado por `caminho absoluto`, `veredito` e `rastreabilidade` em `research/`: nenhuma
oportunidade anterior. `OP-002` também é referência morta, mas para um **diretório de lab**
que não existe; aqui o alvo existe e só mudou de lugar, e o artefato que aponta é um
veredito inapelável — origem e severidade distintas.

## Decisão

**Resolvida em 2026-08-11**, por instrução do dono, pela mesma via do `OP-002`.

[[research/migracao/EQUIVALENCIAS-DE-CAMINHO.md]] liga os dois caminhos absolutos extintos
citados pelo veredito aos arquivos vivos correspondentes — proposta e JSON de métricas,
ambos verificados presentes.

O veredito **não foi tocado**. Ele é inapelável por norma, e a correção de rota não o
reavalia: restaura a possibilidade de auditá-lo, que era exatamente o que estava perdido.

Fica pendente a prevenção que a oportunidade também levanta: se o gerador de veredito for
reaproveitado, deve emitir caminho relativo. Isso é decisão de ferramenta, não desta
oportunidade.
