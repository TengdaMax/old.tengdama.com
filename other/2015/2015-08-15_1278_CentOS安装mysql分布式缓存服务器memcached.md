# CentOS安装mysql分布式缓存服务器memcached

2015-08-15 · 数据库 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1278/)

Memcached 是一个高性能的分布式内存对象缓存系统，用于动态Web应用以减轻数据库负载。它通过在内存中缓存数据和对象来减少读取数据库的次数，从而提供动态、数据库驱动网站的速度。下面我们来一步步安装memcached。  
1、首先为PHP安装扩展memcache。  
2、安装libevent

``` text
yum -y install libevent-devel
```

3、下载memcached

``` text
wget -c http://memcached.googlecode.com/files/memcached-1.4.9.tar.gz
tar xzf memcached-1.4.9.tar.gz
cd memcached-1.4.9
```

4、开始编译安装memcached

``` text
./configure --prefix=/usr/local/memcached
make
make install
```

5、配置memcached  
1）下载启动脚本

``` text
wget https://www.centos.bz/wp-content/uploads/2011/11/memcached -O /etc/init.d/memcached
chmod +x /etc/init.d/memcached
```

2)创建文件/usr/local/memcached/memcached.conf，并写入以下代码。

``` text
PORT="11211"
USER="memcached"
MAXCONN="2048"
CACHESIZE="64"
OPTIONS=""
```

PORT="11211"：指定端口为11211  
USER="memcached":以memcached用户运行  
MAXCONN="2048"：最大连接数  
CACHESIZE="64"：设置缓存内存为64M  
3)建立用户memcached，加入启动项，并启动memcached

``` text
groupadd memcached
useradd -g memcached memcached
chkconfig --add memcached
chkconfig memcached on
service memcached start
```
