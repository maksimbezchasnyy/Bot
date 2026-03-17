import { Bot } from "grammy";
import "dotenv/config";

// Перевіряємо чи є токен
const token = process.env.BOT_TOKEN;
if (!token || token === "YOUR_BOT_TOKEN_HERE") {
  console.error("❌ Помилка: Будь ласка, вставте ваш BOT TOKEN у файл .env");
  process.exit(1);
}

// Створюємо екземпляр бота
const bot = new Bot(token);

// 1) Команда /start
bot.command("start", (ctx) => {
  ctx.reply("Привіт! 👋 Я твій перший бот на Bun + grammY. Я можу відповідати на команди та повторювати твої повідомлення.");
});

// 2) Команда /help
bot.command("help", (ctx) => {
  ctx.reply("Доступні команди:\n/start - Почати роботу\n/help - Список команд\n/info - Про бота");
});

// 3) Власна команда /info
bot.command("info", (ctx) => {
  ctx.reply("ℹ️ Цей бот створений в рамках Домашнього завдання №2 з використанням середовища Bun та бібліотеки grammY.");
});

// 4) (⭐ Бонус) Обробка "hello", "привіт" та "help" без слеша
bot.hears(["hello", "привіт"], (ctx) => {
  ctx.reply(`Привіт, ${ctx.from?.first_name || "друже"}! Як справи? 😊`);
});

bot.hears("help", (ctx) => {
  ctx.reply("Ви хотіли побачити допомогу? Спробуйте команду /help");
});

// 5) Обробка будь-якого іншого тексту (Echo)
bot.on("message:text", (ctx) => {
  const text = ctx.message.text;
  ctx.reply(`Я отримав твоє повідомлення: ${text}`);
});

// Запуск бота
console.log("🚀 Бот запущений...");
bot.start();
