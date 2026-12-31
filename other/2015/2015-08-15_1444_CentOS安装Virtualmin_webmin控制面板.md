# CentOS安装Virtualmin/webmin控制面板

2015-08-15 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1444/)

上次我们介绍了如何安装功能强大的webmin控制面板，但是webmin是一个操作系统管理面板，安装好之后并不能马上建站。好消息就是，webmin同时也开发了一个虚拟主机管理模块，是管理虚拟主机非常好的工具。下面我们来介绍如何安装virtualmin。

### 什么是Virtualmin

Virtualmin是当前最受欢迎的开源虚拟主机管理软件，在它的协助下，可以使得虚拟主机变的更为快速、可 靠、安全。Virtualmin非常容易安装，而且能够提供专业的支持和虚拟主机管理解决方案。

### Virtualmin支持的系统

CentOS 5 and 6 on i386 or x86_64  
RHEL 5 and 6 on i386 and x86_64  
Scientific Linux 6 on i386 and x86_64  
Debian 6 on i386 or amd64  
Ubuntu 8.04 LTS, 10.04, and 12.04 LTS on i386 or amd64

### 安装Virtualmin

安装virtualmin有两种情况。  
1、操作系统是刚安装的，没有web服务器软件。  
下载安装脚本。

``` text
wget http://software.virtualmin.com/gpl/scripts/install.sh
```

执行安装脚本

``` text
yum -y install yum-fastestmirror
chmod +x install.sh
./install.sh
```

之后Virtualmin的安装都是自动的了。  
2、操作系统安装有webmin。  
2.1 下载virtualmin模块和virtualmin框架主题

``` text
wget http://download.webmin.com/download/virtualmin/virtual-server-3.84.gpl.wbm.gz
wget http://download.webmin.com/download/virtualmin/virtual-server-theme-7.9.wbt.gz
```

2.2 安装virtualmin模块和virtualmin框架主题  
安装模板：去Webmin Configuration module，点击Webmin Modules ，安装模块。  
安装主题：到Webmin Configuration module，点击Webmin Themes，安装主题。
