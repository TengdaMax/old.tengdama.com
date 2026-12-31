# CentOS 7 Yum安装MariaDB数据库命令

2015-08-15 · 数据库 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1551/)

CentOS 7 新特性,不仅包含systemctl这个新的命令,而且默认数据库也由MariaDB代替了MySQL,VPSBOKE经过测试,在CentOS 7 Linode VPS上安装MySQL没有成功,之后安装了MariaDB数据库,完美运行,发现语法命令使用方法基本和MySQL一致, MariaDB数据库安装方法和命令如下:  
  
和安装MySQL方法差不多,只要吧安装MySQL命令中的MySQL换成MariaDB即可!  
  
CentOS 7 安装MariaDB数据库命令如下:

> **yum install mariadb-server mariadb**

安装好之后启动mariadb ,启动mariadb命令

> systemctl start mariadb.service

然后在设置为开机启动mariadb

> systemctl enable mariadb.service

如果是CentOS 7以下的系统,请用下面命令设置开机启动

> chkconfig –levels 235 mariadb on

和MySQL一样,mariadb安装后密码也是空的,所以我们得设置mariadb数据库密码,命令如下:

> mysqladmin -u root password ‘你想设置的密码’

经过以上步骤,MariaDB就安装好了.
