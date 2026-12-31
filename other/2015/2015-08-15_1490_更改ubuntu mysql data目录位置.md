# 更改ubuntu mysql data目录位置

2015-08-15 · 数据库 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1490/)

很多时候，mysql的数据会非常大，数据默认放在/var/lib/mysql，由于/var所划分的空间不够大，所以我们需要将mysql数据存放路径修改一下，放到大分区里面，以便可以应付mysql数据增长。  
  
1.设置新的存放路径

``` text
mkdir -p /data/mysql
```

2.复制原有数据

``` text
cp -R /var/lib/mysql/* /data/mysql
```

3.修改权限

``` text
chown -R mysql:mysql /data/mysql
```

4.修改配置文件

``` text
vim /etc/mysql/my.cnf
datadir = /data/mysql
```

5.修改启动文件

``` text
vim /etc/apparmor.d/usr.sbin.mysqld
```

\#把

``` text
/var/lib/mysql r,
/var/lib/mysql/** rwk,
```

\#改成

``` text
/data/mysql r,
/data/mysql/** rwk,
```

6.重启服务  
  
重启apparmor

``` text
/etc/init.d/apparmor restart
/etc/init.d/mysql restart
```
