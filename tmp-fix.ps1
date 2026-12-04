$path='src/app/_shared/casos/data.ts'
$c = Get-Content $path -Raw
$c = [regex]::Replace($c, '(?m)^\s*stack: \[[^\r\n]+\],\r?\n', '')
Set-Content $path -Value $c -NoNewline
'updated'
