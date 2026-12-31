# ubuntu mysql更改tmp路径

2015-08-15 · 数据库 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1400/)

因为mysql经常要把文件定入tmp目录，而tmp的目录为/tmp，为了提高性能，所以考虑更改tmpdir目录为/run/shm，即使用内存来存储。  
1、打开/etc/mysql/my.cnf  
更改tmpdir = /tmp为

``` text
tmpdir = /run/shm
```

2、更改/etc/apparmor.d/usr.sbin.mysqld添加：

``` text
/run/shm/* rw,
```

3、重启mysql和apparmor

``` text
/etc/init.d/apparmor restart
/etc/init.d/mysql restart
```
