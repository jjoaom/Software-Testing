# Comparação de Testes de Mutação - Stryker

## Resumo Executivo

Este relatório compara os resultados dos testes de mutação executados com o Stryker entre o código legado e o código refatorado do projeto Gilded Rose.

---

## 📊 Resultados Comparativos

| Métrica | Código Legado (js-jest) | Código Refatorado (js-refactored) | Melhoria |
|---------|-------------------------|-----------------------------------|----------|
| **Score de Mutação** | **5.66%** | **59.04%** | **+53.38%** |
| Total de Mutantes | 106 | 166 | +60 |
| Mutantes Mortos (Killed) | 6 | 98 | +92 |
| Mutantes Sobreviventes (Survived) | 42 | 32 | -10 |
| Sem Cobertura (No Coverage) | 58 | 36 | -22 |
| Cobertura de Mutantes Testados | 12.50% | 75.38% | **+62.88%** |

---

## 🎯 Análise Detalhada

### Código Legado (js-jest)
- **Score Total: 5.66%** ❌
- **Apenas 6 mutantes detectados** de 106 gerados
- **42 mutantes sobreviveram** - indicando lógica não testada
- **58 mutantes sem cobertura** - código não executado pelos testes
- **Apenas 1 teste simples** que verifica o nome do item

**Problemas Identificados:**
- Cobertura de testes extremamente baixa
- Lógica complexa com muitas condições aninhadas não testadas
- Comportamentos especiais (Aged Brie, Backstage Passes, Sulfuras, Conjured) sem testes
- Regras de negócio críticas não verificadas

### Código Refatorado (js-refactored)
- **Score Total: 59.04%** ✅ (10x melhor)
- **98 mutantes detectados** de 166 gerados
- **32 mutantes sobreviveram** (redução de 24% comparado ao legado)
- **36 mutantes sem cobertura** (redução de 38% comparado ao legado)
- **23 testes abrangentes** cobrindo múltiplos cenários

**Melhorias Alcançadas:**
- Cobertura de testes de 75.38% dos mutantes testáveis
- Testes para cada tipo de item (Normal, Aged Brie, Sulfuras, Backstage Passes, Conjured)
- Testes de validação de entrada
- Testes de casos extremos (quality = 0, quality = 50, sellIn = 0)
- Testes de integração simulando 30 dias

---

## 📈 Visualização da Melhoria

```
Código Legado:     █ 5.66%
Código Refatorado: ███████████████████████████████████████████████████████████ 59.04%
```

**Melhoria de 10.4x no score de mutação**

---

## 🔍 Tipos de Mutantes Sobreviventes

### No Código Refatorado (32 sobreviventes):

1. **Validações de entrada** - 10 mutantes
   - Alterações em mensagens de erro
   - Condições de validação de string/número

2. **Lógica de negócio edge cases** - 12 mutantes
   - Operadores de comparação (`<` vs `<=`)
   - Condições de limite (6 dias, 11 dias)
   - Lógica de multiplicador Conjured

3. **Otimizações de estratégia** - 10 mutantes
   - Verificações de cache de estratégias
   - Condições de factory pattern

---

## 💡 Recomendações

### Para Melhorar o Score Acima de 60%:

1. **Adicionar testes para edge cases de comparação:**
   ```javascript
   - Testar sellIn exatamente em 0, -1
   - Testar quality exatamente em 50, 49
   - Testar Backstage passes exatamente em 6, 11 dias
   ```

2. **Testar mensagens de erro específicas:**
   ```javascript
   expect(() => new Item(123, 5, 10)).toThrow('Item name must be a non-empty string');
   ```

3. **Adicionar testes para o padrão Strategy:**
   - Testar cache de estratégias
   - Testar detecção de items Conjured com diferentes prefixos

4. **Testar validação Number.isInteger:**
   - Passar valores decimais para sellIn e quality

---

## 📁 Relatórios HTML

Os relatórios detalhados em HTML podem ser encontrados em:

- **Código Legado:** `src/js-jest/mutation-report.html`
- **Código Refatorado:** `src/js-refactored/reports/mutation/mutation.html`

Abra esses arquivos no navegador para visualização interativa dos mutantes.

---

## ✅ Conclusão

A refatoração do código Gilded Rose resultou em uma **melhoria dramática de 53.38 pontos percentuais** no score de mutação, demonstrando:

1. ✅ **Código mais testável** através do padrão Strategy
2. ✅ **Cobertura de testes 10x maior**
3. ✅ **Detecção de bugs** significativamente melhorada
4. ✅ **Qualidade de código** superior
5. ✅ **Manutenibilidade** aprimorada

O score de 59.04% está muito próximo do limiar "bom" de 60%, e com as recomendações implementadas, pode facilmente ultrapassar 70-80%.

---

**Data da Análise:** 8 de dezembro de 2025  
**Ferramenta:** Stryker Mutator v8.0.0  
**Test Runner:** Jest v29.7.0
