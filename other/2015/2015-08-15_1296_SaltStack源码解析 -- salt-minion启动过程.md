# SaltStack源码解析 -- salt-minion启动过程

2015-08-15 · 工具与杂记 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1296/)

## 功能介绍

salt-minion负责接收salt-master的消息，执行相应的指令。

## 环境介绍

- 系统：CentOS-7
- python版本：2.7.5
- saltstack版本：2015.5.2 (Lithium)

## 场景描述

本节分析salt-minion启动过程，我们使用如下命令启动salt-minion:

``` text
/usr/bin/salt-minion -d
```

## 总体分析

salt-minion启动过程总体分析如下：  
1、使用parsers.MinionOptionParser类解析命令行参数及配置文件，此类继承了MasterOptionParser类，与salt-master解析过程差不多;  
2、加载必要的模块，如grains,pillar;  
3、开始连接salt-master的Req Server，评估与master的验证状态,如果master没有把minion的key加入信任列表,minion则循环验证直到验证通过;  
4、发送消息通过master,minion已启动;  
5、订阅salt-master pub服务器。
