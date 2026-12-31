# CentOS下配置iptables防火墙

2015-08-23 · 网络技术 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1788/)

在**CentOS**下配置**iptables防火墙**，是非常必要的。来我们学习如何配置！  
  
在Linux中设置防火墙，以CentOS为例，打开iptables的配置文件：

``` text
vi /etc/sysconfig/iptables
```

通过/etc/init.d/iptables status命令查询是否有打开80端口，如果没有可通过两种方式处理：  
  
**1.修改vi /etc/sysconfig/iptables命令添加使防火墙开放80端口**

``` text
-A RH-Firewall-1-INPUT -m state --state NEW -m tcp -p tcp --dport 80 -j ACCEPT
```

**2.关闭/开启/重启防火墙**

``` text
/etc/init.d/iptables stop

#start 开启

#restart 重启
```

**3.永久性关闭防火墙**

``` text
chkconfig --level 35 iptables off

/etc/init.d/iptables stop

iptables -P INPUT DROP
```

**4.打开主动模式21端口**

``` text
iptables -A INPUT -p tcp --dport 21 -j ACCEPT
```

**5.打开被动模式49152~65534之间的端口**

``` text
iptables -A INPUT -p tcp --dport 49152:65534 -j ACCEPT

iptables -A INPUT -i lo -j ACCEPT

iptables -A INPUT -m state --state ESTABLISHED -j ACCEPT
```

注意：  
  
一定要给自己留好后路,留VNC一个管理端口和SSh的管理端口  
  
需要注意的是，你必须根据自己服务器的情况来修改这个文件。  
  
全部修改完之后重启iptables:  
  
service iptables restart  
  
你可以验证一下是否规则都已经生效：  
  
iptables -L  
  
通过文章的介绍，我们清楚的知道了CentOS下配置iptables防火墙的过程，希望大家都能掌握它！
