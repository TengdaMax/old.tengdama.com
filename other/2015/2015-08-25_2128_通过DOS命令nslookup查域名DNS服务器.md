# 通过DOS命令nslookup查域名DNS服务器

2015-08-25 · 网络技术 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2128/)

怎样查询域名的DNS服务器？这里介绍一种通过本地DOS命令就能查询的方法。

在使用的操作系统里进入MS-DOS（命令提示行）界面

1、输入 nslookup 回车

2、输入 set type=ns 回车

3、输入域名（不带WWW的），如：baidu.com 回车

看到列出至少一个 nameserver = x.x.x.x

那就是域名现在使用的DNS服务器了。

**查询域名DNS服务器的更值得推荐的方法是，使用卡卡网DNS查询工具，这是一个网页版在线查询工具，可以从全球30多个地方进行查询，强烈推荐使用。**

**知识扩展**

**nslookup命令的使用**

Nslookup显示可用来诊断域名系统 (DNS) 基础结构的信息。只有在已安装 TCP/IP 协议的情况下才可以使用 Nslookup 命令行工具。

**语法**  
nslookup \[-SubCommand ...\] \[{ComputerToFind\| \[-Server\]}\]

**参数**  
-SubCommand ...  
将一个或多个 nslookup 子命令指定为命令行选项。  
ComputerToFind  
如果未指定其它服务器，就使用当前默认 DNS 名称服务器查阅 ComputerToFind 的信息。要查找不在当前 DNS 域的计算机，请在名称上附加句点。  
-Server  
指定将该服务器作为 DNS 名称服务器使用。如果省略了 -Server，将使用默认的 DNS 名称服务器。  
{help\|?}  
显示 nslookup 子命令的简短总结。  
注释  
如果 ComputerToFind 是 IP 地址，并且查询类型为 A 或 PTR 资源记录类型，则返回计算机的名称。如果 ComputerToFind 是一个名称，并且没有跟踪期，则向该名称添加默认DNS 域名。此行为取决于下面 set 子命令的状态：domain、srchlist、defname 和 search。  
如果键入连字符 (-) 代替 ComputerToFind，命令提示符更改为 nslookup 交互式模式。  
命令行长度必须少于 256 个字符。
