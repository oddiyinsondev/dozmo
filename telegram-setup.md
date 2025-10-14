# Telegram Bot Setup Instructions

## 1. Create a Telegram Bot

1. Open Telegram and search for `@BotFather`
2. Send `/newbot` command
3. Choose a name for your bot (e.g., "DOZMO Contact Bot")
4. Choose a username for your bot (must end with 'bot', e.g., "dozmo_contact_bot")
5. Copy the bot token that BotFather provides

## 2. Get Your Chat ID

1. Send a message to your bot
2. Open this URL in your browser: `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
3. Look for the "chat" object and copy the "id" value

## 3. Update the Configuration

In `index.html`, replace these values:

```javascript
const TELEGRAM_BOT_TOKEN = 'YOUR_BOT_TOKEN_HERE'; // Replace with your actual bot token
const TELEGRAM_CHAT_ID = 'YOUR_CHAT_ID_HERE'; // Replace with your chat ID
```

## Example:

```javascript
const TELEGRAM_BOT_TOKEN = '1234567890:ABCdefGHIjklMNOpqrsTUVwxyz';
const TELEGRAM_CHAT_ID = '123456789';
```

## 4. Test the Integration

1. Open your website
2. Fill out the contact form
3. Click "Yuborish" (Submit)
4. Check your Telegram for the message

## Security Note

For production use, consider:
- Using environment variables for sensitive data
- Implementing server-side validation
- Adding rate limiting to prevent spam
