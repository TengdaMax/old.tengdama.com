# OpenVZ虚拟化的Linux下安装并运行Windows

2015-08-14 · Windows · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/789/)

OpenVZ是基于Linux平台VPS的代名词，一般情况下，OpenVZ是不能直接虚拟化出Windows服务器的，但我们可以通过在LinuxVPS里安装KVM，搭建一个运行Windows的环境。  
  
此方案适用于CentOS 5系列 32位和64位系统，虚拟化环境是OpenVZ，当然，XEN和KVM架构的虚拟化也是可以的，由于后两者虚拟化可以直接运行Windows，显得多此一举。

## 一、清理下内存

``` text
yum remove httpd    #删除apache，其它组件请自己补充
yum -y update       #更新所有组件
```

SSH执行以上命令，可以删除一些不必要的服务节约系统内存

## 二、下载相关一键包和资源

### 1、VNC+fluxbox一键包

``` text
wget http://soft.kwx.gd/vnc-server/fluxbox_anejd.sh;sh fluxbox_anejd.sh
```

### 

期间要求输入VNC密码，请按系统提示输入密码和确认密码（两次相同）。

### 2、qemu一键包

``` text
wget http://soft.kwx.gd/tools/windows_anejd.sh;sh windows_anejd.sh
```

### 3、下载操作系统（推荐是ghost版的）

可以到www.xitong5.com下载一个系统或自行上传一个系统ISO映像文件，然后上传到/root目录内。

### 4、同时下载VNC（远程控制Windows）

下载地址：<a href="http://soft.kwx.gd/tools/vncviewer.zip" rel="noopener noreferrer nofollow" target="_blank">http://soft.kwx.gd/tools/vncviewer.zip</a>  
  
使用请参考：《<a href="http://www.kwx.gd/CentOSApp/CentOS-VNC-FluxBox.html" rel="noopener noreferrer nofollow" target="_blank">FluxBox桌面+VNC Server 一键安装包 图文教程</a>》

## 三、建立系统

### 1、建立虚拟磁盘

``` text
qemu-img create -f qcow kwxgd.img 10G
```

SSH执行以上命令，kwxgd.img为虚拟磁盘的名称，10G表示虚拟磁盘大小，请根据自己VPS实际情况创建。

### 2、尝试登陆VNC

请使用您的VPS IP地址:1 （端口：1）登陆VNC

### 3、下载完操作系统后，建立虚拟机（自动运行）

``` text
qemu -cdrom winxp.iso -m 256M -boot d kwxgd.img
```

在VNC的SSH执行以上命令，其中“winxp.iso”为您的操作系统光盘映像文件，“kwxgd.img”为虚拟磁盘名称，“256M”表示虚拟机的内存大小，请根据您的情况修改。

## 四、后期管理

下次运行Windows时，执行以下命令开启

``` text
qemu -hda kwxgd.img -boot c -m 512M -k de -usb -redir tcp:3389::3389
```

后方加入“-redir tcp:3389::3389”可映射Windows的3389，开启系统后可以通过Windows的远程桌面直接连接到Windows了。  
  
注意哈，安装系统前请使用PQ等磁盘工具分区，同时将系统盘所在分区设置为“作用”或“可引导”。经测试，Windows在OpenVZ下运行速度非常缓慢，似乎只能用于挂机，所以不要对这个环境下的Windows做太大的期望。
