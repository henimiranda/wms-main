@echo off
title Install Laravel & WMS Backend

:: Pindah ke folder tempat file bat ini berada (Mencegah salah direktori)
cd /d "%~dp0"

echo =======================================================
echo Menghapus file lock lama yang konflik...
echo =======================================================
del composer.lock /f /q

:: Mematikan semua sistem audit bawaan Composer
set COMPOSER_NO_AUDIT=1
set COMPOSER_AUDIT=0

echo.
echo =======================================================
echo Memulai proses instalasi Laravel (Mendownload isi vendor)
echo Harap bersabar, proses ini butuh waktu beberapa menit...
echo =======================================================
echo.

C:\xampp\php\php.exe ..\composer.phar update -W --ignore-platform-reqs --no-audit

IF %ERRORLEVEL% NEQ 0 (
    echo.
    echo =======================================================
    echo ERROR: Instalasi Composer gagal! 
    echo Silakan screenshot tulisan error di atas dan kirimkan ke saya.
    echo =======================================================
    pause
    exit /b
)

echo.
echo =======================================================
echo Instalasi selesai! Sekarang mencoba migrasi database...
echo Pastikan MySQL di XAMPP sudah menyala.
echo =======================================================
echo.

C:\xampp\php\php.exe artisan migrate

echo.
echo =======================================================
echo Menyalakan Server Backend (Mesin Data) di Port 8000...
echo JANGAN TUTUP JENDELA INI JIKA INGIN MENGAKSES WEBSITE
echo =======================================================
echo.

C:\xampp\php\php.exe artisan serve --port=8000

pause
