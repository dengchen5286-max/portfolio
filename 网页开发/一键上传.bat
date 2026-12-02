@echo off
chcp 936 >nul
title 上传作品集到 GitHub
cd /d "%~dp0"

echo.
echo ==================================================
echo    正在把你的作品集上传到 GitHub
echo ==================================================
echo.

git remote remove origin >nul 2>&1
git remote add origin https://github.com/dengcheng5286-max/portfolio.git

echo 接下来会弹出浏览器窗口，
echo 请用你的 GitHub 账号登录，然后点「授权 / Authorize」。
echo.
echo 准备好后，按任意键继续...
pause >nul

echo.
echo 正在上传...
echo.

git push -u origin main

echo.
if %errorlevel%==0 (
  echo ==================================================
  echo    上传成功！
  echo ==================================================
  echo.
  echo 接下来最后一步：开启网页服务
  echo   1. 打开 https://github.com/dengcheng5286-max/portfolio
  echo   2. 点顶部的 Settings
  echo   3. 左边菜单找 Pages
  echo   4. Source 选 Deploy from a branch
  echo   5. Branch 选 main，右边选 / (root)
  echo   6. 点 Save，等 1-2 分钟
  echo.
  echo 你的网址就是：
  echo   https://dengcheng5286-max.github.io/portfolio/
) else (
  echo ==================================================
  echo    上传失败
  echo ==================================================
  echo.
  echo 请把上面的红色报错文字截图发给我。
)
echo.
echo 按任意键关闭...
pause >nul