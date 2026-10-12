---
id: bundle:ffc8831c-6b25-4d30-8e5c-d95e10802837:instrucoes
tipo_documento: operacao.briefing
estado_documental: final
autoria: Guilherme Farias Lima
gerado_por: agente-cientifico
bundle_id: bundle:ffc8831c-6b25-4d30-8e5c-d95e10802837
---

# Instrucoes

Ordem direta do dono (Guilherme) em 2026-10-11: 'pode seguir com as OPs abertas'; autoriza excecao a DEC-012 para esta tarefa de plataforma. Origem: OP-890 (ler inteira). Casos reais: T-228 A3/A5 e T-227, que precisaram de edicao manual em research/linhagens/psq/. Codigo e teste na outbox; quem instala e o integrador com conferencia de sha256 antes de cada escrita (modelo: T-230 e T-231 outbox/resultado.md secao 1). Nao alterar a ferramenta viva.

Use somente o bundle. Nao leia o repositorio nem escreva fora da outbox. Se faltar contexto, registre a lacuna sem pesquisar por conta propria.

### Montagem por cientifico-T238-s1 (etapa 0, 2026-10-11)

OBJETIVO UNICO: ferramenta NOVA e vizinha (nome proposto: sobrepor-nota.js), na outbox, que acrescenta
overlay datado a documento existente em fase preparada/validada, sem alterar 1 byte do corpo verbatim,
gravando entrada no .log.md, com teste automatizado. NAO alterar preparar-linhagem.js nem nenhum arquivo vivo:
o executor escreve so em research/tarefas/T-238/outbox/ (codigo/sobrepor-nota.js, codigo/sobrepor-nota.test.js,
tabelas/*.txt, resultado.md com instrucao de aplicacao: sha256 LF antes de cada escrita, modelo T-230 secao 1,
incluindo a linha nova em test/run.js ARQUIVOS). Quem instala e o revisor-integrador.
CRITERIO DE MORTE (da tarefa): falha se a rota alterar qualquer byte do corpo verbatim, ou nao gravar entrada
no .log.md, ou se algum teste existente passar a falhar (npm test inteiro antes e depois em copia).
MEDIR, nao concordar: (i) ida-e-volta nos CASOS REAIS congelados (PSQ artigo, PSQ RH, PSQ NP, C-020): remover do
arquivo atual o bloco inserido a mao, reaplicar com a ferramenta e exigir igualdade byte a byte com o atual;
(ii) fixtures sinteticos; (iii) tentativa de refutar: texto com CRLF, ancora ausente/duplicada, destino em fase
migrada, log ausente, digest do corpo mudado. Declarar o que a ida-e-volta NAO prova (a pre-imagem nao foi lida do git).
INTERACAO: T-237 altera a norma de superficies; esta tarefa nao a toca. Declarar a dependencia de norma
(FONTES-E-ESCRITA.md 2: legado = apenas overlay/relacao) como leitura.

### Reentrada (2026-10-12): RC-T-238 maior + OP-906
Corrigir o candidato na outbox: (1) fail-closed por allowlist explicita (research/linhagens/**/ em fase preparada ou validada com linha em propriedade.md; research/evidencias/brain/*/evidencia.md); recusar PAPEIS.md e outra norma, com teste; (2) guarda de fontes-legadas/ sem distincao de caixa; (3) recusar alvo que nao decodifica UTF-8 limpo. Mutacoes novas para os guardas; npm test em copia exclusiva; republicar sha256 no resultado.md secao 1. Nao alterar ferramenta viva.

## Equivalencias de caminhos legados

- `obsidian/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md` -> `fontes-legadas/brain/pesquisas/complexidade_np_bacias_crt/RESUMO.md` (sha256 `fe498dd27f33be3caf4e1e4a2efd6d5576e0209423a290dfeef9bd894f20d789`)
- `obsidian/brain/pesquisas/teoria_rh/artigo_final_primorial_dilation.md` -> `fontes-legadas/brain/pesquisas/teoria_rh/artigo_final_primorial_dilation.md` (sha256 `c56f85112d0464ff9459ad18da35da5118e254485bbc476cae33a44b0bc7bbc9`)
- `obsidian/brain/pesquisas/teoria_rh/RESUMO.md` -> `fontes-legadas/brain/pesquisas/teoria_rh/RESUMO.md` (sha256 `4254576d7225857d0f4533ef8e403c8680cf88cf91632bfd76dc89a842cbb7f5`)

Afirmacao sobre o estado do repositorio nomeia o comando que a produziu (AGENTS.md 2.10): o script que rodou, o grep, o teste que passou. Se veio de LER e nao de RODAR, escreva como leitura ('lendo X, parece que...'). Isso vale para o que voce apresenta como fato — o que um arquivo contem, o que uma ferramenta faz, se algo existe, se um defeito reproduz —, nao para juizo nem para hipotese declarada. Afirmacao sem comando e nao-verificada e nao sustenta conclusao.

Se o criterio de morte disparar durante a execucao, o executor NAO tenta levar a tarefa diretamente a falhou: entregue o resultado em resultado_entregue, declare que a medicao disparou e deixe o revisor-critico praticar a transicao terminal com --por-criterio-de-morte. Resultado negativo tambem passa por revisao.

Na entrega, responda por escrito: a estrutura abstrata deste resultado se aplica a outra frente? Responda sim ou nao. Se sim, registre a estrutura abstrata, as frentes candidatas, o custo real de testar e o risco de falsa analogia; transferencia gera hipotese, nao prova.
