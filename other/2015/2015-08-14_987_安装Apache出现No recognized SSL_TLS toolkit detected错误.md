# 安装Apache出现No recognized SSL/TLS toolkit detected错误

2015-08-14 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/987/)

使用

``` text
./configure --enable-ssl --enable-so
```

安装apache的时候出现No recognized SSL/TLS toolkit detected错误  
这是由于缺少ssl lib库导致，yum安装即可。

``` text
yum -y install openssl openssl-devel
```
