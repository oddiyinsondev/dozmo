# Telegram Bot Setup Instructions

## 1. Create a Telegram Bot

1. Open Telegram and search for `@BotFather`
2. Send `/newbot` command
3. Choose a name for your bot (e.g., "DOZMO Contact Bot")
4. Choose a username for your bot (must end with 'bot', e.g., "dozmo_contact_bot")
5. Copy the bot token that BotFather provides

## 2. Create a Channel (Optional but Recommended)

1. Create a new channel in Telegram
2. Add your bot to the channel as an administrator
3. Make sure the bot has permission to send messages

## 3. Get Your Chat ID

### Method 1: For Personal Chat
1. Send a message to your bot
2. Open this URL in your browser: `https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates`
3. Look for the "chat" object and copy the "id" value

### Method 2: For Channel
1. Add your bot to the channel
2. Send a message in the channel
3. Use the same URL as above to get the channel ID (it will be negative, like -1001234567890)

## 4. Update the Configuration

In `script.js`, replace these values:

```javascript
const TELEGRAM_BOT_TOKEN = 'YOUR_BOT_TOKEN_HERE'; // Replace with your actual bot token
const TELEGRAM_CHAT_ID = 'YOUR_CHAT_ID_HERE'; // Replace with your chat ID
```

## Example:

```javascript
const TELEGRAM_BOT_TOKEN = '1234567890:ABCdefGHIjklMNOpqrsTUVwxyz';
const TELEGRAM_CHAT_ID = '123456789'; // For personal chat
// OR
const TELEGRAM_CHAT_ID = '-1001234567890'; // For channel
```

## 5. Test the Integration

1. Open your website
2. Fill out the contact form with:
   - Phone number
   - Name
3. Click "Ro'yxatdan o'tish" (Submit)
4. Check your Telegram for the message

## 6. Message Format

The bot will send messages in this format:
```
🆕 Yangi mijoz ro'yxatdan o'tdi!

👤 Ism: [User's Name]
📞 Telefon: [User's Phone]
🕐 Vaqt: [Current Date and Time]
```

## 7. Troubleshooting

### Bot not receiving messages?
- Make sure the bot token is correct
- Check that the bot is added to the channel (if using a channel)
- Verify the chat ID is correct

### Form not submitting?
- Check browser console for errors
- Make sure both phone and name fields are filled
- Verify the form IDs are correct in the HTML

### Messages not appearing in Telegram?
- Check if the bot has admin rights in the channel
- Verify the chat ID format (negative for channels)
- Test the bot token with a simple message first

## Security Note

For production use, consider:
- Using environment variables for sensitive data
- Implementing server-side validation
- Adding rate limiting to prevent spam
- Using HTTPS for your website
