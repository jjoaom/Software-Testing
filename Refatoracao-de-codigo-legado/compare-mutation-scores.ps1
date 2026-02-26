# Script para comparar scores de mutação entre js-jest e js-refactored

Write-Host "========================================" -ForegroundColor Cyan
Write-Host "TESTE DE MUTAÇÃO - COMPARAÇÃO" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

# Teste js-jest (código legado)
Write-Host "Executando testes de mutação em js-jest (código legado)..." -ForegroundColor Yellow
Set-Location "src\js-jest"
Remove-Item -Path ".stryker-tmp" -Recurse -Force -ErrorAction SilentlyContinue
Remove-Item -Path "mutation-report.html" -Force -ErrorAction SilentlyContinue
$jestOutput = npm run test:mutation 2>&1 | Out-String
Write-Host $jestOutput

# Extrair score do js-jest
if ($jestOutput -match "Mutation score\s+(\d+\.\d+)") {
    $jestScore = $Matches[1]
} else {
    $jestScore = "N/A"
}

Write-Host "`n========================================`n" -ForegroundColor Cyan

# Teste js-refactored (código refatorado)
Write-Host "Executando testes de mutação em js-refactored (código refatorado)..." -ForegroundColor Yellow
Set-Location "..\js-refactored"
Remove-Item -Path ".stryker-tmp" -Recurse -Force -ErrorAction SilentlyContinue
$refactoredOutput = npm run test:mutation 2>&1 | Out-String
Write-Host $refactoredOutput

# Extrair score do js-refactored
if ($refactoredOutput -match "Mutation score\s+(\d+\.\d+)") {
    $refactoredScore = $Matches[1]
} else {
    $refactoredScore = "N/A"
}

# Voltar ao diretório raiz
Set-Location "..\..\"

# Exibir comparação
Write-Host "`n========================================" -ForegroundColor Cyan
Write-Host "COMPARAÇÃO DOS RESULTADOS" -ForegroundColor Cyan
Write-Host "========================================`n" -ForegroundColor Cyan

Write-Host "Código Legado (js-jest):" -ForegroundColor Red
Write-Host "  Score de Mutação: $jestScore%" -ForegroundColor Red
Write-Host "  Relatório: src\js-jest\mutation-report.html`n" -ForegroundColor Gray

Write-Host "Código Refatorado (js-refactored):" -ForegroundColor Green
Write-Host "  Score de Mutação: $refactoredScore%" -ForegroundColor Green
Write-Host "  Relatório: src\js-refactored\mutation-report.html`n" -ForegroundColor Gray

if ($jestScore -ne "N/A" -and $refactoredScore -ne "N/A") {
    $improvement = [math]::Round([decimal]$refactoredScore - [decimal]$jestScore, 2)
    Write-Host "Melhoria: " -NoNewline
    if ($improvement -gt 0) {
        Write-Host "+$improvement%" -ForegroundColor Green
    } else {
        Write-Host "$improvement%" -ForegroundColor Red
    }
}

Write-Host "`n========================================`n" -ForegroundColor Cyan
