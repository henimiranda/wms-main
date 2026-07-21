@echo off
title Menyalakan Tampilan Website (Frontend)
cd /d "%~dp0"

echo =======================================================
echo Mendownload perlengkapan tampilan website...
echo =======================================================
call npm install

echo.
echo =======================================================
echo Menyalakan Website!
echo Tunggu beberapa detik, lalu buka browser dan masuk ke:
echo http://localhost:8001
echo =======================================================
echo.
call npm run dev

pause
