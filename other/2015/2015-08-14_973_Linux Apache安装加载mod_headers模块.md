# Linux Apache安装加载mod\_headers模块

2015-08-14 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/973/)

mod_headers模块用于控制和修改HTTP请求头和应答头，今天安装wp super cache缓存插件需要用到这个模块。  
1、进入到mod_headers.c目录

``` text
cd /lamp/httpd-2.2.20/modules/metadata/
```

2、执行编译加载程序

``` text
/usr/local/apache/bin/apxs -i -a -c mod_headers.c
```

3、重新启动httpd程序

``` text
service httpd restart
```

4、查看是否已经加载成功

``` text
httpd -M
```
