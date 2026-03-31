const https = require("https");

const webhookUrl = process.env.SLACK_WEBHOOK_URL;

function isWeekday(date) {
  const d = date.getDay();
  return d >= 1 && d <= 5;
}

function getLastBusinessDay(year, month) {
  const last = new Date(year, month + 1, 0);
  while (!isWeekday(last)) {
    last.setDate(last.getDate() - 1);
  }
  return last;
}

function isSameDate(a, b) {
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

const now = new Date();

if (!isWeekday(now)) process.exit(0);

const last = getLastBusinessDay(now.getFullYear(), now.getMonth());

if (!isSameDate(now, last)) process.exit(0);

const message = `@channel
できすぎさんクルー各位

お疲れ様です。
いつもできすぎさん業務にお力添えいただきありがとうございます。

当月分クルー作業報告書について、
*本日中に記入漏れやコード間違いなどの不備がないか*再度のご確認をお願いいたします。
　＊作業報告書記入マニュアル
　【できすぎさん】クルー作業開始終了連絡および報告書について_豊田_20221205
 https://www.dropbox.com/scl/fi/4u9t4g5kaqm8eqc4nq3va/_-_20221205.pdf?rlkey=05sw78jvvgv3gp3ld5o7uascf&e=1&dl=0

月を跨ぐと修正が難しくなりますので、必ず月内に記入漏れがないようにご確認をお願いします。

ご不明点ございましたら個人チャンネルよりディレクターへお声掛けください。
どうぞよろしくお願いいたします。`;

const data = JSON.stringify({ text: message });

const url = new URL(webhookUrl);

const options = {
  hostname: url.hostname,
  path: url.pathname,
  method: "POST",
  headers: {
    "Content-Type": "application/json",
    "Content-Length": data.length,
  },
};

const req = https.request(options);
req.write(data);
req.end();
