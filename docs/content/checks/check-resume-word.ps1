param([string]$OutputDirectory = '.tmp/resume-format-check/word')
$ErrorActionPreference = 'Stop'
$workspace = Split-Path $PSScriptRoot -Parent
$workspace = Split-Path $workspace -Parent
$workspace = Split-Path $workspace -Parent
$output = Join-Path $workspace $OutputDirectory
New-Item -ItemType Directory -Force -Path $output | Out-Null
$word = $null
$document = $null
$results = @()
try {
    # This is a dedicated hidden automation instance; only generated files open.
    $word = New-Object -ComObject Word.Application
    $word.Visible = $false
    $word.DisplayAlerts = 0
    foreach ($family in @('classic', 'engineering', 'professional')) {
        foreach ($length in @('short', 'long')) {
            $document = $word.Documents.Open((Join-Path $workspace "client/public/resume-templates/prepstack-$family.docx"))
            $replacement = if ($length -eq 'short') { 'Sample Learner' } else { 'Sample Learner With A Deliberately Longer Name' }
            $changed = $document.Content.Find.Execute('[Your Name]', $false, $false, $false, $false, $false, $true, 1, $false, $replacement, 2)
            if (-not $changed) { throw 'Name placeholder was not editable.' }
            $longContribution = 'Implemented server-side record ownership checks with integration tests for missing login, another user and invalid input; documented the local setup and the limits of the tests.'
            if ($length -eq 'long') {
                $document.Content.Find.Execute('[Your contribution and an actual result or purpose]', $false, $false, $false, $false, $false, $true, 1, $false, $longContribution, 2) | Out-Null
                $document.Content.Find.Execute('[Specific contribution, method and actual result or purpose]', $false, $false, $false, $false, $false, $true, 1, $false, $longContribution, 2) | Out-Null
                $document.Content.Find.Execute('[Feature or change you delivered and the purpose it served]', $false, $false, $false, $false, $false, $true, 1, $false, $longContribution, 2) | Out-Null
            }
            $base = Join-Path $output "$family-$length"
            $document.SaveAs2("$base.docx", 16)
            $document.ExportAsFixedFormat("$base.pdf", 17)
            $pages = $document.ComputeStatistics(2)
            $results += [pscustomobject]@{ family = $family; variant = $length; nameReplaced = $changed; pages = $pages; docx = "$family-$length.docx"; pdf = "$family-$length.pdf" }
            $document.Close(0)
            $document = $null
        }
    }
    $results | ConvertTo-Json | Set-Content -LiteralPath (Join-Path $output 'word-results.json')
    $results | Format-Table family,variant,nameReplaced,pages
} finally {
    if ($document) { $document.Close(0) }
    if ($word) { $word.Quit() }
}
