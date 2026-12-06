const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'SUNUCU_IP',
  port: 25565,
  username: 'AFK_HESAP_ADI',
  auth: 'offline',
  version: false
});

bot.on('spawn', () => {
  console.log('AFK bot bağlandı!');
  setInterval(() => {
    bot.setControlState('jump', true);
    setTimeout(() => bot.setControlState('jump', false), 500);
  }, 60000);
});

bot.on('error', console.log);
bot.on('end', () => console.log('Bağlantı kesildi'));
