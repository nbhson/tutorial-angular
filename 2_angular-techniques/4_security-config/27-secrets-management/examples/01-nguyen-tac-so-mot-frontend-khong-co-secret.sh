# 30 giây để "bẻ khóa" key giấu trong bundle
curl -s https://app.example.com/main.js | grep -oE "AIza[A-Za-z0-9_-]{30,}"
