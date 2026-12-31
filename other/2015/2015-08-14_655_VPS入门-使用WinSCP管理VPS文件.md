# VPS入门-使用WinSCP管理VPS文件

2015-08-14 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/655/)

LinuxVPS学习者之《VPS入门》系列针对于初次接触LinuxVPS的新手，这篇文章讲解如何使用WinSCP管理VPS文件。如果您已经是个老手，请忽略这篇文章。

### 一、登陆您的VPS

登陆您的Linux VPS，如果不会操作，请参阅《<a href="http://www.kwx.gd/VpsPrimary/Primary-Login-SSH.html" rel="noopener noreferrer nofollow" target="_blank">VPS入门①-使用putty远程管理工具登陆SSH</a>》。

### 二、了解WinSCP

WinSCP是一个Windows环境下使用SSH的开源图形化SFTP客户端，它支持多种语言，官方支持简体中文，与 Windows 操作完美集成，在Windows下能够完美操作Linux上的文件。支持基于 SSH-1、SSH-2 的 SFTP 和 SCP 协议。它的主要功能就是在本地与远程计算机间安全的复制文件。

### 三、获得WinSCP

2012年2月，互联网曾发生或有关于“中文Putty装有后门”事件，该牵扯到WinSCP相关的远程管理软件。该后门会自动窃取管理员所输入的SSH用户名与口令，达到窃取者的目的。  
  
为了保证用户数据的安全性，本站提供的WinSCP来自它的官方网站（中文）：http://winscp.net/eng/docs/lang:chs  
  
**下载地址：**http://winscp.net/eng/download.php，如图选择。
