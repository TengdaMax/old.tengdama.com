# XenSystem VPS时间和时区修改方法

2015-08-14 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/755/)

有部分使用XenSystem的母机，虚拟下来的VPS时间无法使用date等命令直接修改。主要表现为，输入date正确的时间格式以后，回车， 系统提示当前时间已经修改，但再次执行date查看系统时间，依然会返回到系统默认时区所在时间，无论是重启系统或直接使用ntp同步时间都无效。  
  
解决方法，只需按以下教程完成即可。

## 一、修正时间

### 1、编辑/etc/sysctl.conf

``` text
vi /etc/sysctl.conf
```

SSH执行以上命令，在该文件底部加入以下代码。

``` text
xen.independent_wallclock = 1
```

保存并退出。

### 2、执行以下命令

``` text
sysctl -p
```

SSH执行以上命令，重新加载系统参数。

### 3、依次执行以下命令

``` text
rm -rf /etc/localtime    #删除当前默认时区
ln -s /usr/share/zoneinfo/Asia/Shanghai /etc/localtime 
#复制替换默认时区为上海
yum install -y ntp        #安装时间同步服务（组件）
ntpdate us.pool.ntp.org   #设置同步服务器
date                      #查看时间（时区）是否生效
```

SSH中依次逐行执行以上命令（黄色字无需复制），即可替换默认时区，更新为上海时间。若执行“date”后时间恢复正常，则表示修改成功。

## 二、自动同步时间

为了保证时间的准确性和或防止VPS和母机时间再一次同步，请设置开机时自动同步最新的时间。

### 1、查询ntpdate组件所在位置

``` text
which ntpdate
```

SSH执行以上命令，查询ntpdate组件所在路径。（可跳过）

### 2、添加开机自动启动项

#### （1）修改/etc/rc.local文件

``` text
vi /etc/rc.local
```

SSH执行以上命令。

#### （2）在适当位置加上以下命令

``` text
/sbin/ntpdate us.pool.ntp.org
```

保存并退出即可。
