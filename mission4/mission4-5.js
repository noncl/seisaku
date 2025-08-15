function omikujishow() {
  const x = Math.random();
  let message = "";
  let comment = "";
  let color = "";

  if (x < 0.03) {
    message = "✨超大吉✨";
    comment = "今日は何をやっても絶好調！思い切って挑戦してみよう！";
    color = "#ff0000";
  } else if (x < 0.10) {
    message = "🌟大吉🌟";
    comment = "運気が上昇中！笑顔で過ごすとさらに良いことがあるかも。";
    color = "#ff4500";
  } else if (x < 0.25) {
    message = "😊中吉😊";
    comment = "まずまずの運勢。焦らずコツコツ進めるのが吉。";
    color = "#ffa500";
  } else if (x < 0.40) {
    message = "😌小吉😌";
    comment = "小さな幸せに気づける一日。感謝の気持ちを忘れずに。";
    color = "#32cd32";
  } else if (x < 0.60) {
    message = "🙂吉🙂";
    comment = "穏やかな運勢。人との交流を大切にすると◎";
    color = "#00ced1";
  } else if (x < 0.80) {
    message = "😐末吉😐";
    comment = "少し注意が必要。無理せず休むことも大事です。";
    color = "#1e90ff";
  } else if (x < 0.95) {
    message = "💦凶💦";
    comment = "今日は慎重に行動を。落ち着いて対処すれば大丈夫！";
    color = "#8a2be2";
  } else {
    message = "💀大凶💀";
    comment = "運勢は低め。でも、笑顔でいると運気が回復するかも！";
    color = "#000000";
  }

  const object = document.getElementById("omikuji");
  object.innerHTML = `<div style="color:${color}">${message}</div><div style="font-size:0.8em; margin-top:10px;">${comment}</div>`;
}
