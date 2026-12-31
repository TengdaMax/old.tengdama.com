# 使用FreeNx或VNC连接CentOS桌面

2015-08-14 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/863/)

我们这里学习使用FreeNx或VNC连接CentOS远程桌面。

### FreeNx简介

FreeNX是近年来继VNC之后新出现的远程控制解决方案，基本原理是将XWindows的信号压缩后传输到远程客户端显示，而VNC是直接截取屏幕图 像处理传输。这样，在同样的传输信道条件下，FreeNX可以比VNC提供更好的操作感和实时性。

### VNC简介

VNC是一款优秀的远程控制工具软件，由著名的AT&T的欧洲研究实验室开发的。VNC是在基于UNIX和Linux操作系统的免费的开放源码软件，远程控制能力强大，高效实用，其性能可以和Windows和MAC中的任何远程控制软件媲美。

### gnome桌面安装

如果没有安装桌面，首先需要安装好桌面。

``` text
yum -y groupinstall 'GNOME Desktop Environment' 'X Window System'
```

### FreeNx安装配置

1、安装freenx

``` text
yum -y install  nx freenx
```

2、如果你机器的ssh设置了PasswordAuthentication no，即取消密码认证，则需要在它下面加上：

``` text
AllowUsers nxuser
```

nxuser是freenx的用户。  
3、编辑文件node.conf

``` text
vi /etc/nxserver/node.conf
```

把#ENABLE_PASSDB_AUTHENTICATION="0"更改为ENABLE_PASSDB_AUTHENTICATION="1"。  
4、增加nxserver用户。

``` text
useradd myuser
passwd myuser
nxserver --adduser myuser
nxserver --passwd myuser
```

5、下载NX客户端软件,安装启动NX，输入Session名称(随意)，输入Host和Port，点击Next，在下拉框中选择gnome桌面， 继续next，finish。这时会跳出一个登录框，点击configure,点击key，复制服务器上/etc/nxserver /client.id_dsa.key的文件内容到这个文本框，保存。这时又回到登录框，直接输入用户和密码登录即可。

### VNC安装配置

1、安装VNC

``` text
yum install vnc-server
```

2、添加用户

``` text
useradd vnc
passwd vnc
```

3、设置用户的vnc密码

``` text
su vnc
vncpasswd
exit
```

4、编辑vnc服务器配置文件

``` text
vi /etc/sysconfig/vncservers
```

在最后加上:

``` text
VNCSERVERS="1:vnc"
VNCSERVERARGS[1]="-geometry 1024x768"
```

5、创建xstartup脚本(centos-6用户忽视此步)

``` text
/sbin/service vncserver start
/sbin/service vncserver stop
su vnc
vi  ~/.vnc/xstartup
```

加入如下代码：

``` text
#!/bin/sh
# Add the following line to ensure you always have an xterm available.
( while true ; do xterm ; done ) &
# Uncomment the following two lines for normal desktop:
unset SESSION_MANAGER
exec /etc/X11/xinit/xinitrc
[ -x /etc/vnc/xstartup ] && exec /etc/vnc/xstartup
[ -r $HOME/.Xresources ] && xrdb $HOME/.Xresources
xsetroot -solid grey
vncconfig -iconic &
xterm -geometry 80x24+10+10 -ls -title "$VNCDESKTOP Desktop" &
twm &
```

退出到root：

``` text
exit
```

6、启动vnc

``` text
/sbin/service vncserver start
```

7、测试vnc  
7.1、使用java连接vncserver  
在浏览器中输入http://192.168.0.10:5801登录桌面。  
7.2、使用vnc viewer连接vncserver  
打开vnc viewer，在server中输入192.168.0.10:1进行连接。  
注意：192.168.0.10替换成自己的服务器IP。

### 总结

个人尝试了这两种方法，发现通过freenx连接的桌面，画面非常清晰且流畅，而vnc则逊很多。所以强烈推荐freenx。
