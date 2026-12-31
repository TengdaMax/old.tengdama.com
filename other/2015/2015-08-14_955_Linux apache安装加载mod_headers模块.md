# Linux apache安装加载mod\_headers模块

2015-08-14 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/955/)

今天为模块安装缓存插件WP Super Cache，需要用到apache的mod_headers模块。下面介绍如何安装加载mod_headers模块。  
1、进入httpd源码包下的目录modules/metadata。

``` text
cd /lamp/httpd-2.2.20/modules/metadata
```

2、执行ls \| grep mod_headers.命令，我们发现有  
mod_headers.c  
mod_headers.dep  
mod_headers.dsp  
mod_headers.exp  
mod_headers.mak  
这几个文件，我们需要的是mod_headers.c。  
3、执行安装命令。

``` text
/usr/local/apache/bin/apxs -i -a -c mod_headers.c
```

4、重启httpd服务

``` text
service httpd restart
```
