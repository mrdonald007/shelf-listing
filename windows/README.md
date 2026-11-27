# Try Shelf on Windows

These scripts run Shelf on your own PC with nginx for Windows, so you can see it before putting it on a server. Only your PC can open it.

1. Download nginx for Windows from https://nginx.org/en/download.html (under **Stable version**, the **nginx/Windows** zip).
2. Unzip it into this `windows` folder and rename the new folder (for example `nginx-1.30.0`) to `nginx`, so that `windows\nginx\nginx.exe` exists.
3. In CMD, run `start.cmd` with the folder you want to list:
   ```
   windows\start.cmd "C:\Users\you\Videos"
   ```
   Your browser opens http://localhost:8080.
4. To stop it, run `windows\stop.cmd`.

If port 8080 is already in use, change `8080` in `nginx-template.conf` and start again.
