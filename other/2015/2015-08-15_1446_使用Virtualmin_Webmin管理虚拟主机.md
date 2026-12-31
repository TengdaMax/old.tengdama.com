# 使用Virtualmin/Webmin管理虚拟主机

2015-08-15 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1446/)

### Virtualmin简介

Virtualmin是基于Webmin(功能强大的基于Web的Unix系统开源管理工具)的功能强大以及灵活性强的一个虚拟主机控制面板，适用于Linux和UNIX操作系统。Virtualmin功能全面，界面友好。能管理邮箱，数据库，应用程序，甚至整个服务器。  
  
下面的所有操作是在CentOS 5.5中进行。

### 安装Virtualmin

**1、以root登录SSH，下载install.sh脚本。**

``` text
wget http://software.virtualmin.com/gpl/scripts/install.sh
```

**2、执行脚本安装Virtualmin。**

``` text
chmod +x install.sh
./install.sh
```

安装成功后，你可以使用https://ip:10000或者https://你的域名:10000（注意是用https的），用户名是root，密码是root的密码。

### 卸载virtualmin/webmin

如果你觉得这控制面板不好用，除了重装系统之外，Virtualmin自带了一个卸载程序。

``` text
sh install.sh --uninstall
```

关于如何使用Virtualmin的教程就写到这里了，Virtualmin强大的功能还需要你自己挖掘。
