# 火箭泡英语官网｜正式可部署版

这是火箭泡英语静态官网，可直接上传 GitHub 并通过 Netlify 部署。

## 已配置内容

- 顶部横版 LOGO
- 企业微信客服即时咨询入口
- 课程顾问客户联系活码
- 飞书试听报名表单
- 官方微信二维码
- 公司中文联系方式
- 品牌介绍、课程体系、学生成长路线图、成果案例、合作伙伴服务等完整官网内容

## 当前链接配置

配置文件位于 `config.js`。

- 企业微信客服链接：`https://work.weixin.qq.com/kfid/kfcc499147b5a2bef5d`
- 飞书表单链接：已接入官网来源参数
- 课程顾问活码图片：`assets/qywx-friend-code.png`
- 企业微信客服二维码：`assets/qywx-service-qr.png`
- 官方微信二维码：`assets/official-wechat-qr.jpg`

后续如需更换二维码或链接，只需要替换 `assets` 中对应图片，或修改 `config.js`。

## Netlify 部署方式

1. 解压本文件包。
2. 将所有文件上传到 GitHub 仓库根目录。
3. 打开 Netlify，选择从 GitHub 导入该仓库。
4. Build command 留空。
5. Publish directory 填 `.`。
6. 点击 Deploy。

## 文件说明

- `index.html`：官网首页
- `styles.css`：页面样式
- `script.js`：按钮跳转、弹窗、二维码展示逻辑
- `config.js`：企业微信、飞书表单、联系方式配置
- `thanks.html`：备用成功页
- `netlify.toml`：Netlify 配置
- `assets/`：LOGO 与二维码素材
