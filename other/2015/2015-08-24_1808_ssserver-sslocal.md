# ssserver-sslocal

2015-08-24 · 网络技术 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1808/)

## ssserver

``` text
{ 
  "server":"127.0.0.1",                                     
  "server_port":8388,
  "local_port":1080,
  "password":"barfoo!",
  "timeout":60,
  "method":null
}
```

除了method改成”aes-256-cfb” 、ip改成服务器的ip外，其他根据需要自己修改就可以了。

## sslocal

``` text
sslocal -s server_ip -p server_port -l 1080 -k password -t 600 -m aes-256-cfb
```
