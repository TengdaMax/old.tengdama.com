# Debian下ispCP安装详细教程 – ISPCP开源虚拟主机管理系统

2015-08-24 · 网站服务 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1999/)

ISPCP是一套支持Debian、CentOS等Linux操作系统的开源虚拟主机管理系统，它支持典型的LAMP架构，采用Apache、PHP、MySQL、Bind、与FTP作为组建。支持完整的三级用户控制面板与权限分配。  
  
ISPCP能定义管理员，管理员可创建reseller，Reseller可以分配用户。ISPCP支持完善的磁盘配额管理、流量配额管理、支持客 户手动管理MySQL与FTP、支持子域名、别域名，并且能让用户进行自助设置。它还有强大的配套组件，包括一个安全检测工具与PHPMyAdmin等， 还能进行FTP在线文件管理。  
  
本人已经通过ISPCP的API开发出支持支付宝的完整订单系统，并且用于生产环境。  
  
ISPCP的安装方法也比较简单，本教程将逐步对ISPCP的安装步骤进行详细介绍，供初学者参考。本文大部分内容都是参照了官方的安装文档，并且进行了多处完善。ISPCP版本为1.0.7

## 安装前的准备操作

<a href="http://www.bootf.com/72.html" rel="noopener noreferrer nofollow" target="_blank">安装好debian系统</a>，并且按照如下方法对服务器设置好FQDN（完整域名）。相关安装系统后的一些<a href="http://www.bootf.com/338.html" rel="noopener noreferrer nofollow" target="_blank">维护操作已经在此文</a>给出。  
  
设置FQDN的方法：  
  
若服务器的FQDN完整域名为：www.bootf.com；服务器的外网IP为：200.200.200.200  
  
则：

``` text
echo www.bootf.com > /etc/hostname

cp /etc/hostname /etc/mailname
```

然后编辑hosts文件，让本地域名正确解析。在/etc/hosts文件中加入如下一行：  
  
200.200.200.200 www.bootf.com www  
  
上面的内容注意根据情况进行替换。  
  
然后重启hostname服务：

``` text
/etc/init.d/hostname.sh stop && /etc/init.d/hostname.sh start
```

至此，安装前的hostname主机名设置步骤已经完成。

## 正式安装

首选确保你登陆的账户有root权限，或者使用sudo命令先获取权限。

### 1、安装ISPCP需要的系统组件

``` text
apt-get install aptitude

apt-get install aptitude

aptitude install tar bzip2 wget lsb-release
```

在安装的过程中注意按“y”以确认。

### 2、添加一些non-free的源至sources.list中，否则将在后续的安装过程中找不到包：

打开/etc/apt/sources.list文件

``` text
vi /etc/apt/sources.list
```

对于Debian Lenny，添加如下两行：

``` text
deb http://ftp.debian.org/debian/ lenny main contrib non-free

deb http://security.debian.org/ lenny/updates main contrib non-free
```

对于Debian Squeeze，添加如下两行：

``` text
deb http://ftp.debian.org/debian/ squeeze main contrib non-free

deb http://security.debian.org/ squeeze/updates main contrib non-free
```

然后多按几次ESC，按“ZZ”退出VI编辑器，执行

``` text
aptitude update && aptitude safe-upgrade
```

进行系统更新与升级。

### 3、下载相关文件（注意，在后面的操作中，不要随意cd改变目录）

``` text
mkdir -p /usr/local/src/ispcp

cd /usr/local/src/ispcp

wget http://mirror.maximilian-jacobsen.com/ispcp/1.0.7/ispcp-omega-1.0.7.tar.bz2

tar -xvf ispcp-omega-1.0.7.tar.bz2

cd ispcp-omega-1.0.7
```

### 4、安装ispCP必需的组件包

``` text
aptitude install $(cat ./docs/Debian/debian-packages-`lsb_release -cs`)
```

在安装的过程中，系统可能弹出一些配置窗口，  
  
当问及“courier”时，选择“NO”；  
  
当问及“postfix”时，选择“internet site”；  
  
如果所有的安装都正确，你的域名应该已经显示在屏幕上了，如果没有，则输入顶级域名“bootf.com”  
  
当问及“create directories for web-based administration”时，选择“NO”  
  
当问及“proftpd”时，选择“standalone”即可。

### 5、开始执行build

``` text
make install
```

这个过程可能持续比较长的时间。如果出错的话，则可能是缺少某些编译的包，根据提示查找错误，然后安装这些缺少的包，再次make即可。

### 6、当make install操作完全完成后，把文件都部署好：

``` text
cp -R /tmp/ispcp/* /
```

### 7、配置MySQL服务安全设置

``` text
mysql_secure_installation
```

Change the root password? \[Y/n\] 输入“n”  
  
Remove anonymous users? \[Y/n\] 直接回车  
  
Disallow root login remotely? \[Y/n\] 直接回车  
  
Remove test database and access to it? \[Y/n\] 直接回车  
  
Reload privilege tables now? \[Y/n\] 直接回车

### 8、开始进行ispCP系统设置

首先进入目录：

``` text
cd /var/www/ispcp/engine/setup
```

执行：

``` text
perl ./ispcp-setup
```

### 9、清理临时目录

``` text
rm -fR /tmp/ispcp
```

### 10、安装完成

现在应该可以通过IP访问服务器，会出现ISPCP的登录窗口，输入用户名密码即可登录。
