---
id: T-103.proposta-patch
tipo_documento: investigacao.proposta
estado_documental: em_revisao
autoria: Guilherme Farias Lima
criado_em: 2026-08-24
atualizado_em: 2026-08-24
---

# T-103 — proposta de patch mínimo para `revisao-critica.js`

## Escopo

Aplicar a mudança produtiva somente em `research/ferramentas/revisao-critica.js` e a
regressão em `research/testes/operacao.test.js`. A proposta não muda schema, severidade,
estado, roteamento, destino do parecer ou documentos já existentes.

## Mudanças propostas

1. No início de `criar(options)`, depois de validar `--alvo`, obter e exigir a identidade:

   ```js
   const ator = String(options.ator || "").trim();
   if (!ator || ator === "true") {
     throw new Error("--ator obrigatorio: quem responde por este parecer");
   }
   ```

   A segunda condição rejeita a sentinela textual que o parser da própria CLI atribui a
   uma flag nua. Como a conversão por `String(...)` ocorre antes da guarda, ela cobre tanto
   a sentinela booleana `true` quanto sua forma textual `"true"`, sem aceitar whitespace.

2. No front matter montado por `criar`, persistir exatamente o valor validado, junto aos
   campos que identificam o parecer:

   ```js
   `ator: ${ator}`,
   ```

3. Na linha de uso da rota, tornar a obrigatoriedade visível:

   ```text
   criar    --alvo C-043 --severidade bloqueante|maior|menor --titulo T --ator <voce> [--origem O]
   ```

4. Em `operacao.test.js`, manter a recusa da API interna sem `ator`, acrescentar uma
   invocação da CLI com `--ator` como último argumento e preservar o round-trip exato de
   `critico-roundtrip-108`. A CLI deve ser copiada com `research/ferramentas/` para uma raiz
   temporária; assim, até uma regressão que aceite a sentinela escreveria somente na fixture.

## Invariantes preservadas

- `SEVERIDADES`, `ESTADOS`, `alvoCobre`, `bloqueios` e `encerrar` não mudam.
- `varrerPareceres` continua sendo o único parser do formato e já devolve `ator:
  meta.ator`, conforme `rg -n "ator: meta\.ator"` no fonte congelado.
- Ausência de `ator` em parecer antigo continua representada como ausência; nenhuma autoria
  é inferida.
- A proposta não cria fallback, pois identidade não é dado que a ferramenta possa adivinhar.
- A recusa ocorre antes de calcular o destino, criar `research/revisoes/` ou escrever o
  parecer; os casos ausente, vazio e `true` deixam a fixture sem qualquer arquivo novo.

## Critério de aceitação

Após aplicação por ator autorizado:

```powershell
node --test --test-name-pattern="OP-108|OP-357" research/testes/operacao.test.js
npm run research:preflight
```

O primeiro comando deve provar: recusa direta sem ator; recusa da rota CLI com `--ator` nu,
código diferente de zero e nenhuma escrita; e round-trip exato do ator válido informado.
O segundo deve preservar a validade integral da camada.

## Limitação

Esta é uma proposta localizada, não um patch aplicado. A raiz temporária permanece apenas
na fixture; não se propõe nova opção pública para `criar`, migração retroativa ou reescrita
de parecer preexistente.
