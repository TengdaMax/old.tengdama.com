# 比tor具有更强的匿名性-I2P 及linux/Debian安装

2015-08-16 · Linux 运维 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/1619/)

I2P (Invisible Internet Project即“隐形网计划”)，是一项混和授权的匿名网络项目。  
  
I2P网络是由I2P路由器以大蒜路由方式组成的表层网络，建立于其上的应用程序可以安全匿名的相互通信。它可以同时使用UDP及TCP协议，支持UPnP映射。其应用包括匿名上网、聊天、撰写博客和档案传输。  
  
I2P 在很多方面跟 TOR 相似——也是开源软件、也采用分布式、也强调隐匿性。

## I2P介绍

I2P 是一个匿名网络项目，它提供了一个简单的网络层供对身份敏感的程序进行安全的匿名通讯。I2P 网络是动态的分布式网络，它在设计上并不信任网络中的任何一方，其中的所有数据都经过多层加密。  
  
很多程序可以使用 I2P ，其用途涉及 Email，P2P，IRC 聊天等。  
  
I2P 项目成立于 2003 年旨在建立一套安全、匿名、免受\[敏感词\]的通讯系统促进社会的\[敏感词\]。I2P 的开发致力于建立一套低延迟、全分布式、自主管理、可扩展、适应性强的匿名安全网络。它的目标是能够在充满敌意的网络环境内成功运行。I2P网络的各个部 分都是开源免费的，这既可以保证 I2P 软件的真实有效，又方便人们捐献代码帮助 I2P 改进。  
  
匿名与否并非一个绝对状态 - I2P的努力并不是实现所谓的 "完美匿名"，而是让针对匿名性的攻击更加昂贵以至于难于进行。I2P 属于低延迟混淆网络(例如Tor网络)，这种类型的网络系统自身存在局限性，但基于I2P的程序例如Syndie, I2PBote(无服务器电邮),及 I2PTahoe-LAFS(分布式存储) 扩展了 I2P 并提供额外的功能与防护。  
  
I2P 仍然处于开发状态目前 I2P 网络的规模还不大，缺乏广泛的学术审计，目前的状态下，请不要指望它特供“有保证”的匿名性。出于低延迟混淆网络(例如Tor网络)自身的限制，在拥有无限资源的攻击者面前，I2P 并不是无懈可击的。  
  
I2P 的运行通过其他节点路由数据，其工作方式见下图。所有数据均经过端到端加密。关于 I2P 工作原理的更多信息请看 <a href="http://www.i2p2.de/how_intro" rel="noopener noreferrer nofollow" target="_blank">介绍</a>.

#### ◇安全性很强

为啥说 I2P 的安全性强捏？  
在网络路由方式上，大名鼎鼎的 TOR 是洋葱路由，而 I2P 是大蒜路由。这个大蒜路由，据说是洋葱路由的改进版——安全性更好、隐匿性更强。  
具体好在哪捏？简单说一下。  
  
TOR 和 I2P 的相同点在于：  
都是经过若干个网络节点来加密和中转数据，并防止你的真实 IP 暴露。  
两者的差别在于：  
TOR 使用**同一条网络链路**实现数据的发送和接收；  
I2P 使用**多条链路**发送数据和接受数据——并且发送和接收数据的链路，数量可以是不同的。

#### ◇很难被封杀

在抗封杀方面，I2P 比 TOR 要强。  
  
先说说 TOR 为啥被当局封杀：  
TOR 每次启动时，需要先连接到某个 TOR 的目录服务器，获取网络上可用节点的信息。由于目录服务器数量有限，GFW 就把互联网上所有的 TOR 目录服务器的 IP 地址都列入黑名单。后来，TOR 官网提供网桥中继，帮助网友接入 TOR 网络。但是捏，TOR 的网桥中继，数量依然不太多。据说 GFW 专门有人在盯着 TOR 官网更新的网桥中继地址——每次有新的中继地址贴出来，就列入黑名单。经过 GFW 的不懈努力，大部分 TOR 的网桥都被封杀。所以最近2年，TOR 在天朝内不太好使。  
  
再看看 I2P 为啥封杀不了：  
I2P使用 Kad 算法（用过电驴或电骡的网友，应该听说过）来获取网络节点的信息。这么做有几个好处：  
1. 不需要目录服务器  
2. Kad算法拿到的节点信息只是整个 I2P 网络的一小部分  
3. 每一台运行 I2P 的主机都可以成为中继，帮别人转发数据（类似于 P2P 下载）  
由于上述好处，GFW 很难把所有 I2P 节点都列入黑名单。

#### ◇速度很慢

