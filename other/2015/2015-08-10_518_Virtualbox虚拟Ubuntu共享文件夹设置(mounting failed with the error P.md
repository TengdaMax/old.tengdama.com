# Virtualbox虚拟Ubuntu共享文件夹设置(mounting failed with the error Protocol error)

2015-08-10 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/518/)

1\. 安装增强功能包(Guest Additions)

安装好Ubuntu 9.10后，运行Ubuntu并登录。然后在VirtualBox的菜单里选择"设备(Devices)" -\> "安装增强功能包(Install Guest Additions)"。

你会发现在Ubuntu桌面上多出一个光盘图标，这张光盘默认被自动加载到了文件夹/media/cdom0。进入命令行终端，输入：

cd /media/cdom0

sudo ./VboxLinuxAdditions.run

开始安装工具包。安装完毕后会提示要重启Ubuntu。

2\. 设置共享文件夹

重启完成后点击"设备(Devices)" -\> 共享文件夹(Shared Folders)菜单，添加一个共享文件夹，选项固定和临时是指该文件夹是否是持久的。共享名可以任取一个自己喜欢的，比如"gongxiang"，尽量使用英文名称。

3\. 挂载共享文件夹

重新进入虚拟Ubuntu，在命令行终端下输入：

sudo mkdir /mnt/shared

sudo mount -t vboxsf gongxiang /mnt/shared

其中"gongxiang"是之前创建的共享文件夹的名字。OK，现在Ubuntu和主机可以互传文件了。

假如您不想每一次都手动挂载，可以在/etc/fstab中添加一项

gongxiang /mnt/shared vboxsf rw,gid=100,uid=1000,auto 0 0

这样就能够自动挂载了。

4\. 卸载的话使用下面的命令：

sudo umount -f /mnt/shared

注意：

