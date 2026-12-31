# SSH WebShell: SSH在线WEB管理器安装教程

2015-08-24 · 网络技术 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1968/)

SSH Webshell是一个具有HTTP在线管理界面的SSH服务。通过SSH Webshell，你可以直接在浏览器界面输入Linux命令来管理服务器。此Webshell不仅能输出静态的命令，而且还能执行类似top的命令。它 专为移动设备设计，并且内置了诸如Ctrl等组合键与F?等功能键，因此不用担心输入问题。  
  
下面将以CentOS系统为例，介绍这个SSH在线管理器的安装与使用：

## 环境配置

Webshell需要Python与OpenSSL，另外还需要一个名为pyOpenSSL的OpenSSL的扩展。不用担心，这些组件都已经在CentOS的默认源里存在了。

``` text
yum install openssl python pyOpenSSL
```

以上命令注意大小写。一般来说，openssl与python可能都已经安装了，只有后面的pyOpenSSL才需要安装

## 安装Webshell

Webshell的运行环境配置完毕后，下载Webshell安装包。  
  
下载地址 <a href="http://code.google.com/p/web-shell/downloads/list" rel="noopener noreferrer nofollow" target="_blank">http://code.google.com/p/web-shell/downloads/list</a> ，请自己看看有没有更新的版本，然后修改一下下面的wget路径：

``` text
wget http://web-shell.googlecode.com/files/WebShell-0.9.6.zip
unzip WebShell-0.9.6.zip
cd WebShell-0.9.6
```

## 生成SSL的证书

``` text
./make_certificate.sh
```

一步就行了，很简单。

## 运行WebShell

执行：

``` text
[root@www webshell]# ./webshell.py
WebShell (https) at 0.0.0.0, port 8022
```

提示现在可以连接 https://IP:8022/ 了，注意使用https协议。  
  
使用效果(本人已经将背景图修改成黑色，否则应该是一个蓝色的背景画面)
