# 用vnc实现windows远程连接linux桌面 vnc安装与配置教程

2015-08-23 · Windows · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1775/)

VNC简介  
网络遥控技术是指由一部计算机（主控端）去控制另一部计算机（被控端），而且当主控端在控制端时，就如同用户亲自坐在被控端前操作一样，可以执行被控端的应用程序，及使用被控端的系统资源。

VNC（Virtual Network Computing）是一套由AT&T实验室所开发的可操控远程的计算机的软件，其采用了GPL授权条款，任何人都可免费取得该软件。VNC软件 主要由两个部分组成：VNC server及VNC viewer。用户需先将VNC server安装在被控端的计算机上后，才能在主控端执行VNC viewer控制被控端。

VNC server与VNC viewer支持多种操作系统，如Unix系列（Unix，Linux，Solaris等），windows及MacOS，因此可将VNC server 及VNC viewer分别安装在不同的操作系统中进行控制。如果目前操作的主控端计算机没有安装VNC viewer，也可以通过一般的网页浏览器来控制被控端。

vnc的主要工作原理是在服务器端运行 vncserver服务，然后在客户端就可以远程连接服务器端桌面了。

本文介绍如何从windows连接linux远程桌面

安装和配置  
首先要在linux下安装nvcserver，我的linux是fc6，安装vnc-4.1.2-9.fc6.i386.rpm，安装包在附件里。  
在http://rpm.pbone.net/这个网站也可以搜索到相应的rpm包。  
安装rpm包  
root@.vnc# rpm -ivh vnc-4.1.2-9.fc6.i386.rpm  
然后进入~/.vnc  
root@.vnc# cd ~/.vnc  
编辑文件 xstartup  
屏蔽掉最后一行  
\#twm &  
加上如下语句  
gnome-session &  
保存退出

【注】上面这一步是为了能够在windows上显示linxu的桌面，否则只看到一个终端窗口。

接下来设置登陆用户，如果安装成功，在/etc/sysconfig/目录下有vncservers文件。  
打开vncservers文件，在最后加上  
VNCSERVERS="1:root"

好了，再设置vnc远程登录密码  
root@.vnc# vncpasswd

设置完密码，然后运行vncserver  
root@.vnc# vncserver

New 'localhost.localdomain:1 (root)' desktop is localhost.localdomain:1

Starting applications specified in /root/.vnc/xstartup  
Log file is /root/.vnc/localhost.localdomain:1.log

ok，这台linux的ip是10.0.0.107，服务会启动从5801开始递增的端口

找一台同一局域网的window机器，然后打开ie浏览器，在地址栏输入  
http://10.0.0.107:5801  
如果连接成功，输入密码后就可以远程控制linux桌面了。

用浏览器登录的画质不太好，可以用windows下vncview工具直接连接。