共享文件夹的名称千万不要和挂载点的名称相同。比如，上面的挂载点是/mnt/shared，如果共享文件夹的名字也是shared的话，在挂载的时候就会出现如下的错误信息(看http://www.virtualbox.org/ticket/2265)：

/sbin/mount.vboxsf: mounting failed with the error: Protocol error

提示错误  
/sbin/mount.vboxsf: mounting failed with the error: Invalid argument  
1.取消自动挂载可以解决，

2.r若1没有效果，即在/etc/fstab中添加一项  
gongxiang /mnt/shared vboxsf rw,gid=100,uid=1000,auto 0 0

基本步骤：（xp 为 host， Ubuntu为 guest）  
1. 启动ubuntu, 然后先virtualbox的安装增强功能，菜单：“设备（D）”-\> "安装增强功能"；然后进入ubuntu 系统，安装Vboxadditions\_.iso, 重启ubuntu

安装命令如下：

mount /dev/cdrom 挂载光驱,如果已加载则会提示相应挂载光驱的目录

cd /mnt/cdrom 进入光盘

sudo sh ./VBoxLinuxAdditions-x86.run vfs-module

reboot 安装成功后需要重启系统

2\. virtualbox 管理器：菜单 “设备（D）”-\>“ 分配数据空间” ，选择xp 的共享目录，要是英文的目录名(否则会出问题),比如： d:/study；  
3. 在终端运行：  
sudo mkdir /mnt/share  
sudo mount -f vboxsf study /mnt/share  
ls - /mnt/share  
4. over!

如果权限不够就用sudo

dir /sbin/mount.\* 确认/sbin/mount.vboxsf存在

lsmod \| grep vboxvfs 查看vboxvfs模块是否加载，若加载，会显示两个文件；如果没有加载，执行sudo modprobe vboxvfs命令加载

sudo mount -t vboxsf SHARENAME MOUNTFOLDER。其中，SHARENAME是XP中共享文件夹的名字，MOUNTFOLDER需要你事先创建好，一般在‘/mnt’目录

如果你不想每一次手动挂载，可以在/etc/fstab中添加一项。share /mnt/share vboxsf rw,gid=100,uid=1000,auto 0 0

这样就可以自动挂载了。

注意：一定要在mount之前，确定已经加载了vboxsf模块。  
如果不加载的话，会出现mount出错的情况。

/sbin/mount.vboxsf: mounting failed with the error: No such device

删除共享

sudo umount -f /mnt/share

基本步骤：（xp 为 host， Ubuntu为 guest）  
1. 启动ubuntu, 然后先virtualbox的安装增强功能，菜单：“设备（D）”-\> "安装增强功能"；然后进入ubuntu 系统，安装Vboxadditions\_.iso, 重启ubuntu

安装命令如下：

mount /dev/cdrom 挂载光驱,如果已加载则会提示相应挂载光驱的目录

cd /mnt/cdrom 进入光盘

sudo sh ./VBoxLinuxAdditions-x86.run vfs-module

reboot 安装成功后需要重启系统

2\. virtualbox 管理器：菜单 “设备（D）”-\>“ 分配数据空间” ，选择xp 的共享目录，要是英文的目录名(否则会出问题),比如： d:/study；  
3. 在终端运行：  
sudo mkdir /mnt/share  
sudo mount -f vboxsf study /mnt/share  
ls - /mnt/share  
4. over!

如果权限不够就用sudo

dir /sbin/mount.\* 确认/sbin/mount.vboxsf存在

lsmod \| grep vboxvfs 查看vboxvfs模块是否加载，若加载，会显示两个文件；如果没有加载，执行sudo modprobe vboxvfs命令加载

sudo mount -t vboxsf SHARENAME MOUNTFOLDER。其中，SHARENAME是XP中共享文件夹的名字，MOUNTFOLDER需要你事先创建好，一般在‘/mnt’目录

如果你不想每一次手动挂载，可以在/etc/fstab中添加一项。share /mnt/share vboxsf rw,gid=100,uid=1000,auto 0 0

这样就可以自动挂载了。

注意：一定要在mount之前，确定已经加载了vboxsf模块。  
如果不加载的话，会出现mount出错的情况。

/sbin/mount.vboxsf: mounting failed with the error: No such device

删除共享

sudo umount -f /mnt/share

环境：主机操作系统是Windows 7，虚拟机是CentOs5.5，虚拟机是VirtualBox 3.2.12。  
1. 安装增强功能包(Guest Additions)  
安装好CentOs5.5后，运行CentOs5.5并登录。然后在VirtualBox的菜单里选择"设备(Devices)" -\> "安装增强功能(Install Guest Additions)"。  
你会发现在CentOs5.5桌面上多出一个光盘图标，这张光盘默认被自动加载到了文件夹/media/VBOXADDITION_3.2.10_66523(根据版本不同该名称可能有所不同)。进入命令行终端，输入：  
\#cd /media/VBOXADDITION_3.2.10_66523

\#sudo bash ./VBOXADDITION_3.2.10_66523-x86.run或sh VBOXADDITION_3.2.10_66523-x86.run

Oracle VM VirtualBox 设置本机与虚拟机共享文件---史上最完整步骤 - liqingteng1@126 - 雨狐分享

pecify KERN_DIR=\<directory\> 百度找到解决办法

安装kernel-devel和kernel-headers两个软件包，配置编译环境  
先安装好gcc  
\#yum -y install gcc  
再安装kernel-devel和kernel-headers  
\#yum install kernel-devel kernel-headers  
在安装完成后，做一个连接  
ln -s /usr/src/kernels/2.6.18-194.26.1.el5-i686 /usr/src/linux  
注意：一定要进行这此项操作，否则 VirtualBox 客户端增强功能在安装的过程中同样会报错。其中“2.6.18-194.26.1.el5-i686”是内核的版本号，不同的版本可能会不一样，你要根据你自己的系统内核填入。#uname -r 可以查看内核版本。  
安装成功后，再次执行  
\#cd cd /media/VBOXADDITION_3.2.10_66523  
\#sh VBOXADDITION_3.2.10_66523-x86.run  
重新启动下  
\#lsmod\|grep vboxsf  
vboxsf 38088 0  
vboxguest 152104 7 vboxsf  
说明载入了内核模块 vboxsf  
2. 设置共享文件夹  
重启完成在VirtualBox的菜单点击"设备(Devices)" -\> 分配数据空间(Shared Folders)菜单，添加一个共享文件夹，选项固定和临时是指该文件夹是否是持久的。尽量使用英文名称。我这里用winshare.  
3. 挂载共享文件夹  
重新进入虚拟CentOs5.5，在命令行终端下输入：  
\#sudo mkdir /mnt/share  
\#sudo mount -t vboxsf winshare /mnt/share  
如果提示 /sbin/mount.vboxsf: mounting failed with the error: No such device  
可能是没有载入内核模块 vboxfs ，先查看下：  
\#lsmod \| grep vboxsf  
如果没有结果返回，说明 vboxsf没有载入，执行  
\#sudo modprobe vboxsf  
正常的话mount -t vboxsf winshare /mnt/share共享文件夹应该可以访问了  
\#cd /mnt/share  
\#ls -al  
假如您不想每一次都手动挂载，可以在/etc/fstab中添加一项  
share /mnt/share vboxsf rw,gid=100,uid=1000,auto 0 0  
这样就能够自动挂载了。  
4. 取消挂载  
\#sudo umount -f /mnt/shared  
注意：共享文件夹的名称千万不要和挂载点的名称相同(这一点我并未实验，不过也无必要)。比如，上面的挂载点是/mnt/share，如果共享文件夹的名字也是share的话，在挂载的时候就会出现如下的错误信息(http://www.virtualbox.org/ticket/2265)：  
/sbin/mount.vboxsf: mounting failed with the error: Protocol error