前面说的这些优点，导致了一个明显的副作用，就是速度慢。  
速度慢是 I2P 为了安全性而不得不付出的代价。据俺亲自测试，0.9版本下载速度最多只有十几 KB/s 而已。如果是以前的版本，似乎还要慢 :(

### ◇补种

I2P 是依靠 Kad 网络算法，通过不断扩散，来获取越来越多的节点信息。但是这个 Kad 网络算法不是万能的——它需要一些初始的种子，才能开始工作。在 I2P 的安装包中，已经内置了若干种子（节点信息）。但是天朝的 GFW 早就把这些内置的节点彻底封杀了。所以在天朝，第一次启动 I2P 会找不到网络。这时候就需要补种（补充种子），洋文叫 reseed。  
  
如果 I2P 找到的活动节点太少（小于20个），你就让它一直开着。开的时间越长，它能找到越多的节点。  
  
其实拿 I2P 来做代理，是杀鸡用牛刀。 当初开发I2P 的 主要目的，并不是为了提供翻墙代理，而是为了提供 “暗网”（洋文叫 darknet）。所谓的“暗网”，就是一个完全隐匿的，不受政府监管的，也不会被政府破坏的地下互联网。既然是“地下互联网”，常见的互联网应用（比 如：邮件、论坛、聊天、博客、文件共享），I2P 网络上都有。在 I2P 网络使用这些应用，你的真实 IP 地址不会暴露，减低了追查的风险。  
  
详细官方<a href="http://www.i2p2.de/faq_zh.html" rel="noopener noreferrer nofollow" target="_blank">FAQ</a>

## linux/Debian安装

### 依赖关系

<a href="https://proxy.iyism.com/browse.php?u=Ac%2FycY%2FWrBDbsdGXYPpDTyxL1qPqSjdl51CX&amp;b=29" rel="noopener noreferrer nofollow" target="_blank">Oracle Java</a> 1.5 或更高版本，或等效的 JRE。 (推荐使用 <a href="https://proxy.iyism.com/browse.php?u=Ac%2FycY%2FWrBDbsdGXYPpDTyxL1qPqSjdl51CX&amp;b=29" rel="noopener noreferrer nofollow" target="_blank">Oracle Java 7</a>, except Raspberry Pi: <a href="https://proxy.iyism.com/browse.php?u=SNryNITEpgaWtN3Oe7xyaRZL1qPqSjdl51CWZpceFQ%3D%3D&amp;b=29" rel="noopener noreferrer nofollow" target="_blank">Oracle 8 Early Access</a>, PowerPC: <a href="https://proxy.iyism.com/browse.php?u=Ac%2FybJnX41fas5Lbdf8zaAcS16DyVD548VvKZZBcEx0kOe5RsqgTcIpTvjlckDB%2FwcAl3Wu%2FlftQSA%3D%3D&amp;b=29" rel="noopener noreferrer nofollow" target="_blank">IBM SDK 7</a>)  
确定您安装的 Java 版本可以<a href="https://proxy.iyism.com/browse.php?u=Ac%2FycY%2FWrBDbsdGXYPpDTyxL1qPqSjdl51CXZ40ADR0%2BNKRf%2BKlPbNxZrjUWlys1xd4vmnvjhLIM&amp;b=29" rel="noopener noreferrer nofollow" target="_blank">点这里</a> 或在命令行中输入 `java -version` 。

### 全新安装

首先点击<a href="http://www.i2p2.de/download_zh.html" rel="noopener noreferrer nofollow" target="_blank">这里下载</a>，然后选择下载 Linux / BSD / Solaris 图形安装程序。

### 图形安装程序 \[一般选择这个\]

下载完成后，命令行输入

``` text
 java -jar i2pinstall_0.9.9.jar
```

**Linux / BSD / Solaris** 命令行安装(即无头安装)  
  
在命令行状态下运行

``` text
java -jar i2pinstall_0.9.9.jar -console
```

### 完成安装

在 Windows 系统中，安装程序运行后，点击 "启动 I2P" 按钮即可启动 <a href="https://proxy.iyism.com/browse.php?u=Ac%2Fyd4HDrFLQsc%2FMIKUqOVVL26L5QSMk7EfI&amp;b=29" rel="noopener noreferrer nofollow" target="_blank">路由控制台</a>，里面有进一步的说明。  
  
在类 Unix 系统中，使用 "i2prouter" 脚本可以将 I2P 以服务方式运行。该脚本位于 I2P 文件夹中。在命令行控制台中切换到以上目录，执行 "sh i2prouter status" 可以显示路由器的状态。 "start", "stop" 和 "restart" 参数可以控制服务状态。路由控制台总可以通过<a href="https://proxy.iyism.com/browse.php?u=Ac%2Fyd4HDrFLQsc%2FMIKUqOVVL26L5QSMk7EfI&amp;b=29" rel="noopener noreferrer nofollow" target="_blank">这个地址</a>访问。如果用户使用 OpenSolaris 及其它不支持封装 (i2psvc) 的系统，可以通过执行 "sh runplain.sh" 启动i2p路由器。  
  
第一次安装时，如果可能请记得 **调整您的 NAT/防火墙** 。 记住 I2P 所使用的公网端口(可以自定义)，它与相关端口的<a href="http://www.i2p2.de/faq" rel="noopener noreferrer nofollow" target="_blank">描述在这里</a> 。如果您在防火墙/路由器里成功的打开了TCP的入站端口，请在I2P路由的 配置 页面同时打开入站TCP功能。  
  
同时，查看并调整设置页面中的 **带宽设置** 。默认的 96 KBps 下载 / 40 KBps 上传速度很缓慢。

``` text
在大多数系统中，I2P可以使用如下命令启动 On most systems, I2P can be started with:

/home/really/i2p/i2prouter start

如果I2P不能启动，请尝试 If I2P does not start, please try:

/home/really/i2p/runplain.sh
```
