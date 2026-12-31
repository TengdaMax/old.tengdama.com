# CentOS安装iRedMail web邮件服务器

2015-08-15 · 网络技术 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1249/)

中文名为“艾瑞得邮件”，由 rhms 项目 更名而来。是针对 Red Hat(R) Enterprise Linux 和 CentOS 设计的邮件服务器解决方案，是在操作系统安装好后使用的一套 shell 脚本，用于快速部署一套功能完善的邮件服务器解决方案。iredmail谷歌开源地址:<a href="http://code.google.com/p/iredmail/" rel="noopener noreferrer nofollow" target="_blank">http://code.google.com/p/iredmail/</a>

### iredmail系统要求

iredmail安装需要干净的系统环境，意思是服务器不存在与iredmail相关的组件，如apache,mysql,OpenLDAP,postfix,Dovecot,Amavisd等。否则会覆盖原来的配置文件，甚至导致iredmail安装失败。  
为了能安装iredmail，你需要满足以下两个条件：  
１、一个干净的系统，如RHEL,CentOS,Scientific Linux 系统。  
２、不低于512MB的内存。

### 安装前的准备

１、设置一个完全合格的域名(FQDN)主机名  
执行命令hostname -f以查看当前主机名：

``` text
$ hostname -f
demo.iredmail.org
```

在RHEL/CentOS/Scientific Linux系统，设置hostname通常是改以下两个文件  
/etc/sysconfig/network 主机名设置。  
/etc/hosts　主机名解析，需要放在第一位。  
２、激活yum软件库以安装新软件包  
CentOS系统软件库配置文件在/etc/yum.repos.d/目录下，后缀是.repo，打开这些文件，如果包含"enabled=1"，表示已经激活。  
３、下载最新发布的iRedMail  
到这里下载：http://code.google.com/p/iredmail/wiki/Download?tm=2  
解压软件包：

``` text
# cd /root/
# tar xjf iRedMail-x.y.z.tar.bz2
```

### 开始安装iRedMail

如果服务器在中国，由于域名被墙，需要打开文件/root/iRedMail-x.y.z/pkgs/get_all.sh，查找iredmail.org替换为173.254.22.21。

``` text
# cd /root/iRedMail-x.y.z/
# bash iRedMail.sh
```

### 安装完成之后需要知道的重要事情

1、阅读/root/iRedMail-x.y.z/iRedMail.tips，它包含一些与iredmail相关的信息  
2、为SPF设置dns记录http://code.google.com/p/iredmail/wiki/DNS_SPF  
3、为DKIM设置DNS记录http://code.google.com/p/iredmail/wiki/DNS_DKIM

### webmail和其它一些程序的入口

Webmail http://your_server/mail/ (or /webmail, /roundcube)  
iRedAdmin (admin panel) httpS://your_server/iredadmin/  
phpMyAdmin httpS://your_server/phpmyadmin/  
phpLDAPadmin httpS://your_server/phpldapadmin/  
Awstats httpS://your_server/awstats/awstats.pl?config=web (or ?config=smtp)
