@echo off
cd /d "%~dp0preview"
if not exist node_modules\read-excel-file call npm.cmd ci --ignore-scripts --no-fund --no-audit
node server.js --open
if errorlevel 1 pause
