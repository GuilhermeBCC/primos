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

Aplicar somente em `research/ferramentas/revisao-critica.js`. A proposta não muda schema,
severidade, estado, roteamento, destino do parecer ou documentos já existentes.

## Mudanças propostas

1. No início de `criar(options)`, depois de validar `--alvo`, obter e exigir a identidade:

   ```js
   const ator = String(options.ator || "").trim();
   if (!ator) throw new Error("--ator obrigatorio: quem responde por este parecer");
   ```

2. No front matter montado por `criar`, persistir exatamente o valor validado, junto aos
   campos que identificam o parecer:

   ```js
   `ator: ${ator}`,
   ```

3. Na linha de uso da rota, tornar a obrigatoriedade visível:

   ```text
   criar    --alvo C-043 --severidade bloqueante|maior|menor --titulo T --ator <voce> [--origem O]
   ```

## Invariantes preservadas

- `SEVERIDADES`, `ESTADOS`, `alvoCobre`, `bloqueios` e `encerrar` não mudam.
- `varrerPareceres` continua sendo o único parser do formato e já devolve `ator:
  meta.ator`, conforme `rg -n "ator: meta\.ator"` no fonte congelado.
- Ausência de `ator` em parecer antigo continua representada como ausência; nenhuma autoria
  é inferida.
- A proposta não cria fallback, pois identidade não é dado que a ferramenta possa adivinhar.

## Critério de aceitação

Após aplicação por ator autorizado:

```powershell
node --test --test-name-pattern="OP-108" research/testes/operacao.test.js
npm run research:preflight
```

O primeiro comando deve provar recusa sem ator e round-trip exato do ator informado. O
segundo deve preservar a validade integral da camada.

## Limitação

Esta é uma proposta localizada, não um patch aplicado. A forma de isolar o diretório de
saída no teste deve permanecer apenas na fixture; não se propõe uma nova opção pública para
`criar`.
