# MySQL数据库MyISAM存储引擎转为Innodb

2015-08-15 · 数据库 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1406/)

之前公司的数据库存储引擎全部为MyISAM，数据量和访问量都不是很大，所以一直都没什么问题。但是最近出现了MySQL数据表经常被锁的情况， 直接导致了用户连接网站时超时而返回502，于是决定把存储引擎转为Innodb的，以解决MyISAM的表锁问题。下面将操作步骤记录一下。  
1、导出centos数据库的表结构

``` text
mysqldump -d -uxxx -p centos > centos_table.sql
```

其中-d参数表示不导出数据，只导出表结构  
2、替换centos_table.sql里的MyISAM为INNODB

``` text
sed -i 's/MyISAM/INNODB/g' centos_table.sql
```

3、新建数据库centos_new,并导入表结构

``` text
mysql > create database centos_new;
mysql -uroot -p centos_new < centos_table.sql
```

可以通过show table status来检查表引擎是否为INNODB。  
4、导出centos的数据

``` text
mysqldump -t -uroot -p centos > centos_data.sql
```

其中-t参数表示只导数据，不导表结构  
5、导入数据到centos_new

``` text
mysql -uroot -p centos_new < centos_data.sql
```

最后如果你想把centos_new数据库名更改为centos.
