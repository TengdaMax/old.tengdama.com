# Linux Apache安装加载mod\_deflate模块

2015-08-14 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/969/)

为了开启apache服务器中的gzip压缩功能，mod_deflate模块是必须安装加载的。现在介绍如何安装。  
1、进入到mod_deflate.c目录

``` text
cd /lamp/httpd-2.2.20/modules/filters
```

2、执行编译加载程序

``` text
/usr/local/apache/bin/apxs -i -a -c mod_deflate.c
```

3、重新启动httpd程序

``` text
service httpd restart
```

4、查看是否已经加载成功

``` text
httpd -M
```
