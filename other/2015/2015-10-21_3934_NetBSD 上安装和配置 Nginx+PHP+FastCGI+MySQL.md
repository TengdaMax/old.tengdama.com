# NetBSD 上安装和配置 Nginx+PHP+FastCGI+MySQL

2015-10-21 · 数据库 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/3934/)

## 下载 pkgsrc

The NetBSD Packages Collection (pkgsrc) 是 NetBSD 下的基于源码的软件包管理系统，不同于 Debian/Ubuntu 上的 apt-get，pkgsrc 是基于源代码的方式管理软件包的，有点像 Gentoo 里面的 emerge 系统。pkgsrc 有三个分支，HEAD、pkgsrc-yyyyQqq 和 pkgsrc-wip，前两个是 pkgsrc 项目组的正式分支。我们在这里使用 pkgsrc-yyyyQqq（季度分支），下载和解压 pkgsrc 并放到合适的目录：

``` text
# ftp ftp://ftp.NetBSD.org/pub/pkgsrc/pkgsrc-2010Q2/pkgsrc-2010Q2.tar.bz2
# tar jxvf pkgsrc-2010Q2.tar.bz2
# mv pkgsrc /usr/
```

## 安装 Nginx+PHP+FastCGI+MySQL

编译和安装 PHP，注意编译 PHP 的时候需要加上 fastcgi 说明，这样 PHP 编译才会把 FastCGI 部分编译进去：

``` text
# vi /etc/mk.conf
PKG_OPTIONS.php = fastcgi

# cd /usr/pkgsrc/lang/php5
# make install clean clean-depends
```

配置 PHP：

``` text
# /usr/pkg/etc/php.ini
cgi.fix_pathinfo=1
```

编译和安装 FastCGI：

``` text
# cd /usr/pkgsrc/www/spawn-fcgi/
# make install clean clean-depends
```

编译和安装 Nginx：

``` text
# cd /usr/pkgsrc/www/nginx
# make install clean clean-depends
```

配置 Nginx：

``` text
# cp /usr/pkg/share/examples/rc.d/nginx /etc/rc.d/
# vi /usr/pkg/etc/nginx/nginx.conf
location / {
            root   share/examples/nginx/html;
            index  index.html index.htm index.php;
        }

...

location ~ \.php$ {
            root           html;
            fastcgi_pass   127.0.0.1:9000;
            fastcgi_index  index.php;
            fastcgi_param  SCRIPT_FILENAME  /usr/pkg/share/examples/nginx/html$f
astcgi_script_name;
            include        /usr/pkg/etc/nginx/fastcgi_params;
        }
```

把 Nginx 加到启动文件以便启动系统时自动启动：

``` text
# vi /etc/rc.conf 
nginx=YES
```

编译和安装 MySQL：

``` text
# cd /usr/pkgsrc/databases/php-mysql
# make install clean clean-depends

# cd /usr/pkgsrc/databases/mysql5-server
# make install clean clean-depends
```

配置 PHP 以便加载 MySQL 动态连接库：

``` text
# vi /usr/pkg/etc/php.ini
extension=mysql.so
```

把 MySQL 加到启动文件以便启动系统时自动启动：

``` text
# cp /usr/pkg/share/examples/rc.d/mysqld /etc/rc.d/

# vi /etc/rc.conf 
mysqld=YES
```

启动 FastCGI：

``` text
# /usr/pkg/bin/spawn-fcgi -a 127.0.0.1 -p 9000 -f /usr/pkg/libexec/cgi-bin/php
spawn-fcgi: child spawned successfully: PID: 18554
```

启动 Nginx：

``` text
# /etc/rc.d/nginx start
Starting nginx.
```

启动 MySQL 和设置 root 密码：

``` text
# /etc/rc.d/mysqld start

# /usr/pkg/bin/mysqladmin -u root -p password 'new-password'
```

## 测试

写一个 phpinfo() 文件放在 nginx 目录下，然后打开浏览器测试是否能正确访问 php 文件：

``` text
# vi /usr/pkg/share/examples/nginx/html/index.php


http://www.vpsee.com/index.php
```
