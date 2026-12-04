# Reads the text of every PNG in a folder with the OCR that Windows 10 and 11 include (nothing to install). Used by ocr-case-pdfs.mjs.
param([string]$Dir,[string]$Out)
Add-Type -AssemblyName System.Runtime.WindowsRuntime
$null=[Windows.Media.Ocr.OcrEngine,Windows.Foundation,ContentType=WindowsRuntime]
$null=[Windows.Graphics.Imaging.BitmapDecoder,Windows.Foundation,ContentType=WindowsRuntime]
$null=[Windows.Storage.StorageFile,Windows.Storage,ContentType=WindowsRuntime]
$null=[Windows.Storage.Streams.RandomAccessStream,Windows.Storage.Streams,ContentType=WindowsRuntime]
$asTask=([System.WindowsRuntimeSystemExtensions].GetMethods()|Where-Object{$_.Name -eq 'AsTask' -and $_.GetParameters().Count -eq 1 -and $_.GetParameters()[0].ParameterType.Name -eq 'IAsyncOperation`1'})[0]
function Await($op,$type){$t=$asTask.MakeGenericMethod($type).Invoke($null,@($op));$t.Wait(-1)|Out-Null;$t.Result}
$engine=[Windows.Media.Ocr.OcrEngine]::TryCreateFromUserProfileLanguages()
$res=@()
foreach($f in (Get-ChildItem $Dir -Filter *.png|Sort-Object Name)){
  $file=Await ([Windows.Storage.StorageFile]::GetFileFromPathAsync($f.FullName)) ([Windows.Storage.StorageFile])
  $stream=Await ($file.OpenAsync([Windows.Storage.FileAccessMode]::Read)) ([Windows.Storage.Streams.IRandomAccessStream])
  $dec=Await ([Windows.Graphics.Imaging.BitmapDecoder]::CreateAsync($stream)) ([Windows.Graphics.Imaging.BitmapDecoder])
  $bmp=Await ($dec.GetSoftwareBitmapAsync()) ([Windows.Graphics.Imaging.SoftwareBitmap])
  $r=Await ($engine.RecognizeAsync($bmp)) ([Windows.Media.Ocr.OcrResult])
  $lines=@($r.Lines|ForEach-Object{$ws=$_.Words;$x=($ws|ForEach-Object{$_.BoundingRect.X}|Measure-Object -Minimum).Minimum;$y=($ws|ForEach-Object{$_.BoundingRect.Y}|Measure-Object -Minimum).Minimum;$b=($ws|ForEach-Object{$_.BoundingRect.Y+$_.BoundingRect.Height}|Measure-Object -Maximum).Maximum;$xr=($ws|ForEach-Object{$_.BoundingRect.X+$_.BoundingRect.Width}|Measure-Object -Maximum).Maximum;[pscustomobject]@{t=$_.Text;x=[int]$x;y=[int]$y;b=[int]$b;r=[int]$xr}})
  $res+=[pscustomobject]@{page=$f.Name;lines=$lines}
}
$res|ConvertTo-Json -Depth 4|Set-Content -Encoding UTF8 $Out
