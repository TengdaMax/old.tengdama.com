# 在CentOS上安装截图软件Shutter

2015-08-24 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1838/)

Shutter是Linux下最好用的截图软件之一，支持全屏幕和窗口截屏，支持鼠标拖拉方式截取特定区域，甚至支持对截图进行简单编辑。强悍易用的功 能完全可以满足一般的截图需要。可惜这样一款好用的工具并不包含在CentOS的默认软件库里，在CentOS上安装使用Shutter，需要通过第三方 的软件库(yum 源)安装相应的依赖包。  
  
不过不用担心，安装步骤非常简单（以下方法已在CentOS 6.4 64位系统上测试通过）：  
  
首先安装三个第三方软件源：

``` text
# rpm -Uvh http://download.fedoraproject.org/pub/epel/6/i386/epel-release-6-8.noarch.rpm
```

``` text
# rpm -Uvh http://li.nux.ro/download/nux/dextop/el6/x86_64/nux-dextop-release-0-1.el6.nux.noarch.rpm
```

``` text
# rpm -Uvh http://pkgs.repoforge.org/rpmforge-release/rpmforge-release-0.5.3-1.el6.rf.x86_64.rpm
```

然后用yum命令安装Shutter:

``` text
# yum -y install shutter
```

Yum命令会自动帮你下载和安装相关的软件。安装完之后可以在Applications-\>Accessories里看到一个旋风一样的小图标，那就是Shutter。  
  
有 些软件库在国外，如果你从国内直接下载安装会比较慢。如果你有大量安装的需要（比如在公司环境内大量部署Shutter），科威网建议你把一部分依赖包下 载下来从本地安装。以下的依赖包位于http://li.nux.ro/download/nux/dextop/el6/x86_64/，从国内直接下 载比较慢，建议下载到本地，可以大大缩短Shutter的安装时间(特别是10多M的xulrunner19，强烈建议从本地安装):

``` text
gnome-web-photo
goocanvas
gtkimageview
perl-Data-Random
perl-Gnome2
perl-Gnome2-Canvas
perl-Gnome2-GConf
perl-Gnome2-VFS
perl-Gnome2-Wnck
perl-Goo-Canvas
perl-Gtk2-Unique
perl-Net-DBus-GLib
perl-Net-Dropbox-API
perl-Proc-Simple
perl-Sort-Naturally
perl-X11-Protocol-Other
xulrunner19
```

(完)
