const mineflayer = require('mineflayer');

const bot = mineflayer.createBot({
  host: 'noxusland.id.vn',  // IP server
  port: 26200,               // cổng
  username: 'SUNOMCzzz',     // tên tài khoản
  version: false
});

bot.on('spawn', () => {
  console.log('✅ Bot đã vào server!');
  setTimeout(() => {
    bot.chat('/login hihi123'); // tự động đăng nhập
    console.log('🔐 Đã gửi lệnh login');
  }, 5000);
});

bot.on('kicked', (reason) => console.log('❌ Bị kick:', reason));
bot.on('error', (err) => console.log('⚠️ Lỗi:', err));
