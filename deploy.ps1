<#
  U-AIM APP 公開スクリプト(ロリポップ FTP)
  このフォルダの中身を、サーバーの /app に上げます。変更があったファイルだけ送ります。
  - 削除はしません(サーバー上のファイルを消す処理はありません)
  - パスワードはこのスクリプトに書きません。実行時に入力します
  使い方: deploy.bat をダブルクリック。 まず確認だけなら: powershell -File deploy.ps1 -DryRun
#>
param(
  [string]$FtpHost = 'ftp.peco.digick.jp',
  [string]$User = 'digick.jp-peco',
  [string]$RemoteDir = '/app',
  [switch]$DryRun,   # 送るファイルの一覧だけ表示(接続しません)
  [switch]$All,      # 変更の有無にかかわらず全部送る
  [switch]$NoTls     # 暗号化なしのFTPで送る(非推奨。FTPSに接続できないときだけ)
)
$ErrorActionPreference = 'Stop'
[Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12

$root = $PSScriptRoot
$skipNames = @('deploy.ps1', 'deploy.bat', 'README.txt')
$manifestPath = Join-Path $root '.deploy-manifest.json'
$credFile = Join-Path $env:USERPROFILE '.uaim-ftp.cred'
$target = "$FtpHost$RemoteDir"

# 安全確認: 送り先は /app のような1階層以上のフォルダだけ(ルートは禁止)
if ($RemoteDir -notmatch '^/[A-Za-z0-9_-]+(/[A-Za-z0-9_-]+)*$') {
  Write-Host "送り先フォルダが不正です: $RemoteDir" -ForegroundColor Red; exit 1
}

# ---- 送るファイルの一覧 ----
$items = @()
Get-ChildItem -Path $root -Recurse -File | ForEach-Object {
  $rel = $_.FullName.Substring($root.Length + 1).Replace('\', '/')
  if ($skipNames -contains $rel) { return }
  if ($_.Name.StartsWith('.')) { return }
  $items += [pscustomobject]@{ Rel = $rel; Full = $_.FullName; Hash = (Get-FileHash -Algorithm SHA256 -Path $_.FullName).Hash }
}

$old = @{}
if ((-not $All) -and (Test-Path $manifestPath)) {
  try {
    $obj = Get-Content $manifestPath -Raw | ConvertFrom-Json
    if ($obj.__target -eq $target) { $obj.PSObject.Properties | ForEach-Object { $old[$_.Name] = $_.Value } }
  } catch { $old = @{} }
}
$todo = @($items | Where-Object { $old[$_.Rel] -ne $_.Hash })

Write-Host "送り先: ftp://$FtpHost$RemoteDir  (ユーザー: $User)"
Write-Host ("全 {0} ファイル中、送るのは {1} ファイル" -f $items.Count, $todo.Count)
if ($todo.Count -eq 0) { Write-Host '変更はありません。公開済みの内容と同じです。'; exit 0 }
$todo | ForEach-Object { Write-Host "  $($_.Rel)" }
if ($DryRun) { Write-Host '(-DryRun: 接続せずに終了します)'; exit 0 }

# ---- パスワード ----
function Get-Pass {
  if ($env:UAIM_FTP_PASS) { return $env:UAIM_FTP_PASS }
  if (Test-Path $credFile) {
    try {
      $s = Get-Content $credFile | ConvertTo-SecureString
      $script:FromSaved = $true
      return [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($s))
    } catch { Write-Host '保存済みのパスワードを読めませんでした。入力し直してください。' }
  }
  $sec = Read-Host "FTPパスワード ($User)" -AsSecureString
  $plain = [Runtime.InteropServices.Marshal]::PtrToStringAuto([Runtime.InteropServices.Marshal]::SecureStringToBSTR($sec))
  $ans = Read-Host 'このPCにパスワードを暗号化して保存しますか? 次回から入力が不要になります (y/N)'
  if ($ans -match '^[yY]') { $script:SaveSecure = $sec }   # 接続できてから保存する(間違いを保存しないため)
  return $plain
}
$script:FromSaved = $false
$script:SaveSecure = $null
$script:Pass = Get-Pass

# ---- FTP 操作 ----
function New-Req([string]$path, [string]$method) {
  $req = [Net.FtpWebRequest]::Create("ftp://$FtpHost$path")
  $req.Method = $method
  $req.Credentials = New-Object Net.NetworkCredential($User, $script:Pass)
  $req.EnableSsl = (-not $NoTls)
  $req.UsePassive = $true
  $req.UseBinary = $true
  $req.KeepAlive = $false
  return $req
}
$madeDirs = @{}
function Ensure-Dir([string]$path) {
  if ($madeDirs.ContainsKey($path)) { return }
  try {
    $resp = (New-Req $path ([Net.WebRequestMethods+Ftp]::MakeDirectory)).GetResponse(); $resp.Close()
  } catch [Net.WebException] {
    $r = $_.Exception.Response
    # 550 = すでに存在する場合など。それ以外は本当のエラー
    if ($null -eq $r -or $r.StatusCode -ne [Net.FtpStatusCode]::ActionNotTakenFileUnavailable) { throw }
  }
  $madeDirs[$path] = $true
}
function Send-File([string]$local, [string]$remote) {
  $req = New-Req $remote ([Net.WebRequestMethods+Ftp]::UploadFile)
  $bytes = [IO.File]::ReadAllBytes($local)
  $req.ContentLength = $bytes.Length
  $st = $req.GetRequestStream(); $st.Write($bytes, 0, $bytes.Length); $st.Close()
  $resp = $req.GetResponse(); $resp.Close()
}

# ---- サーバー証明書の確認(証明書ピン留め) ----
# 通常の検証に通らない証明書は、あなたが内容を見て「信頼する」と答えたものだけを許可し、
# 以後はその証明書(指紋)に一致するときだけ接続します。検証を丸ごとオフにはしません。
# 証明書の確認はパスワードを送る前に行われるので、信頼しない場合にパスワードは送信されません。
Add-Type -TypeDefinition @"
using System;
using System.Net.Security;
using System.Security.Cryptography.X509Certificates;
public static class UaimCertPin {
  public static string Pinned = "";
  public static string LastThumb = "";
  public static string LastInfo = "";
  public static bool Check(object sender, X509Certificate cert, X509Chain chain, SslPolicyErrors errors) {
    X509Certificate2 c = new X509Certificate2(cert);
    LastThumb = c.Thumbprint;
    LastInfo = "Subject: " + c.Subject + "\n  Issuer: " + c.Issuer + "\n  Valid until: " + c.NotAfter.ToString("yyyy-MM-dd") + "\n  Check result: " + errors;
    if (errors == SslPolicyErrors.None) return true;
    return Pinned.Length > 0 && String.Equals(Pinned, c.Thumbprint, StringComparison.OrdinalIgnoreCase);
  }
}
"@
[Net.ServicePointManager]::ServerCertificateValidationCallback = [Delegate]::CreateDelegate([Net.Security.RemoteCertificateValidationCallback], [UaimCertPin].GetMethod('Check'))
$pinFile = Join-Path $env:USERPROFILE '.uaim-ftp.pin'
$hadPin = $false
if (Test-Path $pinFile) {
  $pl = (Get-Content $pinFile -Raw).Trim().Split("`t")
  if ($pl.Length -eq 2 -and $pl[0] -eq $FtpHost) { [UaimCertPin]::Pinned = $pl[1]; $hadPin = $true }
}

# ---- 接続テスト ----
function Test-FtpLogin {
  $resp = (New-Req $RemoteDir ([Net.WebRequestMethods+Ftp]::ListDirectory)).GetResponse(); $resp.Close()
}
$connected = $false
$msg = ''
try { Test-FtpLogin; $connected = $true }
catch {
  $msg = $_.Exception.Message
  if (($msg -match 'certificate') -and ([UaimCertPin]::LastThumb.Length -gt 0)) {
    Write-Host ''
    Write-Host 'サーバー証明書が、通常の検証に通りませんでした。内容:' -ForegroundColor Yellow
    Write-Host ('  ' + [UaimCertPin]::LastInfo)
    Write-Host ('  Fingerprint: ' + [UaimCertPin]::LastThumb)
    if ($hadPin) {
      Write-Host '前回信頼した証明書と違います。サーバー側で更新された場合もありますが、第三者が割り込んでいる可能性もあります。' -ForegroundColor Red
    } else {
      Write-Host 'ロリポップの共用サーバーでは、接続先の名前と証明書の名前が一致しないことがあります。Subject/Issuer がロリポップ(GMO)のものか確認してください。'
    }
    $a = Read-Host 'この証明書を信頼して続けますか? 以後はこの証明書だけを許可します (y/N)'
    if ($a -match '^[yY]') {
      [UaimCertPin]::Pinned = [UaimCertPin]::LastThumb
      Set-Content -Path $pinFile -Value ($FtpHost + "`t" + [UaimCertPin]::LastThumb)
      try { Test-FtpLogin; $connected = $true } catch { $msg = $_.Exception.Message }
    }
  }
}
if (-not $connected) {
  Write-Host "接続できませんでした: $msg" -ForegroundColor Red
  if ($script:FromSaved -and ($msg -match '530') -and (Test-Path $credFile)) {
    Remove-Item $credFile -Force
    Write-Host '保存していたパスワードを削除しました。もう一度実行して、正しいパスワードを入力してください。' -ForegroundColor Yellow
  }
  Write-Host 'パスワード違い、または暗号化(FTPS)の設定の問題の可能性があります。'
  Write-Host '暗号化なしで試すなら: powershell -File deploy.ps1 -NoTls  (パスワードが平文で流れるので非推奨)'
  exit 1
}
if ($null -ne $script:SaveSecure) {
  $script:SaveSecure | ConvertFrom-SecureString | Set-Content $credFile
  Write-Host "接続できたので、パスワードを保存しました: $credFile (このPCのこのユーザーでだけ復号できます。消せば元に戻ります)"
}

# ---- アップロード ----
$done = 0
try {
  foreach ($it in $todo) {
    $parts = $it.Rel.Split('/')
    $dir = $RemoteDir
    for ($i = 0; $i -lt $parts.Length - 1; $i++) { $dir = "$dir/$($parts[$i])"; Ensure-Dir $dir }
    Send-File $it.Full "$RemoteDir/$($it.Rel)"
    $old[$it.Rel] = $it.Hash
    $done++
    Write-Host "  送信 OK: $($it.Rel)"
  }
  Write-Host "完了: $done ファイルを公開しました。" -ForegroundColor Green
  Write-Host '  https://app.u-aim.com/'
} catch {
  Write-Host "途中で失敗しました: $($_.Exception.Message)" -ForegroundColor Red
  Write-Host "(ここまでに送れたのは $done ファイル。もう一度実行すると残りだけ送ります)"
  exit 1
} finally {
  $out = [ordered]@{ __target = $target }
  foreach ($k in $old.Keys) { if ($k -ne '__target') { $out[$k] = $old[$k] } }
  $out | ConvertTo-Json | Set-Content -Path $manifestPath -Encoding UTF8
}
