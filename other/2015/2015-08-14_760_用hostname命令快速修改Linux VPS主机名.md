# 用hostname命令快速修改Linux VPS主机名

2015-08-14 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/760/)

## 一、在SSH里快速修改主机名

### 1、查看当前主机名

``` text
hostname    #直接执行该命令，查看当前主机名
```

### 2、修改主机名为www.kwx.gd

``` text
hostname www.google.com
```

黄色部分可以根据自己实际情况修改，直接回车保存即可。

## 二、开机时自动修改主机名

如果有特殊需要，可以在SolusVM 和 XenSystem内修改主机名，让VPS重启后自动修改，或通过Linux开机软件自启功能执行命令。

### 1、编辑相关文件

``` text
vi /etc/rc.d/rc.local
```

### 2、添加一行命令

``` text
hostname www.google.com
```
