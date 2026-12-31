# 使用webmin管理LNMP生产环境及Linux系统

2015-08-15 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1448/)

### Webmin简介

Webmin是功能非常强大的Unix系统管理面板。管理员通过任何一款浏览器，就能添加用户帐号，管理Apache,DNS,文件共享系统，甚至 更多。Webmin允许你DIY模块，你只需要到模块管理页面，增加你需要的功能，删除你认为不实用的功能。如果你熟悉perl，你甚至可以自己开发模块 来增加Webmin功能。使用Webmin管理Linux服务器，你将可以可视化管理你的服务器，完成脱离了命令行模式的管理方法。下面我们来介绍如何使 用Webmin（下面的所有操作都是在CentOS中进行）。

### yum安装nginx,php,mysql,fastcgi

请看这里：<a href="https://www.centos.bz/2011/03/yum-install-nginx-mysql-php-fastcgi-lnmp/" rel="noopener noreferrer nofollow" target="_blank">yum安装nginx-mysql-php-fastcgi构建LNMP服务器</a>

### RPM安装Webmin

1、下载文件webmin-1.530-1.noarch.rpm

``` text
wget http://prdownloads.sourceforge.net/webadmin/webmin-1.530-1.noarch.rpm
```

2、开始安装webmin

``` text
rpm -U webmin-1.530-1.noarch.rpm
```

http://ip:10000登录，用户名为root，密码为root的密码。  
Webmin-\>Webmin Configuratin-\>Language,在Display in language选项选择Simplified Chinese，点击Change Language变更语言。

### Webmin管理nginx

1、安装nginx插件。  
Webmin-\>Webmin配置-\>Webmin模块，选择“从ftp或http URL”,填入https://www.centos.bz/wp-content/uploads/2011/03 /nginx0.0.1.wbm\_.gz,点击“从文件安装模块”按钮安装nginx插件。  
  
2、配置nginx  
服务器-\>Nginx,进入nginx管理页面，点击上面的“模块配置”，进入nginx插件相关配置。通过以上yum安装的跳过此步。

### Webmin管理mysql

服务器-\>MySQL数据库服务器,首次启动需要输入root及mysql密码。在这页面你可以新建数据库，管理已存在的数据库，Mysql的全局配置以及备份数据库。

### 安装ProFTPD

在Un-used Modules里，找到ProFTPD Server，点击之后出现The ProFTPd package can be automatically installed by Webmin. Click here to have it downloaded and installed using YUM.只要点击Click here,系统会自动通过yum安装proftpd。安装后可以在“服务器”选项中配置ftp服务器。

### 安装Webalizer Logfile Analysis

webalizer是一个高效的、免费的web服务器日志分析程序。其分析结果以HTML文件格式保存，从而可以很方便的通过web服务器进行浏览。  
可以自动通过yum安装。

### SSH登录

其它-\>SSH登录,在这里你可以直接登录SSH，不需要额外的SSH软件。

### 重启服务器

系统-\>引导和关机，可以关闭服务器和重启服务器。  
以上介绍的是Webmin常用的几种功能。当然你也可以自己添加相应的模块以增加Webmin的功能。
