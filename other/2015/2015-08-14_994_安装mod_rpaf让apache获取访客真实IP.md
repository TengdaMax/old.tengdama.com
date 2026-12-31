# 安装mod\_rpaf让apache获取访客真实IP

2015-08-14 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/994/)

mod_rpaf是apache的一个模块，目的是为了获取访客的真实IP，下面是安装方法：

``` text
wget http://stderr.net/apache/rpaf/download/mod_rpaf-0.6.tar.gz
tar xvfz mod_rpaf-0.6.tar.gz
cd mod_rpaf-0.6
/usr/local/apache/bin/apxs -i -c -n mod_rpaf-2.0.so mod_rpaf-2.0.c
```

安装好了之后，需要对httpd.conf文件进行配置。  
1、在httpd.conf加入如下代码：

``` text
<IfModule mod_rpaf.c>
RPAFenable On
RPAFsethostname On
RPAFproxy_ips 127.0.0.1
RPAFheader X-Forwarded-For
</IfModule>
```

加载模块代码：

``` text
LoadModule rpaf_module   modules/mod_rpaf-2.0.so
```

2、并定义日志格式

``` text
LogFormat "%{X-Forwarded-For}i %l %u %t \"%r\" %>s %b \"%{Referer}i\" \"%{User-Agent}i\"" varnishcombined
```

3、以后可以使用如下代码启用此格式的日志：

``` text
CustomLog "/home/wwwlogs/$domain.log" varnishcombined
```
