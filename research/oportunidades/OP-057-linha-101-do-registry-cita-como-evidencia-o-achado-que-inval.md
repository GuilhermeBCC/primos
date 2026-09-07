---
id: OP-057
tipo_documento: investigacao.oportunidade
estado_documental: ativo
autoria: Guilherme Farias Lima
tipo: defeito
classe_defeito: divergencia-nao-comparada
estado: sem_desfecho
origem: OP-033, metade que sobreviveu a refutacao de datas (OP-038)
papel_alvo: revisor-critico
criado_em: 2026-08-14
medido_em:
  - research/ferramentas/recertificar.js@7b12863d2e22
atualizado_em: 2026-09-07
---

# OP-057 — linha 101 do REGISTRY cita como evidencia o achado que invalida o metodo do proprio valor: 0.894 por detrend linear contra Drift residual e logaritmico

## Oportunidade

A linha 101 de `obsidian/brain/REGISTRY.md` é:

> `| C-013 | θ_EC(Σa_p/√p, detrend linear) = 0.894 | ⚠️ | Drift residual é logarítmico | 14/mai |`

O **valor** foi obtido por *detrend **linear***. A célula de **Evidência** afirma que o drift
residual é ***logarítmico***. A linha cita como evidência exatamente o achado que invalida o
método que produziu o seu próprio número — e a base substitui `0.894` por `θ_LOG = 0.547`.

Falseável: se o detrend linear e o achado do drift logarítmico forem compatíveis, esta
oportunidade morre. A célula de Evidência de um claim deve sustentá-lo, não descrevê-lo como
superado.


## Por que vale

**É a metade de `OP-033` que sobreviveu**, e ninguém a separou até agora.

`OP-033` trazia dois argumentos contra a linha 101, e a decisão que a encerrou derrubou só o
primeiro:

| argumento de `OP-033` | depende da coluna `Data`? | estado |
|---|---|---|
| *"datada 14/mai contra base de 17/mai"* | **sim** | **caiu** — `OP-038` mostrou que `Data` registra o fato, e `C-014` (`13→21/mai`) prova no lugar |
| o valor contradiz a própria célula de Evidência | **não** | **de pé** |

A separação está no documento original, e foi ignorada por três leituras seguidas: em
`research/tarefas/T-033/outbox/resultado.md:352-358`, §3.6-2 traz o gap de datas e **depois**
acrescenta, marcado *"Pior:"*, o argumento de conteúdo. Nem o parecer de `agente-1`, nem o de
`agente-2`, nem a decisão que encerrou `OP-033` distinguem os dois — apurado por dois
revisores independentes em 2026-08-14 ao fechar `OP-038`.

**O que se perde ao não fazer:** a linha 101 continua declarando um número cuja evidência
declarada o desmente, e é a mesma linha que `OP-053` disputa por outro eixo (se `C-013` está
ou não retratado). Quem for decidir `OP-053` lê a linha 101 e encontra dois problemas
distintos sem saber que são dois.

**Reforço não resolvido, medido por revisão independente:** as duas bases de `C-013`
discordam **entre si** — `1.10` contra `1.200`, `0.894` contra `0.893`
(`resultado.md:359-363`, reforço 3 de §3.6). Isso é qualidade de dado e também não depende de
datas. `OP-053` não o cobre.


## Custo estimado

**Baixo em execução; a decisão é científica.** Três saídas, e a escolha entre elas não é de
rito:

1. a célula de Evidência está errada e deveria citar o que sustenta `0.894` — conserto: trocar
   a célula;
2. o **valor** está superado e a célula de Evidência está certa — conserto: a linha passa a
   declarar `θ_LOG = 0.547`, e `0.894` vira histórico;
3. as duas coisas convivem porque medem objetos diferentes — conserto: a linha precisa dizer
   qual, porque hoje não diz.

A saída (2) interage com `OP-053`: se o valor cai por superação, a pergunta *"`C-013` está
retratado?"* muda de natureza. As duas devem ser decididas juntas, e nesta ordem.

Escrever em `obsidian/` exige decisão do dono. Qualquer edição no `REGISTRY` custa a
recertificação das 84 entidades — um comando (`research/ferramentas/recertificar.js`).


## Critério de morte

Ler a base de `C-013` e responder: o achado *"Drift residual é logarítmico"* **substitui**
`0.894` ou **convive** com ele?

Se a base tratar `0.894` (detrend linear) e `θ_LOG = 0.547` como duas medições legítimas de
objetos diferentes, esta oportunidade morre — a célula de Evidência estaria apenas incompleta,
não contraditória, e isso é `menor`.

Se a base classificar o detrend linear como **insuficiente** e apresentar `θ_LOG` como a
correção, então a linha 101 declara um valor que a sua própria evidência aposenta, e o defeito
é real.


## Busca de duplicata

Buscado por `0.894`, `θ_LOG`, `0.547`, `detrend` e `linha 101` na fila `OP-001..OP-056`.

- `OP-033` **continha** este argumento, mas foi encerrada resolvendo só a metade das datas —
  é por isso que esta existe;
- `OP-053` disputa a mesma linha 101 por outro eixo: se o resumo pode declarar `C-013`
  retratado sem retração que o cite. Não toca no valor nem na célula de Evidência;
- `OP-038` comparou a divergência de severidade entre os dois pareceres e **registrou** esta
  metade como não separada, sem resolvê-la;
- `OP-031` trata de `C-108`, `OP-032` de `R-06`, `OP-051` de `C-073`: outras linhas.

Nenhuma registra a contradição entre o valor da linha 101 e a sua própria célula de Evidência.


## Decisão

**Aceita pelo planejador em 2026-08-15.** Encaminhada para `T-049`.
