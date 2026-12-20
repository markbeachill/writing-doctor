@echo off
setlocal
pushd "%~dp0..\.."
where node >nul 2>nul || goto :missing
where python >nul 2>nul || goto :missing
if exist "desktop\prepare.py" if exist "desktop\ui\model.js" (
  python desktop\prepare.py
  if errorlevel 1 goto :failed
)
python tools\label-review\map.py --check
if errorlevel 1 goto :failed
if not exist "tools\label-review\node_modules\playwright-core\package.json" (
  call npm ci --prefix tools\label-review --ignore-scripts --no-audit --no-fund
  if errorlevel 1 goto :failed
)
node tools\label-review\run.mjs %*
if errorlevel 1 goto :failed
if "%~1"=="" start "" "Label review\index.html"
popd
exit /b 0
:missing
echo Install Python 3 and Node.js 22 or later.
:failed
echo Review failed. See the messages above and any gallery path printed.
popd
pause
exit /b 1
