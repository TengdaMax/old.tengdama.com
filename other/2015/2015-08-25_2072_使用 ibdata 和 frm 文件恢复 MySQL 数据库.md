# 使用 ibdata 和 frm 文件恢复 MySQL 数据库

2015-08-25 · 数据库 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2072/)

因为磁盘空间不足，我的一个虚拟机服务器崩溃了。结果数据库服务器进程无法启动，数据也就无法导出。只能想办法从数据库原始文件 ibdata 和 frm 文件中恢复数据库。  
  
因为没有经验，好不容易才找到了恢复方法。特此记录，以备后用。  
  
磁盘空间不足之后，mysqld 进程无法启动，提示“`Can't connect to local MySQL server through socket '/var/lib/mysql/mysql.sock' (2)`”。这真是让人无比头大，数据库根本连接不上。

## 1. 保存原始数据库文件

好在数据库原始文件还在。在<a href="http://cnzhx.net/blog/vps-centos-6-lamp-phpmyadmin/" rel="noopener noreferrer nofollow" target="_blank">我的系统环境和配置</a>情况下，这些文件位于 `/var/lib/mysql/` 文件夹下面。假设数据库名是 test，则这些文件表现为：

``` text
--mysql
  |--test
    |--1.frm
    |--2.frm
    |...
  |--mysql
    |...
  |--ib_logfile0
  |--ib_logfile1
  |--ibdata1
  |...
```

这些就是原始数据库文件，可以用来恢复数据库。将这些文件额外保存一份，以防万一。

## 2. 恢复方法

我的原始虚拟机完全没有磁盘空间而无法启动数据库服务器进程。虽然试着删除一些不需要的文件，但是数据库却始终无法连接。于是我新建了一个几乎一样的虚拟机（当然磁盘加大了），试图将这些数据库文件导入并恢复数据库。  
  
在经历了很多错误之后，终于找到了正确的方法：

1.  安装完成新服务器之后，通过命令行新建了与原来一样的数据库：数据库名称、用户名、密码都一样。如果有多个数据库需要恢复，就都给建好。（跟配置新服务器一样，参见<a href="http://cnzhx.net/blog/vps-centos-6-lamp-phpmyadmin/#mysql" rel="noopener noreferrer nofollow" target="_blank">安装和配置 MYSQL 数据库服务器</a>。）

2.  停止 mysqld 进程

    ``` text
    service mysqld stop
    ```

3.  将备份的原始数据库文件中的**所有 `.frm` 文件（保持原来的目录结构）**和 **`ibdata1` 文件**复制到新服务器的数据库文件目录中（如果新服务器操作系统和配置环境一样，那么目录结构也一样），**其它文件不要**。

4.  使用 `-innodb_force_recovery=6`参数启动数据库服务器进程，这里是

    ``` text
    /etc/init.d/mysqld start -defaults-file=/etc/my.cnf -standalone -console -innodb_force_recovery=6
    ```

OK，数据库恢复完成。
