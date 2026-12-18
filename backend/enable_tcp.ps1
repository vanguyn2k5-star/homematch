$instances = Get-ItemProperty 'HKLM:\SOFTWARE\Microsoft\Microsoft SQL Server\Instance Names\SQL'
foreach ($prop in $instances.psobject.properties) {
    if ($prop.Name -notmatch 'PSPath|PSParentPath|PSChildName|PSDrive|PSProvider') {
        $instName = $prop.Value
        Write-Host "Found instance: $instName"
        
        $tcpPath = "HKLM:\SOFTWARE\Microsoft\Microsoft SQL Server\$instName\MSSQLServer\SuperSocketNetLib\Tcp"
        Set-ItemProperty -Path $tcpPath -Name 'Enabled' -Value 1 -ErrorAction SilentlyContinue
        
        $ipAllPath = "$tcpPath\IPAll"
        Set-ItemProperty -Path $ipAllPath -Name 'TcpPort' -Value '1433' -ErrorAction SilentlyContinue
        Set-ItemProperty -Path $ipAllPath -Name 'TcpDynamicPorts' -Value '' -ErrorAction SilentlyContinue
        
        Write-Host "Restarting service MSSQL`$($prop.Name)..."
        Restart-Service -Name "MSSQL`$($prop.Name)" -Force -ErrorAction SilentlyContinue
        Restart-Service -Name 'MSSQLSERVER' -Force -ErrorAction SilentlyContinue
    }
}
Write-Host "Done."
