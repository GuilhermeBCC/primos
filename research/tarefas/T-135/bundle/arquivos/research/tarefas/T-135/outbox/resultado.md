---
id: RES-T-135
tipo_documento: operacao.entrega
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
tarefa_id: T-135
ator: arquiteto
criado_em: 2026-08-31
atualizado_em: 2026-08-31
---

# RES-T-135 — o driver confere a citação na porta, e recusa a corrida quando ela não resolve

**Estado de execução: `passou`.** Os três ramos do critério de morte foram medidos e nenhum
disparou.

---

## 0. Declaração de papel

**Executor == montador**, por ordem direta, registrado no evento de montagem. Parecer de mérito
é de terceiro.

---

## 1. O que passou a acontecer

`conferir_citacoes()` roda **antes** de o problema ser montado — antes de o motor ver qualquer
coisa. Para cada `evidencia` no formato `citation:<caminho>#L<a>-L<b>`:

- o arquivo tem de existir a partir da raiz do projeto;
- `a >= 1`, `a <= b`, e `b` não pode passar do número de linhas do arquivo;
- citação sem `#L..` confere só a existência;
- referência que não começa com `citation:` não é citação e passa — `claim:0` é gerado pelo
  próprio motor.

Citação quebrada **aborta** com `[CITACAO_QUEBRADA]`, a lista do que quebrou, e **código 2**.

---

## 2. As três recusas, rodadas

| caso | saída | código |
|---|---|--:|
| arquivo citado não existe | `arquivo citado nao existe: research/.../NAO-EXISTE.md` | **2** |
| intervalo além do fim | `intervalo L99000-L99001 passa do fim de .../resultado.md (503 linhas)` | **2** |
| intervalo invertido | `intervalo invertido L200-L100 em .../resultado.md` | **2** |
| caso feliz (`C-074`) | `plan_found` · `citacoes 3 conferida(s)` | **0** |

A mensagem nomeia **qual método** e **qual citação** — recusa que não diz onde quebrou obriga a
adivinhar, e adivinhar num JSON de dez citações é o que faz alguém desistir e afrouxar.

---

## 3. O veredito passou a carregar o fato

A saída imprime, ao lado do status:

```
citacoes          3 conferida(s) — que a linha citada sustente o efeito declarado NAO e conferido
```

E o `resumo.json` ganhou o campo `citacoes`, com `conferidas`, `garante` e `nao_garante`. **O
limite viaja com o resultado, não só no stdout** — quem ler o JSON amanhã lê o limite junto.

---

## 4. O que isto **NÃO** garante, e é o ponto

**Não confere que a linha citada sustenta o efeito.** O veredito continua **invariante à verdade
do que se declara**: `motor.py` compara conjuntos de strings, e trocar a fórmula fechada por uma
falsa devolve `plan_found` idêntico — reproduzido em `RC-T-126` e por mim em `T-134`.

Conferir existência move o veredito de *"cadeia bem formada"* para *"cadeia bem formada **e
ancorada**"*. **Não** o move para *"claim sustentado"*, e ler assim seria trocar um lastro falso
por outro.

Julgar sentido é outra coisa: exige leitor, e hoje isso quer dizer modelo de linguagem, com custo
e com o corpus inteiro exposto. Ficou de fora **de propósito** — o driver é determinístico e
continua sendo. Está escrito no docstring da função, na saída e no `resumo.json`.

---

## 5. Veredito, ramo por ramo

| ramo | veredito |
|---|---|
| **(a) JULGAR SENTIDO** | **NÃO DISPAROU.** A conferência é existência e limites de linha. Nenhum julgamento de conteúdo; o limite é declarado em três lugares |
| **(b) MOTOR CONGELADO TOCADO** | **NÃO DISPAROU.** `git status research/ferramentas/harness/versoes/` devolve **0 arquivos**. O conserto é só no driver, que é código deste repositório |
| **(c) SILÊNCIO** | **NÃO DISPAROU.** As três recusas abortam com código 2, e o teste as exercita |

**Portão de rito:** `npm test` **241 passando, 0 falhando** (243 testes); `validar.js` passa com
4560 documentos.

---

## 6. O teste

`research/testes/operacao.test.js`: as três recusas com código e mensagem, mais o caminho feliz
verificando que `resumo.json` carrega `citacoes.conferidas` e o texto de `nao_garante`.

Se `python` não estiver no PATH, o teste **declara** que não exercitou em vez de passar mudo —
teste que passa por ausência de ferramenta é pior que teste que falha.

---

## 7. O que isto destrava, e o que não

**Destrava:** o lote de oito claims de `T-134` volta a fazer sentido rodar — não porque
`plan_found` passe a provar claim, mas porque um caso com citação inventada agora **não roda**.
O corpus tem de apontar para arquivo e linha que existem, e essa é a parte que `T-134` teve de
conferir à mão.

**Não destrava:** nada sobre a verdade dos claims. E não corrige a seção `Controles e ground
truth` do dossiê canônico de `C-074`, que continua afirmando o que `RC-T-126` refutou — é
conserto de outro ator, e está proposto desde `T-134`.
