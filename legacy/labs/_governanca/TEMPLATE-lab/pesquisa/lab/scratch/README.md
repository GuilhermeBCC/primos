# Scratch

Scripts descartáveis de exploração e checkpoints incrementais. Um arquivo daqui
não sustenta promoção sozinho; evidência citada precisa ser promovida para um
artefato permanente, com comando e origem registrados na nota.

## Política de retenção

1. Enquanto a tarefa estiver `pendente`, `em execucao`, `concluida` ainda não
   processada ou `falhou` ainda não processada, **não apagar** scripts,
   checkpoints, manifests nem logs relacionados.
2. Antes de classificar timeout/falha, listar esta pasta por data e conferir o
   manifest, os checkpoints e a última linha do log.
3. Resultado parcial útil é copiado para `pesquisa/resultados/` (ou destino
   permanente declarado pelo lab) e citado na nota antes da limpeza.
4. A limpeza só pode ocorrer depois de o diretor registrar o desfecho da nota e
   a tarefa ficar terminal no ledger, preservando ao menos manifest, comando,
   checksums e caminhos dos artefatos promovidos.
5. Scripts de confirmação são permanentes e ficam em `<lab>/codigo/`, nunca aqui.
