# Linode VPS PPTP VPN 安装配置教程

2015-08-23 · 网络技术 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1712/)

### 准备工作

基于Xen的VPS一台，目前OpenVZ的VPS很少有支持PPTP的。  
  
远程SSH工具，putty或XShell。

### 1、安装PPTP服务器

apt-get update  
apt-get install pptpd

### 2、配置PPTP服务器

安装完成后使用你熟悉的编辑器，如vi、nano或可视化管理工具winscp编辑/etc/pptpd.conf  
查找如下内容：

\#localip 192.168.0.1  
\#remoteip 192.168.0.234-238,192.168.0.245

替换为：

localip 192.168.217.1  
remoteip 192.168.217.234-238,192.168.217.245

上面的两行为VPN服务器的IP和VPN客户端连接后获取到的IP范围。

#### 添加PPTP VPN用户

编辑/etc/ppp/chap-secrets 添加如下内容：

username pptpd password \*

其中username为你要添加的VPN帐号的用户名，password为你VPN帐号的密码。  
  
如果不喜欢用编辑器可以直接执行下面命令添加VPN帐号：

echo "username pptpd password \*" \>\>/etc/ppp/chap-secrets

#### 修改DNS服务器

编辑/etc/ppp/options，添加如下内容：

ms-dns 8.8.8.8  
ms-dns 8.8.4.4

#### 开启IPv4转发

编辑/etc/sysctl.conf文件，去掉net.ipv4.ip_forward=1前的注释  
运行如下命令，使配置修改生效

sysctl -p

#### 重启pptpd服务

/etc/init.d/pptpd restart

#### 安装iptables

apt-get install iptables \#如果已经安装可以跳过

#### 开启iptables转发

iptables -t nat -A POSTROUTING -s 192.168.217.0/24 -o eth0 -j MASQUERADE  
iptables-save \> /etc/iptables.pptp

在/etc/network/if-up.d/目录下创建iptables文件，内容如下：

\#!/bin/sh  
iptables-restore \< /etc/iptables.pptp

给脚本添加执行权限：

chmod +x /etc/network/if-up.d/iptables

至此PPTP VPN服务器端的设置就完成了。

## 注意:一定要开启iptables

**配置系统转发  
**现在的VPN服务可以连上，但是不能通过VPN服务器进行转发，也就是不能够上网或者访问其他服务器等，需要开启系统转发和NAT。编辑系统配置文件/etc/sysctl.conf，设置如下值为1

``` text
net.ipv4.ip_forward = 1
```

如果未来ipv6普及了，估计应该就是改ipv6了，修改完毕之后要马上生效，使用命令

``` text
sysctl -p
```

**配置防火墙转发  
**

``` text
iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE
或
iptables -t nat -A POSTROUTING -s 10.0.0.0/24 -o eth0 -j SNAT --to 115.115.115.115
```

其中第一种比较简单，自动伪装ip，第二种的10.0.0.0/24指的是VPN虚拟内网，而115.115.115.115代表外网地址，进行NAT。如果VPN服务器是用来代理上网的，仅有上面的配置会出现访问网站缓慢的情况，需要手动修改一下转发包的mss

``` text
iptables -A FORWARD -p tcp --syn -s 10.0.0.0/24 -j TCPMSS --set-mss 1356
```

这样就不会出现打不开网页的问题了，最后可以保存一下防火墙。

``` text
iptables-save
```

**常见的问题  
***619错误*  
很多人在拨VPN的时候卡在验证用户名和密码，然后会出现619的错误，这种错误90%以上是由于客户端到服务器的网络中有设备不支持GRE协议或 NAT-T造成的，最常见的是由于客户端的路由器等不支持造成的，在更换以后立马能拨上VPN。而这种错误在服务端的日志也有体现。例如

``` text
LCP: timeout sending Config-Requests
```

下面是双方加解密不一致的:

``` text
LCP terminated by peer (^O^XH-^@<M-Mt^@^@^@^@)
```

*pptp需要用到的端口*  
pptp使用到的端口只有一个，那就是1723，网上有很多误人子弟的文章还说要开47端口，真是坑爹，因为GRE协议号是47，并不代表需要开47端 口，因此如果是要映射端口的话，1723就完全够了，不要信网上的某些教程,如果使用了iptable来作为防火墙，需要加入规则

``` text
iptables -A INPUT -p tcp --dport 1723 -j ACCEPT
iptables -A INPUT -p 47 -j ACCEPT
```

如果是在内网中，需要网关转发，那么网关需要如下配置：

``` text
iptables -t nat -A PREROUTING -i eth0 -p tcp --dport 1723 -j DNAT --to SERVER_IP
iptables -t nat -A PREROUTING -i eth0 -p 47 -j DNAT --to SERVER_IP
```

如需详细文档，可参考：  
<a href="http://poptop.sourceforge.net/dox/" rel="noopener noreferrer nofollow" target="_blank"><u>http://poptop.sourceforge.net/dox/</u></a>
