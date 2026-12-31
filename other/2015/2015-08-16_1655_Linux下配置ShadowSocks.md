# Linux下配置ShadowSocks

2015-08-16 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1655/)

1、服务器端安装

``` text
echo "deb http://shadowsocks.org/debian squeeze main" >> /etc/apt/sources.list
sudo apt-get update
sudo apt-get install shadowsocks
```

如果你用的不是Debian，也可以用编译的方式（Server有Python、Node等等很多种） ，具体点 <a href="http://shadowsocks.cn/servers.html" rel="noopener noreferrer nofollow" target="_blank">这里</a> 。  
  
2、服务器端配置

``` text
sudo vim /etc/shadowsocks/config.json
```

形如：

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
  
最后启动

``` text
sudo /etc/init.d/shadowsocks start
```

3、客户端配置  
  
客户端支持Linux、Windows等，具体见 <a href="http://shadowsocks.cn/clients.html" rel="noopener noreferrer nofollow" target="_blank">这里</a> 。  
  
下面以Linux为例。

``` text
wget dl.chenyufei.info/shadowsocks/shadowsocks-local-linux64-1.1.3.gz
gunzip shadowsocks-local-linux64-1.1.3.gz
chmod a+x shadowsocks-local-linux64-1.1.3
```

然后运行客户端，配置要与<a href="http://www.ahlinux.com/server/" rel="noopener noreferrer nofollow" target="_blank">服务器</a>端设置的一致：

``` text
./shadowsocks-local-linux64-1.1.3 -d=true -k="服务器的密码" -m="aes-256-cfb" -l=8700 -p=服务器的端口 -s="服务器的ip"
```

如果运行成功会有提示，最后就是设置本地浏览器的代理就可以了。
