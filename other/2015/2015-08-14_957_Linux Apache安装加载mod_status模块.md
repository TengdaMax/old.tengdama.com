# Linux Apache安装加载mod\_status模块

2015-08-14 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/957/)

想要实时查看apache虚拟主机进程，我们需要加载mod_stauts模块支持。  
1、进入到mod_status.c目录

``` text
cd /lamp/httpd-2.2.20/modules/generators
```

2、执行编译加载程序

``` text
/usr/local/apache/bin/apxs -i -a -c mod_status.c
```

3、重新启动httpd程序

``` text
service httpd restart
```

4、查看是否已经加载成功

``` text
httpd -M
```
