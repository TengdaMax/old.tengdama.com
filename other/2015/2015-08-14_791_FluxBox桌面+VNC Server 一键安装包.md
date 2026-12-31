# FluxBox桌面+VNC Server 一键安装包

2015-08-14 · 工具与杂记 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/791/)

手头上闲置的Linux VPS，挂VAGEX是不错的选择。FluxBox桌面+VNC组合 比较节省内存，一般内存256MB，busrt（突发）或swap在384MB以上即可。当然，高端VPS可以边做站，边挂Vagex赚美刀。  
  
这个一键包只适合32位CentOS 5系列版本。由hostloc论坛会员tobeychan编写。

## 一、安装VNC-Server

``` text
yum install -y vnc-server
```

SSH执行以上命令，安装VNC Server。

## 二、设置VNC密码（必须，否则无法正常安装）

``` text
vncpasswd
```

SSH执行以上命令，设置VNC密码。密码输入后系统不会显示，第一行为密码，Verify为确认密码。输入完毕后回车。

## 三、获得一键安装脚本

``` text
cd /tmp    #进入tmp目录
wget http://soft.kwx.gd/vnc-server/AutoInstallFluxBoxInCentOS32.sh
```

## 四、执行安装

``` text
sh ./AutoInstallFluxBoxInCentOS32.sh
```

这时系统会自动安装需要的组件直至结束。  
  
**若提示缺少Flash组件，请按以下方法安装**

### 1、下载Flash组件

``` text
wget http://soft.kwx.gd/rpm/flash-plugin-10.3.183.11-release.i386.rpm
```

在SSH中执行以上命令

### 2、安装该组件

``` text
rpm -ivh flash-plugin-10.3.183.11-release.i386.rpm
```
