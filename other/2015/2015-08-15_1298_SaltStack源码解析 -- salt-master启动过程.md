# SaltStack源码解析 -- salt-master启动过程

2015-08-15 · 工具与杂记 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1298/)

## 环境介绍

我们使用如下环境来分析SaltStack源码：

- 系统：CentOS-7
- python版本：2.7.5
- saltstack版本：2015.5.2 (Lithium)

我们使用如下方法来安装salt-master:

``` text
rpm -Uvh http://mirrors.opencas.cn/epel/7/x86_64/e/epel-release-7-5.noarch.rpm
yum install salt-master
```

## 场景描述

本节分析salt-master启动过程，我们使用如下命令启动salt-master:

``` text
/usr/bin/salt-master -d
```

## 前置阅读

- 解析命令行参数用到: <a href="http://blog.jobbole.com/21351/" rel="noopener noreferrer nofollow" target="_blank">深刻理解Python中的元类(metaclass)</a>
- 由于命令行参数解析的类继承了optparse类，需要理解此类才能更好的理解saltstack解析命令行参数过程：<a href="https://www.centos.bz/2015/07/python-optparse-source-code-analysis/" rel="noopener noreferrer nofollow" target="_blank">python optparse模块源码解析</a>
- multiprocessing.process的使用：<a href="https://docs.python.org/2/library/multiprocessing.html#multiprocessing.Process" rel="noopener noreferrer nofollow" target="_blank">https://docs.python.org/2/library/multiprocessing.html#multiprocessing.Process</a>

## 总体分析

salt-master的启动过程可简单分为两块，一是解析配置文件和命令行参数，二是启动所需进程。  
对于解析命令行参数，主要使用到python标准模块optparse，解析master配置文件使用yaml模块。  
主要过程为：  
1、导入salt.syspaths作为命令行参数默认值,导入salt.config作为master配置文件默认值;  
2、ConfigDirMixIn，LogLevelMixIn，RunUserMixin等几个类使用optparse的add_option注册命令行选项;  
3、调用parse_args函数，解析命令行参数，解析master配置文件;  
4、调用self.master.start()，注册sigusr1和sigusr2信号，分别用来输出堆栈和profile信息;  
5、接着启动所需进程，如maintenance进程，publisher进程，master event进程等。
