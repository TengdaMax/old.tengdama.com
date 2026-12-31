# 使用nginx Limit Requests模块限制单个IP请求速率

2015-08-14 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1062/)

此模块可以限制单个客户端发送请求的速率。  
示例配置:

``` text
http {
    limit_req_zone  $binary_remote_addr  zone=one:10m   rate=1r/s;

    ...

    server {

        ...

location ~ .*\.(php|php5)?$
    {
       limit_req   zone=one  burst=5 nodelay;
        fastcgi_pass unix:/tmp/php-cgi-www.centos.bz.sock;
        fastcgi_index index.php;
        include fcgi.conf;
    }
...
    }
```

此示例配置是指限制单个客户端请求php动态文件的速率是每秒一个请求，峰值是5个请求。
