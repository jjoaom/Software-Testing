# Configuração do Stryker Mutator

## Instalação

As dependências já foram instaladas. Caso precise reinstalar:

```bash
npm install
```

## Executando Testes de Mutação

Para executar os testes de mutação:

```bash
npm run test:mutation
```

## Configuração

O arquivo `stryker.conf.json` contém a configuração do Stryker:

- **mutate**: Define quais arquivos serão mutados (todos em `src/**/*.js`, exceto testes)
- **testRunner**: Usa Jest como executor de testes
- **coverageAnalysis**: Analisa cobertura por teste
- **thresholds**: 
  - high: 80% (excelente)
  - low: 60% (aceitável)
  - break: 50% (mínimo - build falha se abaixo)
- **reporters**: Gera relatórios em HTML, texto e progresso

## Relatórios

Após executar, o relatório HTML estará disponível em:
- `reports/mutation/html/index.html`

## Interpretando Resultados

- **Killed**: Mutante detectado (bom!) ✓
- **Survived**: Mutante não detectado (ruim - teste fraco) ✗
- **No Coverage**: Código sem cobertura de testes
- **Timeout**: Teste demorou muito
- **Compile Error**: Mutação causou erro de compilação

## Score de Mutação

Score = (Killed / (Killed + Survived + No Coverage)) * 100

Um bom score é acima de 80%.
