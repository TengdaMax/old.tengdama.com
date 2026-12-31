# 公益项目：CDNJS 库以及 Google Fonts、Ajax 和 Gravatar 反代

2015-09-15 · 网络技术 · Tengda Ma 整理 · [网页版本](https://old.tengdama.com/posts/2932/)

由于某些众所周知的原因，好多开源的 JS 库采用的国外 CDN 托管方式在国内访问速度不如人意。所以我们特意制作了这个公益项目，托管了 CDNJS 的所有开源 JS 库以及反代了 Google Fonts、Ajax 和 Gravatar，并且全部支持 http 和 https

## 一、CDNJS 开源 JS 库

我们采用的方法是每天定时同步 <a href="https://cdnjs.com/" rel="noopener noreferrer nofollow" target="_blank"><u>CDNJS</u></a> 的 <a href="https://github.com/cdnjs/cdnjs" rel="noopener noreferrer nofollow" target="_blank"><u>Github</u></a>  
  
所有的 JS 库可以在这儿找到您需要的链接  
  
<a href="http://cdn.css.net/libs/" rel="noopener noreferrer nofollow" target="_blank"><u>http://cdn.css.net/libs/</u></a>  
  
并且支持 https ，比如

``` text
http://cdn.css.net/libs/jquery/2.1.4/jquery.min.js
```

``` text
https://cdn.css.net/libs/jquery/2.1.4/jquery.min.js
```

## 二、Google Fonts

我们采用的方法是万能的 Nginx 反代 + 关键词替换，具体方法可以<a href="http://ttt.tt/162/" rel="noopener noreferrer nofollow" target="_blank"><u>摸这儿</u></a>。  
  
使用的时候，您只需要替换 `fonts.googleapis.com` 为 `cdn.css.net/fonts` 即可，如

``` text
<link href='//fonts.googleapis.com/css?family=Open+Sans' rel='stylesheet'>
```

替换成

``` text
<link href='//cdn.css.net/fonts/css?family=Open+Sans' rel='stylesheet'>
```

如果需要 <a href="https://www.google.com/design/icons/" rel="noopener noreferrer nofollow" target="_blank"><u>Material icons</u></a> ，则把

``` text
https://fonts.googleapis.com/icon?family=Material+Icons
```

替换成

``` text
https://cdn.css.net/fonts/icon?family=Material+Icons
```

即可

## 三、Google 前端公共库

方法同上，直接替换 `ajax.googleapis.com/ajax` 为 `cdn.css.net/ajax` 即可，如

``` text
<script type='text/javascript' src='//ajax.googleapis.com/ajax/libs/jquery/2.1.4/jquery.min.js'></script>
```

替换成

``` text
<script type='text/javascript' src='//cdn.css.net/ajax/libs/jquery/2.1.4/jquery.min.js'></script>
```

## 四、Gravatar 反代

方法还是同上，直接替换 `*.gravatar.com/avatar` 为 `cdn.css.net/avatar` 即可，如

``` text
https://cn.gravatar.com/avatar/8406d089bc81b664a2610b8d214c1428
```

替换成

``` text
https://cdn.css.net/avatar/8406d089bc81b664a2610b8d214c1428
```

## 五、赞助商

国内 CDN 节点赞助商为 <a href="https://www.tan14.cn/" rel="noopener noreferrer nofollow" target="_blank"><u>Tan14</u></a>，国外 CDN 节点赞助商为 <a href="https://vps.to/" rel="noopener noreferrer nofollow" target="_blank"><u>VPS.TO</u></a>  
  
希望大家多烧烧流量，并且帮忙推广下，如遇到节点速度慢问题，请在下方留言，附上你的 ISP， `nslookup cdn.css.net` 的节点 IP 信息方便我们排查原因。
